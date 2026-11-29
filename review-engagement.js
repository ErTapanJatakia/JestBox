// Review requests are considered only after sustained, voluntary use in this session.
(() => {
  const bridge = window.JestBoxNativeReview;
  if (!bridge || typeof bridge.prepare !== "function" || typeof bridge.launch !== "function") return;

  let jokeInteractions = 0;
  let prepared = false;
  let preparationStarted = false;
  let launchAttempted = false;

  const maybeLaunch = () => {
    if (!prepared || jokeInteractions < 16 || launchAttempted) return;
    launchAttempted = true;
    Promise.resolve(bridge.launch()).catch(() => {});
  };

  document.getElementById("another-button")?.addEventListener("click", () => {
    jokeInteractions += 1;
    if (jokeInteractions === 8 && !preparationStarted) {
      preparationStarted = true;
      Promise.resolve()
        .then(() => bridge.prepare())
        .then(result => {
          prepared = result?.ready === true;
          maybeLaunch();
        })
        .catch(() => {});
    }
    maybeLaunch();
  });
})();
