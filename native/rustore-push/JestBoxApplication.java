package com.jestbox.app;

import android.app.Application;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;

import ru.rustore.sdk.pushclient.RuStorePushClient;

/** Starts RuStore Push only after a previously recorded, explicit user opt-in. */
public final class JestBoxApplication extends Application {
    private static final String PREFS = "jestbox_push_preferences";
    private static final String OPT_IN = "notifications_opt_in";
    public static volatile boolean pushInitialized = false;
    private static final String PROJECT_ID = "__RUSTORE_PUSH_PROJECT_ID__";

    @Override
    public void onCreate() {
        super.onCreate();
        SharedPreferences preferences = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        boolean optedIn = preferences.getBoolean(OPT_IN, false);
        boolean permissionGranted = Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;

        if (optedIn && permissionGranted) {
            // Manual initialization is deliberately performed only here.
            // No token retrieval is performed and no token is persisted by JestBox.
            RuStorePushClient.INSTANCE.init(this, PROJECT_ID, null);
            pushInitialized = true;
        } else if (optedIn) {
            // Permission was revoked in Android settings; require a fresh opt-in.
            preferences.edit().putBoolean(OPT_IN, false).apply();
        }
    }
}
