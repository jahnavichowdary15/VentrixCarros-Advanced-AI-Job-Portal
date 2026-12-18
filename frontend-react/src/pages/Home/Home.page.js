// Page behaviour ported from frontend/index.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const loaderScreen =
      document.getElementById("loaderScreen");

    const skipLoader =
      document.getElementById("skipLoader");

    let loaderHidden = false;

    function hideLoader() {
      if (loaderHidden) {
        return;
      }

      loaderHidden = true;
      loaderScreen.classList.add("hide");
      document.body.classList.remove("loading");
      window.dispatchEvent(new Event("ventrix:home-ready"));
    }

    listen(window, "load", () => {
      timers.setTimeout(hideLoader, 1800);
    });

    skipLoader.addEventListener("click", hideLoader);

    timers.setTimeout(hideLoader, 4000);

    // The mobile menu is handled by React state in Home.jsx.

    document
      .querySelectorAll(".bookmark-button")
      .forEach((button) => {
        button.addEventListener("click", () => {
          const isSaved =
            button.classList.toggle("saved");

          button.textContent =
            isSaved ? "♥" : "♡";

          button.setAttribute(
            "aria-label",
            isSaved
              ? "Remove saved job"
              : "Save job"
          );
        });
      });
  
}
