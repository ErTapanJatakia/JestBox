import { Capacitor, registerPlugin } from "@capacitor/core";
import { Share } from "@capacitor/share";

window.JestBoxNativeShare = Share;

if (Capacitor.isNativePlatform()) {
  const RuStoreReview = registerPlugin("RuStoreReview");
  window.JestBoxNativeReview = {
    prepare: () => RuStoreReview.prepare(),
    launch: () => RuStoreReview.launch()
  };

  const RuStoreAppUpdate = registerPlugin("RuStoreAppUpdate");
  window.JestBoxNativeAppUpdate = {
    checkForUpdate: () => RuStoreAppUpdate.checkForUpdate(),
    startFlexibleUpdate: () => RuStoreAppUpdate.startFlexibleUpdate(),
    completeFlexibleUpdate: () => RuStoreAppUpdate.completeFlexibleUpdate()
  };

  const RuStorePush = registerPlugin("RuStorePush");
  window.JestBoxNativePush = {
    getNotificationPermissionStatus: () => RuStorePush.getNotificationPermissionStatus(),
    requestNotificationPermission: () => RuStorePush.requestNotificationPermission(),
    disableNotifications: () => RuStorePush.disableNotifications()
  };
}
