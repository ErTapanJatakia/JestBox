package com.jestbox.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.SystemClock;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import ru.rustore.sdk.review.RuStoreReviewManager;
import ru.rustore.sdk.review.RuStoreReviewManagerFactory;
import ru.rustore.sdk.review.model.ReviewInfo;

@CapacitorPlugin(name = "RuStoreReview")
public final class RuStoreReviewPlugin extends Plugin {
    private static final String PREFS = "jestbox_rustore_review";
    private static final String LAST_REQUEST_AT = "last_request_at";
    private static final long REQUEST_COOLDOWN_MS = 24L * 60L * 60L * 1000L;
    private static final long REVIEW_INFO_TTL_MS = 4L * 60L * 1000L;

    private RuStoreReviewManager reviewManager;
    private ReviewInfo pendingReviewInfo;
    private long preparedAtElapsed;

    @PluginMethod
    public void prepare(PluginCall call) {
        SharedPreferences preferences = getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        long now = System.currentTimeMillis();
        long lastRequestAt = preferences.getLong(LAST_REQUEST_AT, 0L);
        if (lastRequestAt > 0L && (now < lastRequestAt || now - lastRequestAt < REQUEST_COOLDOWN_MS)) {
            call.resolve(new JSObject().put("ready", false));
            return;
        }

        // Persist the local cooldown before contacting RuStore so repeated launches
        // cannot exceed the SDK's documented once-per-day request limit.
        if (!preferences.edit().putLong(LAST_REQUEST_AT, now).commit()) {\n            call.resolve(new JSObject().put("ready", false));\n            return;\n        }
        pendingReviewInfo = null;

        try {
            if (reviewManager == null) {
                reviewManager = RuStoreReviewManagerFactory.INSTANCE.create(getContext());
            }
            reviewManager.requestReviewFlow()
                .addOnSuccessListener(info -> {
                    pendingReviewInfo = info;
                    preparedAtElapsed = SystemClock.elapsedRealtime();
                    call.resolve(new JSObject().put("ready", true));
                })
                .addOnFailureListener(error -> {
                    pendingReviewInfo = null;
                    call.resolve(new JSObject().put("ready", false));
                });
        } catch (Exception ignored) {
            pendingReviewInfo = null;
            call.resolve(new JSObject().put("ready", false));
        }
    }

    @PluginMethod
    public void launch(PluginCall call) {
        ReviewInfo info = pendingReviewInfo;
        pendingReviewInfo = null;
        long age = SystemClock.elapsedRealtime() - preparedAtElapsed;
        if (info == null || age < 0L || age > REVIEW_INFO_TTL_MS || reviewManager == null) {
            call.resolve();
            return;
        }

        try {
            reviewManager.launchReviewFlow(info)
                .addOnSuccessListener(result -> call.resolve())
                .addOnFailureListener(error -> call.resolve());
        } catch (Exception ignored) {
            call.resolve();
        }
    }
}
