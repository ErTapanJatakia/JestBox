package com.jestbox.app;

import android.Manifest;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;

import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import ru.rustore.sdk.pushclient.RuStorePushClient;

/** Exposes explicit notification opt-in; never prompts automatically. */
@CapacitorPlugin(
    name = "RuStorePush",
    permissions = {
        @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS })
    }
)
public final class RuStorePushPlugin extends Plugin {
    private static final String PREFS = "jestbox_push_preferences";
    private static final String OPT_IN = "notifications_opt_in";

    @PluginMethod
    public void getNotificationPermissionStatus(PluginCall call) {
        boolean osGranted = Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            getPermissionState("notifications") == PermissionState.GRANTED;
        boolean optedIn = getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .getBoolean(OPT_IN, false);
        call.resolve(new JSObject().put("granted", osGranted && optedIn));
    }

    @PluginMethod
    public void requestNotificationPermission(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            getPermissionState("notifications") == PermissionState.GRANTED) {
            saveOptIn(call);
            return;
        }
        requestPermissionForAlias("notifications", call, "notificationPermissionCallback");
    }

    @PermissionCallback
    private void notificationPermissionCallback(PluginCall call) {
        if (getPermissionState("notifications") == PermissionState.GRANTED) {
            saveOptIn(call);
        } else {
            call.resolve(new JSObject().put("granted", false));
        }
    }

    @PluginMethod
    public void disableNotifications(PluginCall call) {
        SharedPreferences preferences = getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        boolean wasOptedIn = preferences.getBoolean(OPT_IN, false);
        boolean permissionGranted = Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            getPermissionState("notifications") == PermissionState.GRANTED;

        boolean saved = preferences.edit().putBoolean(OPT_IN, false).commit();
        if (!saved) {
            call.reject("Could not save the notification preference.");
            return;
        }
        if (!wasOptedIn || !permissionGranted || !JestBoxApplication.pushInitialized) {
            call.resolve(new JSObject().put("disabled", true));
            return;
        }

        // Delete the existing SDK token on explicit opt-out. Future launches will
        // not initialize the SDK because the local opt-in flag is now false.
        RuStorePushClient.INSTANCE.deleteToken()
            .addOnSuccessListener(result -> call.resolve(new JSObject().put("disabled", true)))
            .addOnFailureListener(error -> call.reject(
                "Notifications are disabled locally, but token deletion could not be confirmed."
            ));
    }

    private void saveOptIn(PluginCall call) {
        boolean saved = getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit().putBoolean(OPT_IN, true).commit();
        call.resolve(new JSObject().put("granted", saved));
    }
}
