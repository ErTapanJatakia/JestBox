package com.jestbox.app;

import android.app.Activity;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import ru.rustore.sdk.appupdate.manager.factory.RuStoreAppUpdateManagerFactory;
import ru.rustore.sdk.appupdate.manager.RuStoreAppUpdateManager;
import ru.rustore.sdk.appupdate.model.AppUpdateInfo;
import ru.rustore.sdk.appupdate.model.AppUpdateOptions;
import ru.rustore.sdk.appupdate.model.AppUpdateType;
import ru.rustore.sdk.appupdate.model.UpdateAvailability;

/** Narrow Capacitor bridge for user-initiated RuStore FLEXIBLE updates only. */
@CapacitorPlugin(name = "RuStoreAppUpdate")
public final class RuStoreAppUpdatePlugin extends Plugin {
    private RuStoreAppUpdateManager manager;
    private AppUpdateInfo pendingInfo;

    private RuStoreAppUpdateManager manager() {
        if (manager == null) {
            manager = RuStoreAppUpdateManagerFactory.INSTANCE.create(getActivity());
        }
        return manager;
    }

    @PluginMethod
    public void checkForUpdate(PluginCall call) {
        try {
            manager().getAppUpdateInfo()
                .addOnSuccessListener(info -> {
                    pendingInfo = info;
                    boolean available = info.getUpdateAvailability() == UpdateAvailability.UPDATE_AVAILABLE;
                    call.resolve(new JSObject()
                        .put("available", available)
                        .put("updateAvailability", String.valueOf(info.getUpdateAvailability()))
                        .put("installStatus", String.valueOf(info.getInstallStatus())));
                })
                .addOnFailureListener(error -> {
                    pendingInfo = null;
                    call.resolve(new JSObject().put("available", false).put("checkFailed", true));
                });
        } catch (Exception ignored) {
            pendingInfo = null;
            call.resolve(new JSObject().put("available", false).put("checkFailed", true));
        }
    }

    @PluginMethod
    public void startFlexibleUpdate(PluginCall call) {
        AppUpdateInfo info = pendingInfo;
        pendingInfo = null;
        if (info == null || info.getUpdateAvailability() != UpdateAvailability.UPDATE_AVAILABLE) {
            call.resolve(new JSObject().put("started", false));
            return;
        }
        try {
            manager().startUpdateFlow(info, new AppUpdateOptions.Builder().appUpdateType(AppUpdateType.FLEXIBLE).build())
                .addOnSuccessListener(resultCode ->
                    call.resolve(new JSObject()
                        .put("started", resultCode == Activity.RESULT_OK)
                        .put("resultCode", resultCode)))
                .addOnFailureListener(error ->
                    call.resolve(new JSObject().put("started", false)));
        } catch (Exception ignored) {
            call.resolve(new JSObject().put("started", false));
        }
    }

    @PluginMethod
    public void completeFlexibleUpdate(PluginCall call) {
        try {
            manager().completeUpdate(
                new AppUpdateOptions.Builder().appUpdateType(AppUpdateType.FLEXIBLE).build())
                .addOnSuccessListener(ignored -> call.resolve(new JSObject().put("completed", true)))
                .addOnFailureListener(error -> call.resolve(new JSObject().put("completed", false)));
        } catch (Exception ignored) {
            call.resolve(new JSObject().put("completed", false));
        }
    }
}
