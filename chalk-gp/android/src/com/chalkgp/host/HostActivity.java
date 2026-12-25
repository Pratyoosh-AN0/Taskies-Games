package com.chalkgp.host;

import android.app.*;
import android.content.*;
import android.net.wifi.WifiManager;
import android.os.*;
import android.view.*;
import android.webkit.*;
import java.io.*;

/** Full-screen game plus the server that lets everyone else on the Wi-Fi in. */
public class HostActivity extends Activity {
    private WebView web; private Relay relay; private WifiManager.WifiLock lock;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) try { WindowManager.LayoutParams p = getWindow().getAttributes(); p.getClass().getField("layoutInDisplayCutoutMode").setInt(p, 1); getWindow().setAttributes(p); } catch (Exception e) { }
        web = new WebView(this); web.setBackgroundColor(0xff2b2d35); setContentView(web);
        WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setTextZoom(100); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
        web.setWebViewClient(new WebViewClient() { @Override public boolean shouldOverrideUrlLoading(WebView v, String u) { return !u.startsWith("http://127.0.0.1:"); } });
        web.setWebChromeClient(new WebChromeClient());
        relay = new Relay(new Relay.Files() { public InputStream open(String n) throws IOException { return getAssets().open("public/" + n); } });
        try { relay.start(4455); } catch (IOException e) { new AlertDialog.Builder(this).setMessage("Could not start the game host: " + e.getMessage()).setPositiveButton("Close", new DialogInterface.OnClickListener() { public void onClick(DialogInterface d, int w) { finish(); } }).show(); return; }
        try { WifiManager w = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE); lock = w.createWifiLock(Build.VERSION.SDK_INT >= 29 ? 4 : WifiManager.WIFI_MODE_FULL_HIGH_PERF, "chalkgp"); lock.acquire(); } catch (Exception e) { }
        Intent i = new Intent(this, HostService.class); try { if (Build.VERSION.SDK_INT >= 26) Context.class.getMethod("startForegroundService", Intent.class).invoke(this, i); else startService(i); } catch (Exception e) { }
        web.loadUrl("http://127.0.0.1:" + relay.port + "/?host");
    }
    // The page keeps running when the app is in the background, so a quick look at
    // another app does not freeze the race for everyone. (WebView.onPause is never called.)
    @Override public void onWindowFocusChanged(boolean on) { super.onWindowFocusChanged(on); if (on) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION); }
    @Override public void onBackPressed() { new AlertDialog.Builder(this).setMessage("Stop hosting? This ends the game for everyone.").setNegativeButton("Keep playing", null).setPositiveButton("Stop hosting", new DialogInterface.OnClickListener() { public void onClick(DialogInterface d, int w) { finish(); } }).show(); }
    @Override protected void onDestroy() { super.onDestroy(); if (relay != null) relay.stop(); if (web != null) web.destroy(); if (lock != null && lock.isHeld()) lock.release(); stopService(new Intent(this, HostService.class)); }
}
