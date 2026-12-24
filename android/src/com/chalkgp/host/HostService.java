package com.chalkgp.host;

import android.app.*;
import android.content.*;
import android.os.*;

/** Only exists so Android does not put the host to sleep mid-race. */
public class HostService extends Service {
    @Override public IBinder onBind(Intent i) { return null; }
    @Override public int onStartCommand(Intent i, int f, int id) {
        Notification.Builder b = new Notification.Builder(this);
        if (Build.VERSION.SDK_INT >= 26) try {   // channels are newer than the SDK this compiles against
            Class<?> c = Class.forName("android.app.NotificationChannel"); Object ch = c.getConstructor(String.class, CharSequence.class, int.class).newInstance("host", "Hosting", 2);
            NotificationManager.class.getMethod("createNotificationChannel", c).invoke(getSystemService(NOTIFICATION_SERVICE), ch); Notification.Builder.class.getMethod("setChannelId", String.class).invoke(b, "host");
        } catch (Exception e) { }
        b.setSmallIcon(android.R.drawable.ic_media_play).setContentTitle("Chalk GP").setContentText("Hosting a room on this phone").setOngoing(true)
         .setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, HostActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_IMMUTABLE));
        startForeground(1, b.build()); return START_NOT_STICKY;
    }
    @Override public void onTaskRemoved(Intent i) { stopSelf(); }
}
