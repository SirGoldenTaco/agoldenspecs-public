package com.agolden.specs;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String APP = "aGoldenSpecs";
    private static final String RELEASES = "https://api.github.com/repos/SirGoldenTaco/agoldenspecs-public/releases/latest";
    private static final String APK_NAME = APP + ".apk";

    private WebView web;
    private volatile String apkAssetUrl;
    private boolean pageReady = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setBackgroundColor(0xFF000000);
        web.addJavascriptInterface(new Danger(this, web), "AGDanger");      // Settings → Danger zone (reset / uninstall)
        web.addJavascriptInterface(new Vault(this, web), "agVault");        // secrets (keys, tokens) encrypted with the Android Keystore; the page uses window.agVault
        web.addJavascriptInterface(new Backup(this, web), "AGBackup");      // Settings â†’ Backup (kit backup.html)
        web.addJavascriptInterface(new Bridge(), "AndroidNative");
        web.addJavascriptInterface(new SaveDir.Bridge(this, web, APP), "AGSaveDir");      // Settings → Where files are saved
        // the page says which theme is on (Dark, Light, AMOLED) and its background colour: the phone's bars match it
        web.addJavascriptInterface(new Object() {
            @android.webkit.JavascriptInterface public void theme(String s) { runOnUiThread(() -> agBars(s)); }
        }, "agAndroid");
        web.setWebChromeClient(new android.webkit.WebChromeClient() { @Override public boolean onConsoleMessage(android.webkit.ConsoleMessage m) {  return super.onConsoleMessage(m); } });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return openExternal(request.getUrl().toString());
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
            }
        });
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        setContentView(web);
        // nothing to bring back when Android restarted the screen before the page was ever loaded: then load it (it stayed black)
        if (savedInstanceState == null || web.restoreState(savedInstanceState) == null) web.loadUrl("file:///android_asset/index.html");
    }

    private boolean openExternal(String url) {
        if (url.startsWith("http://") || url.startsWith("https://")) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
            } catch (Exception ignored) {
            }
            return true;
        }
        return false;
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    private void js(final String code) {
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    private void callback(final String id, final boolean ok, final String text) {
        js("window.__nativeCb&&window.__nativeCb(" + JSONObject.quote(id) + "," + ok + "," + JSONObject.quote(text == null ? "" : text) + ")");
    }

    private static String readAll(InputStream in) throws Exception {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
            char[] buf = new char[8192];
            int n;
            while ((n = r.read(buf)) != -1) sb.append(buf, 0, n);
        }
        return sb.toString();
    }

    private HttpURLConnection github(String url, String accept) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setInstanceFollowRedirects(false);
        c.setRequestProperty("Accept", accept);
        c.setRequestProperty("User-Agent", APP + "-Android");
        c.setRequestProperty("X-GitHub-Api-Version", "2022-11-28");
        
        return c;
    }

    private static int[] parts(String v) {
        String[] p = v.replaceFirst("^v", "").split("\\.");
        int[] out = new int[3];
        for (int i = 0; i < 3 && i < p.length; i++) {
            try {
                out[i] = Integer.parseInt(p[i].replaceAll("[^0-9].*$", ""));
            } catch (Exception ignored) {
            }
        }
        return out;
    }

    private static boolean newer(String a, String b) {
        int[] x = parts(a), y = parts(b);
        for (int i = 0; i < 3; i++) if (x[i] != y[i]) return x[i] > y[i];
        return false;
    }

    private static String cleanName(String n) {
        n = n == null ? "file" : n.replaceAll("[\\\\/:*?\"<>|\\x00-\\x1f]", "_");
        if (n.length() > 180) n = n.substring(n.length() - 180);
        return n.isEmpty() ? "file" : n;
    }

    private class Bridge {
        @JavascriptInterface
        public String version() {
            return BuildConfig.VERSION_NAME;
        }

        @JavascriptInterface
        public void scan(final String id) {
            new Thread(() -> {
                try {
                    callback(id, true, Specs.collect(MainActivity.this).toString());
                } catch (Throwable e) {
                    JSONObject out = new JSONObject();
                    try {
                        out.put("error", String.valueOf(e));
                    } catch (Exception ignored) {
                    }
                    callback(id, true, out.toString());
                }
            }).start();
        }

        /** A file made by the page (the JPEG or the TXT), saved in Download/aGoldenSpecs. */
        @JavascriptInterface
        public void saveFile(final String name, final String mime, final String b64, final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                Uri item = null;
                try {
                    byte[] data = Base64.decode(b64, Base64.DEFAULT);
                    String clean = cleanName(name);
                    ContentResolver cr = getContentResolver();
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.MediaColumns.DISPLAY_NAME, clean);
                    v.put(MediaStore.MediaColumns.MIME_TYPE, mime == null || mime.isEmpty() ? "application/octet-stream" : mime);
                    v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/" + APP);
                    v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                    item = SaveDir.insert(MainActivity.this, v, MediaStore.Downloads.EXTERNAL_CONTENT_URI);
                    if (item == null) throw new Exception("Android didn't let the app save to Downloads.");
                    try (OutputStream os = cr.openOutputStream(item)) {
                        os.write(data);
                    }
                    v.clear();
                    v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    SaveDir.finish(MainActivity.this, item, v);
                    String saved = clean;
                    try (Cursor c = cr.query(item, new String[]{MediaStore.MediaColumns.DISPLAY_NAME}, null, null, null)) {
                        if (c != null && c.moveToFirst()) saved = c.getString(0);
                    } catch (Exception ignored) {
                    }
                    out.put("ok", true).put("uri", item.toString()).put("name", saved);
                } catch (Exception e) {
                    if (item != null) {
                        try {
                            SaveDir.drop(MainActivity.this, item);
                        } catch (Exception ignored) {
                        }
                    }
                    try {
                        out.put("ok", false).put("error", e.getMessage() == null ? Tl.t(MainActivity.this, "Couldn't save it.") : e.getMessage());
                    } catch (Exception ignored) {
                    }
                }
                callback(id, true, out.toString());
            }).start();
        }

        @JavascriptInterface
        public void openUri(String uri, String mime) {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW);
                i.setDataAndType(Uri.parse(uri), mime == null || mime.isEmpty() ? getContentResolver().getType(Uri.parse(uri)) : mime);
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(Intent.createChooser(i, Tl.t(MainActivity.this, "Open with")));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void shareUri(String uri, String mime) {
            try {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType(mime == null || mime.isEmpty() ? "*/*" : mime);
                i.putExtra(Intent.EXTRA_STREAM, Uri.parse(uri));
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(i, Tl.t(MainActivity.this, "Share")));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void checkUpdate(final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                HttpURLConnection c = null;
                try {
                    out.put("current", BuildConfig.VERSION_NAME);
                    c = github(RELEASES, "application/vnd.github+json");
                    int code = c.getResponseCode();
                    if (code != 200) {
                        out.put("ok", false).put("error", "http-" + code);
                    } else {
                        JSONObject rel = new JSONObject(readAll(c.getInputStream()));
                        String latest = rel.optString("tag_name", "").replaceFirst("^v", "");
                        JSONArray assets = rel.optJSONArray("assets");
                        apkAssetUrl = null;
                        if (assets != null) {
                            for (int i = 0; i < assets.length(); i++) {
                                JSONObject a = assets.getJSONObject(i);
                                if (APK_NAME.equals(a.optString("name"))) apkAssetUrl = a.optString("url");
                            }
                        }
                        out.put("ok", true).put("latest", latest)
                                .put("available", apkAssetUrl != null && newer(latest, BuildConfig.VERSION_NAME));
                    }
                } catch (Exception e) {
                    try {
                        out.put("ok", false).put("error", "network");
                    } catch (Exception ignored) {
                    }
                } finally {
                    if (c != null) c.disconnect();
                }
                callback(id, true, out.toString());
            }).start();
        }

        @JavascriptInterface
        public void installUpdate(final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                try {
                    if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
                        startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
                        out.put("ok", false).put("error", "permission");
                        callback(id, true, out.toString());
                        return;
                    }
                    if (apkAssetUrl == null) {
                        out.put("ok", false).put("error", "no-asset");
                        callback(id, true, out.toString());
                        return;
                    }
                    HttpURLConnection c = github(apkAssetUrl, "application/octet-stream");
                    int code = c.getResponseCode();
                    if (code >= 300 && code < 400) {
                        String loc = c.getHeaderField("Location");
                        c.disconnect();
                        c = (HttpURLConnection) new URL(loc).openConnection();
                        c.setConnectTimeout(15000);
                        c.setReadTimeout(30000);
                        code = c.getResponseCode();
                    }
                    if (code != 200) {
                        c.disconnect();
                        out.put("ok", false).put("error", "http-" + code);
                        callback(id, true, out.toString());
                        return;
                    }
                    File dir = new File(getCacheDir(), "updates");
                    dir.mkdirs();
                    File apk = new File(dir, APK_NAME);
                    long total = c.getContentLengthLong(), done = 0;
                    int lastPct = -1;
                    try (InputStream in = c.getInputStream(); FileOutputStream fo = new FileOutputStream(apk)) {
                        byte[] buf = new byte[16384];
                        int n;
                        while ((n = in.read(buf)) != -1) {
                            fo.write(buf, 0, n);
                            done += n;
                            if (total > 0) {
                                int pct = (int) (done * 100 / total);
                                if (pct != lastPct) {
                                    lastPct = pct;
                                    js("window.__updateProgress&&window.__updateProgress(" + pct + ")");
                                }
                            }
                        }
                    } finally {
                        c.disconnect();
                    }
                    Uri uri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", apk);
                    Intent i = new Intent(Intent.ACTION_VIEW);
                    i.setDataAndType(uri, "application/vnd.android.package-archive");
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(i);
                    out.put("ok", true);
                } catch (Exception e) {
                    try {
                        out.put("ok", false).put("error", "network");
                    } catch (Exception ignored) {
                    }
                }
                callback(id, true, out.toString());
            }).start();
        }
    }

    @Override
    public void onBackPressed() {
        // Back, the same in every aGolden app: close the inner screen that's open, otherwise go to the first tab,
        // otherwise leave the app (it keeps running in the background, like Home)
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(function(){try{return !!((window.goBack&&window.goBack())||(window.agBack&&window.agBack()));}catch(e){return false;}})()", v -> {
            if (!"true".equals(v)) { try { moveTaskToBack(true); } catch (Exception e) { finish(); } }
        });
    }

    /** The phone's status and navigation bars take the page's background ("dark|rgb(20, 22, 26)"), with dark icons in Light. */
    private void agBars(String s) {
        try {
            String t = s == null ? "" : s.split("\\|")[0];
            int c = 0xFF000000;
            java.util.regex.Matcher m = java.util.regex.Pattern.compile("(\\d+)\\D+(\\d+)\\D+(\\d+)").matcher(s == null ? "" : s);
            if (m.find()) c = 0xFF000000 | (Integer.parseInt(m.group(1)) << 16) | (Integer.parseInt(m.group(2)) << 8) | Integer.parseInt(m.group(3));
            else if ("light".equals(t)) c = 0xFFF3F4F6;
            android.view.Window w = getWindow();
            w.setStatusBarColor(c);
            w.setNavigationBarColor(c);
            if (web != null) web.setBackgroundColor(c);
            android.view.View d = w.getDecorView();
            int f = d.getSystemUiVisibility(), lightBits = android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | android.view.View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            d.setSystemUiVisibility("light".equals(t) ? (f | lightBits) : (f & ~lightBits));
        } catch (Exception ignored) {}
    }
}
