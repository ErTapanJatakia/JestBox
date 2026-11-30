package com.jestbox.app;

import androidx.annotation.NonNull;

import java.util.List;

import ru.rustore.sdk.pushclient.messaging.service.RuStoreMessagingService;
import ru.rustore.sdk.pushclient.messaging.model.RemoteMessage;
import ru.rustore.sdk.pushclient.messaging.exception.RuStorePushClientException;

/**
 * Minimal RuStore push receiver. No message bodies, tokens, or payload fields
 * are persisted, forwarded, or written to logs.
 */
public final class JestBoxPushMessagingService extends RuStoreMessagingService {
    @Override
    public void onNewToken(@NonNull String token) {
        // Deliberately do not persist or transmit tokens until a secure,
        // consent-aware server-side delivery path exists.
    }

    @Override
    public void onMessageReceived(@NonNull RemoteMessage message) {
        // Notification payloads are displayed by the SDK when notification
        // fields are present. Data-only payloads are intentionally ignored.
    }

    @Override
    public void onDeletedMessages() {
        // No server-side state exists to resynchronize.
    }

    @Override
    public void onError(@NonNull List<? extends RuStorePushClientException> errors) {
        // Avoid logging device, account, token, or message metadata.
    }
}
