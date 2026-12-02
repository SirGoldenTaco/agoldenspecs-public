package com.agolden.specs;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.UriPermission;
import android.database.Cursor;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.provider.MediaStore;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONObject;

import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;

/* Shared file: kept the same in every Android app that uses it (copied out from the kit, only the package line differs).
 * "Where files are saved": a folder you pick on the phone (or SD card) instead of Download/<App>, and the files already
 * saved moved along with it. Without a chosen folder, new files go to Documents/aGoldenApps/<App> (the same as every
 * aGolden app). The files the app saved before in Documents/<App>, Download/<App>, Pictures/<App>, Movies/<App> or
 * Music/<App> are moved there once (a file Android won't let move stays where it is, and that folder stays in use).
 *   item = SaveDir.insert(ctx, values, MediaStore.Downloads.EXTERNAL_CONTENT_URI);   where the app used cr.insert(...)
 *   SaveDir.finish(ctx, item, values);                                                where it set IS_PENDING to 0
 *   SaveDir.drop(ctx, item);                                                          where it deleted a failed file
 *   web.addJavascriptInterface(new SaveDir.Bridge(activity, web, APP), "AGSaveDir");  the Settings card (kit savedir.html) */
public final class SaveDir {
    private SaveDir() { }
    static final String PREFS = "agsavedir";

    /** The folder you chose (and can still write to), or null for the default. */
    static Uri tree(Context c) {
        String s = c.getSharedPreferences(PREFS, 0).getString("tree", "");
        if (s.isEmpty()) return null;
        Uri u = Uri.parse(s);
        for (UriPermission p : c.getContentResolver().getPersistedUriPermissions())
            if (p.getUri().equals(u) && p.isWritePermission()) return u;
        return null;
    }
    /** The app's usual folder: Download (most apps), Movies (video exports) or Music (songs). */
    static String top(Context c) { return c.getSharedPreferences(PREFS, 0).getString("top", "Download"); }
    private static Uri collection(String top) {
        return "Movies".equals(top) ? MediaStore.Video.Media.EXTERNAL_CONTENT_URI : "Music".equals(top) ? MediaStore.Audio.Media.EXTERNAL_CONTENT_URI
             : "Pictures".equals(top) ? MediaStore.Images.Media.EXTERNAL_CONTENT_URI : MediaStore.Downloads.EXTERNAL_CONTENT_URI;
    }
    static String label(Context c, String app) {
        Uri t = tree(c);
        if (t == null) return place(c, top(c), app) + " (default)";
        return labelOf(t);
    }
    /** Every aGolden app's folder on the phone: Documents/aGoldenApps/<App>. */
    static final String HOME = "Documents/aGoldenApps/";
    /** Where new files go without a chosen folder: Documents/aGoldenApps/<App>, or the folder used before while it still holds files. */
    static String place(Context c, String top, String app) {
        if (android.os.Build.VERSION.SDK_INT < 29) return top + "/" + app;
        if (hasFiles(c, top + "/" + app + "/")) return top + "/" + app;
        if (hasFiles(c, "Documents/" + app + "/")) return "Documents/" + app;
        return HOME + app;
    }
    /** Once: the files this app saved in its older folders go to Documents/aGoldenApps/<App> (same sub-folders). Android moves a
     *  file when its folder line is changed; one it refuses (a video can't live in Documents on some phones) stays where it is. */
    static void moveHomeOnce(final Context c, final String app) {
        if (android.os.Build.VERSION.SDK_INT < 29 || tree(c) != null) return;
        final android.content.SharedPreferences sp = c.getSharedPreferences(PREFS, 0);
        if (sp.getBoolean("home2", false)) return;
        new Thread(() -> {
            int moved = 0, left = 0;
            try {
                for (Item it : list(c, app, null)) {
                    if (it.home) continue;
                    try {
                        ContentValues v = new ContentValues();
                        v.put(MediaStore.MediaColumns.RELATIVE_PATH, HOME + app + (it.sub.isEmpty() ? "" : "/" + it.sub.replaceAll("/+$", "")));
                        if (c.getContentResolver().update(it.uri, v, null, null) > 0) moved++; else left++;
                    } catch (Exception e) { left++; }
                }
                sp.edit().putBoolean("home2", true).apply();
                if (moved > 0) { sp.edit().putString("msg", moved + (moved == 1 ? " file" : " files") + " moved to " + HOME + app + (left > 0 ? " (" + left + " stayed where " + (left == 1 ? "it was" : "they were") + ")" : "") + ".").apply(); if (changed != null) changed.run(); }
            } catch (Exception ignored) { }
        }, "agsavedir-home").start();
    }
    static String labelOf(Uri t) {
        String id = DocumentsContract.getTreeDocumentId(t);
        int i = id.indexOf(':');
        String vol = i > 0 ? id.substring(0, i) : "", p = i >= 0 ? id.substring(i + 1) : id;
        return ("primary".equals(vol) ? "" : "SD card " + vol + ": ") + (p.isEmpty() ? "(the whole storage)" : p);
    }

