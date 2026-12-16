import { syncLanguageLinks } from "./locale.js";
function mountMenu(signal) {
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const menus = document.querySelectorAll('.site-mast details[name="site-tools"]');
  for (const menu of menus) {
    const summary = menu.querySelector("summary");
    if (!summary) continue;
    let timer;
    let openedByHover = false;
    const cancelTimer = () => {
      window.clearTimeout(timer);
      timer = void 0;
    };
    menu.addEventListener("pointerenter", cancelTimer, { signal });
    menu.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || !fine.matches || menu.open || timer !== void 0) return;
      timer = window.setTimeout(() => {
        timer = void 0;
        if (document.querySelector(".site-mast details[open] :focus-visible")) return;
        openedByHover = true;
        menu.setAttribute("data-pointer-open", "");
        menu.open = true;
      }, 160);
    }, { signal });
    menu.addEventListener("pointerleave", () => {
      cancelTimer();
      if (openedByHover) timer = window.setTimeout(() => {
        if (!menu.contains(document.activeElement)) menu.open = false;
      }, 240);
    }, { signal });
    summary.addEventListener("pointerdown", () => {
      cancelTimer();
      openedByHover = false;
      menu.setAttribute("data-pointer-open", "");
    }, { signal });
    menu.addEventListener("keydown", () => menu.removeAttribute("data-pointer-open"), { signal });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !menu.open) return;
      event.preventDefault();
      menu.open = false;
      if (menu.contains(document.activeElement)) summary.focus();
    }, { signal });
    menu.addEventListener("focusout", (event) => {
      if (event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) menu.open = false;
    }, { signal });
    document.addEventListener("pointerdown", (event) => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }, { signal });
    menu.addEventListener("click", (event) => {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link) return;
      menu.open = false;
      if (!link.getAttribute("href")?.startsWith("#")) return;
      const destination = document.getElementById(link.hash.slice(1));
      if (destination) {
        destination.tabIndex = -1;
        destination.focus({ preventScroll: true });
      }
    }, { signal });
    signal.addEventListener("abort", cancelTimer, { once: true });
  }
  const update = () => syncLanguageLinks();
  update();
  window.addEventListener("hashchange", update, { signal });
  window.addEventListener("site:restore-state", update, { signal });
}
export {
  mountMenu
};
