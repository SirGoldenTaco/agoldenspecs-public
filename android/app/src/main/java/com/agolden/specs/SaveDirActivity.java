package com.agolden.specs;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.provider.DocumentsContract;

import java.util.ArrayList;
import java.util.List;

/* Shared file: kept the same in every Android app that uses it (copied out from the kit, only the package line differs).
 * Settings → Where files are saved: picks the folder (Android's own folder picker), asks whether the files already saved
 * come along, moves them, and remembers the folder. "Use the default" goes back to Download/<App> the same way. */
public class SaveDirActivity extends Activity {
    private String app;
    private Uri from;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        app = getIntent().getStringExtra("app"); if (app == null) app = "aGolden";
        from = SaveDir.tree(this);
        if (b != null) return;
        if (getIntent().getBooleanExtra("reset", false)) { chosen(null); return; }
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION | Intent.FLAG_GRANT_PREFIX_URI_PERMISSION);
        if (from != null) i.putExtra(DocumentsContract.EXTRA_INITIAL_URI, from);
        try { startActivityForResult(i, 7); } catch (Exception e) { done(Tl.t(this, "This phone has no folder picker.")); }
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != 7) return;
        if (res != RESULT_OK || data == null || data.getData() == null) { finish(); return; }
        Uri t = data.getData();
        try { getContentResolver().takePersistableUriPermission(t, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION); }
        catch (Exception e) { done(Tl.t(this, "Android didn't let the app keep that folder. Pick another one.")); return; }
        chosen(t);
    }

    /** to == null: back to Download/<App>. */
    private void chosen(final Uri to) {
        if ((to == null && from == null) || (to != null && to.equals(from))) { save(to, ""); return; }
        new Thread(() -> {
            final int n = SaveDir.list(this, app, from).size();
            runOnUiThread(() -> {
                if (n == 0) { save(to, ""); return; }
                String where = to == null ? SaveDir.top(this) + "/" + app : SaveDir.labelOf(to);
                new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert)
                        .setTitle(Tl.t(this, "Move the files too?"))
                        .setMessage(Tl.t(this, "Files already saved: {1}. Move them to {2}?", n, where) + "\n\n" + Tl.t(this, "Not moving them leaves them where they are; only new files go to the new folder."))
                        .setPositiveButton(Tl.t(this, "Move them"), (d, w) -> moveThen(to))
                        .setNegativeButton(Tl.t(this, "Leave them"), (d, w) -> save(to, ""))
                        .setOnCancelListener(d -> save(to, ""))
                        .show();
            });
        }).start();
    }
    private void moveThen(final Uri to) {
        final AlertDialog busy = new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle(Tl.t(this, "Moving the files…")).setMessage(Tl.t(this, "Starting…")).setCancelable(false).show();
        new Thread(() -> {
            List<String> failed = new ArrayList<>();
            int moved = SaveDir.move(this, app, from, to, failed, (done, total) -> runOnUiThread(() -> busy.setMessage(Tl.t(this, "{1} of {2}", done, total))));
            runOnUiThread(() -> {
                try { busy.dismiss(); } catch (Exception ignored) { }
                save(to, Tl.t(this, "Files moved: {1}.", moved) + (failed.isEmpty() ? "" : " " + Tl.t(this, "Couldn't move {1}:", failed.size()) + " " + String.join(", ", failed.subList(0, Math.min(5, failed.size()))) + (failed.size() > 5 ? "…" : "")));
            });
        }).start();
    }
    private void save(Uri to, String msg) {
        getSharedPreferences(SaveDir.PREFS, 0).edit().putString("tree", to == null ? "" : to.toString()).putString("msg", msg).apply();
        if (from != null && !from.equals(to)) { try { getContentResolver().releasePersistableUriPermission(from, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION); } catch (Exception ignored) { } }
        done(null);
    }
    private void done(String err) {
        if (err != null) getSharedPreferences(SaveDir.PREFS, 0).edit().putString("msg", err).apply();
        if (SaveDir.changed != null) SaveDir.changed.run();
        finish();
    }
}