    /** Where a new file goes: into your folder when you chose one, otherwise where it always went. */
    static Uri insert(Context c, ContentValues v, Uri collection) throws Exception {
        Uri t = tree(c);
        if (t != null) {
            try {
                String name = v.getAsString(MediaStore.MediaColumns.DISPLAY_NAME), mime = v.getAsString(MediaStore.MediaColumns.MIME_TYPE);
                Uri u = DocumentsContract.createDocument(c.getContentResolver(), root(t), mime == null ? "application/octet-stream" : mime, name);
                if (u != null) return u;
            } catch (Exception ignored) { }       // the folder is gone (SD card out): saved the usual way instead
        }
        // no chosen folder: Documents/aGoldenApps/<App> (a folder used before stays while it has files)
        String rp = v.getAsString(MediaStore.MediaColumns.RELATIVE_PATH);
        if (rp != null && android.os.Build.VERSION.SDK_INT >= 29) {
            java.util.regex.Matcher m = java.util.regex.Pattern.compile("^(Download|Pictures|Movies|Music)/(.+)$").matcher(rp);
            String appDir = m.find() ? m.group(2).split("/")[0] : null, base = appDir == null ? null : place(c, m.group(1), appDir);
            if (base != null && base.startsWith("Documents/")) {
                String to = base + m.group(2).substring(appDir.length());
                ContentValues d = new ContentValues(v);
                d.put(MediaStore.MediaColumns.RELATIVE_PATH, to);
                try { Uri u = c.getContentResolver().insert(MediaStore.Files.getContentUri("external"), d); if (u != null) { v.put(MediaStore.MediaColumns.RELATIVE_PATH, to); return u; } }
                catch (Exception ignored) { }        // this Android doesn't allow it: the usual place below
            }
        }
        return c.getContentResolver().insert(collection, v);
    }
    /** Whether this app already saved files in that folder ("Download/aGoldenGIF/"). */
    static boolean hasFiles(Context c, String relDir) {
        try (Cursor q = c.getContentResolver().query(MediaStore.Files.getContentUri("external"), new String[]{MediaStore.MediaColumns._ID},
                MediaStore.MediaColumns.RELATIVE_PATH + " LIKE ?", new String[]{relDir + "%"}, null)) {
            return q != null && q.getCount() > 0;
        } catch (Exception e) { return false; }
    }
    static boolean isDoc(Context c, Uri u) { return u != null && DocumentsContract.isDocumentUri(c, u); }
    static void finish(Context c, Uri item, ContentValues v) { if (!isDoc(c, item)) c.getContentResolver().update(item, v, null, null); }
    static void drop(Context c, Uri item) {
        try { if (isDoc(c, item)) DocumentsContract.deleteDocument(c.getContentResolver(), item); else c.getContentResolver().delete(item, null, null); }
        catch (Exception ignored) { }
    }
    private static Uri root(Uri t) { return DocumentsContract.buildDocumentUriUsingTree(t, DocumentsContract.getTreeDocumentId(t)); }

