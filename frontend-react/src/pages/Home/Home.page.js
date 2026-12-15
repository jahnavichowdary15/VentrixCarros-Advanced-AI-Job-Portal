// Page behaviour ported from frontend/index.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const loaderScreen =
      document.getElementById("loaderScreen");

    const skipLoader =
      document.getElementById("skipLoader");

    const menuToggle =
      document.getElementById("menuToggle");

    const mainNavigation =
      document.getElementById("mainNavigation");

    let loaderHidden = false;

    function hideLoader() {
      if (loaderHidden) {
        return;
      }

      loaderHidden = true;
      loaderScreen.classList.add("hide");
      document.body.classList.remove("loading");
    }

    listen(window, "load", () => {
      timers.setTimeout(hideLoader, 1800);
    });

    skipLoader.addEventListener("click", hideLoader);

    timers.setTimeout(hideLoader, 4000);

    menuToggle.addEventListener("click", () => {
      const isOpen =
        mainNavigation.classList.toggle("is-open");

      menuToggle.setAttribute(
        "aria-expanded",
        isOpen
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      );
    });

    document
      .querySelectorAll(".main-navigation a")
      .forEach((link) => {
        link.addEventListener("click", () => {
          mainNavigation.classList.remove("is-open");

          menuToggle.setAttribute(
            "aria-expanded",
            "false"
          );

          menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
          );
        });
      });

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