    /* ---------------------------------------------------------------- the files already saved */
    static final class Item { Uri uri; String name, mime, sub; boolean home; }       // home: already in Documents/aGoldenApps/<App>       // sub: the sub-folder inside the app's folder ("" or "Exports/")

    /** What's in the folder now: your chosen folder, or what this app saved in Download/<App> (and Pictures/, Movies/, Music/). */
    static List<Item> list(Context c, String app, Uri from) {
        List<Item> out = new ArrayList<>();
        ContentResolver cr = c.getContentResolver();
        if (from != null) { walk(cr, from, DocumentsContract.getTreeDocumentId(from), "", out); return out; }
        Uri files = MediaStore.Files.getContentUri("external");
        String[] tops = {"Documents/aGoldenApps", "Documents", "Download", "Pictures", "Movies", "Music", "DCIM"};
        StringBuilder sel = new StringBuilder(); String[] args = new String[tops.length];
        for (int i = 0; i < tops.length; i++) { sel.append(i == 0 ? "" : " OR ").append(MediaStore.MediaColumns.RELATIVE_PATH).append(" LIKE ?"); args[i] = tops[i] + "/" + app + "/%"; }
        try (Cursor k = cr.query(files, new String[]{MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME, MediaStore.MediaColumns.MIME_TYPE, MediaStore.MediaColumns.RELATIVE_PATH}, sel.toString(), args, null)) {
            while (k != null && k.moveToNext()) {
                Item it = new Item();
                it.uri = ContentUris.withAppendedId(files, k.getLong(0)); it.name = k.getString(1); it.mime = k.getString(2);
                String rp = k.getString(3) == null ? "" : k.getString(3); int i = rp.indexOf("/" + app + "/"); it.home = rp.startsWith(HOME);
                it.sub = i >= 0 ? rp.substring(i + app.length() + 2) : "";
                if (it.name != null) out.add(it);
            }
        } catch (Exception ignored) { }
        return out;
    }
    private static void walk(ContentResolver cr, Uri tree, String docId, String sub, List<Item> out) {
        Uri kids = DocumentsContract.buildChildDocumentsUriUsingTree(tree, docId);
        try (Cursor k = cr.query(kids, new String[]{DocumentsContract.Document.COLUMN_DOCUMENT_ID, DocumentsContract.Document.COLUMN_DISPLAY_NAME, DocumentsContract.Document.COLUMN_MIME_TYPE}, null, null, null)) {
            while (k != null && k.moveToNext()) {
                String id = k.getString(0), name = k.getString(1), mime = k.getString(2);
                if (DocumentsContract.Document.MIME_TYPE_DIR.equals(mime)) { if (sub.split("/").length < 4) walk(cr, tree, id, sub + name + "/", out); continue; }
                Item it = new Item(); it.uri = DocumentsContract.buildDocumentUriUsingTree(tree, id); it.name = name; it.mime = mime; it.sub = sub; out.add(it);
            }
        } catch (Exception ignored) { }
    }
    /** A sub-folder inside the chosen folder, made when it isn't there yet. */
    private static Uri dirIn(ContentResolver cr, Uri tree, Uri parent, String name) throws Exception {
        String pid = DocumentsContract.getDocumentId(parent);
        try (Cursor k = cr.query(DocumentsContract.buildChildDocumentsUriUsingTree(tree, pid), new String[]{DocumentsContract.Document.COLUMN_DOCUMENT_ID, DocumentsContract.Document.COLUMN_DISPLAY_NAME, DocumentsContract.Document.COLUMN_MIME_TYPE}, null, null, null)) {
            while (k != null && k.moveToNext())
                if (name.equals(k.getString(1)) && DocumentsContract.Document.MIME_TYPE_DIR.equals(k.getString(2))) return DocumentsContract.buildDocumentUriUsingTree(tree, k.getString(0));
        }
        return DocumentsContract.createDocument(cr, parent, DocumentsContract.Document.MIME_TYPE_DIR, name);
    }
    interface Progress { void at(int done, int total); }
    /** Moves the files from one place to the other (to == null: back to the usual folder, Documents/aGoldenApps/<App>). Each one is copied, then the
     *  original is deleted. Returns how many moved; failed names go into `failed`. */
    static int move(Context c, String app, Uri from, Uri to, List<String> failed, Progress p) {
        ContentResolver cr = c.getContentResolver();
        List<Item> items = list(c, app, from);
        int done = 0, n = 0;
        for (Item it : items) {
            Uri dest = null;
            try {
                String mime = it.mime == null ? "application/octet-stream" : it.mime;
                if (to != null) {
                    Uri parent = root(to);
                    for (String part : it.sub.split("/")) if (!part.isEmpty()) parent = dirIn(cr, to, parent, part);
                    dest = DocumentsContract.createDocument(cr, parent, mime, it.name);
                } else {
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.MediaColumns.DISPLAY_NAME, it.name); v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                    String base = place(c, top(c), app);
                    v.put(MediaStore.MediaColumns.RELATIVE_PATH, base + "/" + (it.sub.isEmpty() ? "" : it.sub.replaceAll("/+$", "")));
                    dest = cr.insert(base.startsWith("Documents/") ? MediaStore.Files.getContentUri("external") : collection(top(c)), v);
                }
                if (dest == null) throw new Exception("no place");
                try (InputStream in = cr.openInputStream(it.uri); OutputStream os = cr.openOutputStream(dest)) {
                    byte[] buf = new byte[262144]; int r;
                    while ((r = in.read(buf)) != -1) os.write(buf, 0, r);
                }
                drop(c, it.uri);
                done++;
            } catch (Exception e) {
                if (dest != null) drop(c, dest);
                failed.add(it.name);
            }
            if (p != null) p.at(++n, items.size());
        }
        return done;
    }

    /* ---------------------------------------------------------------- the Settings card talks to this */
    static Runnable changed;          // the open page, told when a pick or a move finished
    public static final class Bridge {
        private final Activity a; private final WebView w; private final String app;
        public Bridge(Activity a, WebView w, String app) { this(a, w, app, "Download"); }
        /** top: the app's usual folder when none is chosen ("Download", "Movies", "Music", "Pictures"). */
        public Bridge(Activity a, WebView w, String app, String top) { this.a = a; this.w = w; this.app = app; changed = this::tell; a.getSharedPreferences(PREFS, 0).edit().putString("top", top).apply(); moveHomeOnce(a, app); }
        void tell() {
            final String j = get();
            a.runOnUiThread(() -> { try { w.evaluateJavascript("window.agSaveDirChanged&&agSaveDirChanged(" + JSONObject.quote(j) + ")", null); } catch (Exception ignored) { } });
        }
        @JavascriptInterface public String get() {
            try {
                JSONObject o = new JSONObject().put("dir", label(a, app)).put("custom", tree(a) != null);
                String m = a.getSharedPreferences(PREFS, 0).getString("msg", ""); if (!m.isEmpty()) { o.put("msg", m); a.getSharedPreferences(PREFS, 0).edit().remove("msg").apply(); }
                return o.toString();
            } catch (Exception e) { return "{}"; }
        }
        @JavascriptInterface public void pick() { a.runOnUiThread(() -> a.startActivity(new Intent(a, SaveDirActivity.class).putExtra("app", app))); }
        @JavascriptInterface public void reset() { a.runOnUiThread(() -> a.startActivity(new Intent(a, SaveDirActivity.class).putExtra("app", app).putExtra("reset", true))); }
    }
}
