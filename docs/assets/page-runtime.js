import { mountMenu } from "./navigation.js";
import { mountHome } from "./site.js";
import { mountFooter } from "./footer-motion.js";
import { mountAdoption } from "./adoption.js";
import { mountHeadingMotion } from "./heading-motion.js";
import { isRecord, readUi } from "./ui-copy.js";
let turbo = null;
let renderedBody;
let lifetime;
let renderedUrl = new URL(location.href);
let renderedIndex = 0;
let visitAction;
function cancelPendingVisit() {
  const pending = turbo?.session.navigator.currentVisit;
  if (pending?.state !== "started") return;
  visitAction = void 0;
  pending.cancelRender();
  pending.request?.cancel();
  pending.fail();
}
function changeUrl(url, replace = false) {
  if (turbo) {
    cancelPendingVisit();
    const stack = turbo.session.history;
    if (replace) stack.replace(url, stack.restorationIdentifier);
    else {
      stack.updateRestorationData({ scrollPosition: { x: scrollX, y: scrollY } });
      stack.push(url);
    }
    renderedIndex = stack.currentIndex;
  } else {
    history[replace ? "replaceState" : "pushState"](history.state, "", url);
  }
  renderedUrl = new URL(url);
}
function mountPage() {
  if (renderedBody === document.body) return;
  renderedBody = document.body;
  lifetime = new AbortController();
  const { signal } = lifetime;
  mountMenu(signal);
  const homeReady = mountHome(signal, changeUrl);
  mountAdoption(signal, changeUrl);
  mountFooter(signal);
  mountHeadingMotion(signal);
  import("./scroll-motion.js").then(({ mountScrollMotion }) => {
    if (!signal.aborted) mountScrollMotion(signal, changeUrl);
  }).catch(() => {
  });
  Promise.all([homeReady, import("./material-loader.js")]).then(([, module]) => {
    if (!signal.aborted) module.mountMaterials(signal);
  }).catch(() => {
  });
}
function recordLocation() {
  renderedUrl = new URL(location.href);
  if (turbo) renderedIndex = turbo.session.history.currentIndex;
}
window.addEventListener("popstate", (event) => {
  const entry = event.state;
  const state = isRecord(entry) ? entry.turbo : null;
  if (!turbo || !isRecord(state) || typeof state.restorationIdentifier !== "string" || typeof state.restorationIndex !== "number" || location.pathname !== renderedUrl.pathname) return;
  event.stopImmediatePropagation();
  cancelPendingVisit();
  const stack = turbo.session.history;
  stack.currentIndex = state.restorationIndex;
  recordLocation();
  stack.replace(renderedUrl, state.restorationIdentifier);
  turbo.session.view.lastRenderedLocation = renderedUrl;
  window.dispatchEvent(new Event("site:restore-state"));
  const point = stack.getRestorationDataForIdentifier(state.restorationIdentifier).scrollPosition;
  if (point) window.scrollTo({ left: point.x, top: point.y, behavior: "instant" });
  else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}, { capture: true });
mountPage();
turbo = await import("./turbo.js").catch(() => null);
if (turbo) {
  let failedVisit2 = function(event, url) {
    const visit = session.navigator.currentVisit;
    if (!visit || visit.location.pathname !== url.pathname || visit.state !== "started") return;
    event.preventDefault();
    const retryUrl = visit.location.href;
    const bodyUrl = renderedUrl;
    const bodyIndex = renderedIndex;
    const restoreDelta = visit.action === "restore" ? bodyIndex - stack.currentIndex : 0;
    visitAction = void 0;
    visit.fail();
    if (restoreDelta) {
      renderedUrl = bodyUrl;
      renderedIndex = bodyIndex;
      history.go(restoreDelta);
    }
    document.getElementById("navigation-error")?.remove();
    const notice = document.createElement("div");
    const ui = readUi();
    notice.id = "navigation-error";
    notice.setAttribute("role", "alert");
    notice.append(ui.failed + " ");
    const link = document.createElement("a");
    link.href = retryUrl;
    link.textContent = ui.retry;
    if (restoreDelta) link.addEventListener("click", (event2) => {
      if (event2.button || event2.metaKey || event2.ctrlKey || event2.altKey || event2.shiftKey) return;
      if (location.href !== bodyUrl.href || stack.currentIndex !== bodyIndex) return;
      event2.preventDefault();
      history.go(-restoreDelta);
    });
    notice.append(link);
    document.body.append(notice);
  };
  var failedVisit = failedVisit2;
  const session = turbo.session;
  const stack = session.history;
  recordLocation();
  window.addEventListener("hashchange", () => {
    if (renderedUrl.pathname === location.pathname) recordLocation();
  });
  document.addEventListener("turbo:click", (event) => {
    const url = new URL(event.detail.url);
    if (!url.pathname.endsWith("/") || url.pathname.startsWith("/agent-engine-releases/downloads/")) {
      event.preventDefault();
    } else if (url.pathname === location.pathname && url.search === location.search) {
      event.preventDefault();
      cancelPendingVisit();
      if (!url.hash) {
        event.detail.originalEvent.preventDefault();
        if (location.hash) changeUrl(url, false);
        window.scrollTo({ top: 0, behavior: "instant" });
        const heading = document.querySelector("main h1");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }
    }
  });
  document.addEventListener("turbo:visit", (event) => {
    visitAction = event.detail.action;
    document.getElementById("navigation-error")?.remove();
  });
  document.addEventListener("turbo:before-render", () => lifetime?.abort());
  document.addEventListener("turbo:render", mountPage);
  document.addEventListener("turbo:load", () => {
    if (visitAction && visitAction !== "restore" && !location.hash) {
      const heading = document.querySelector("main h1");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
    visitAction = void 0;
    recordLocation();
  });
  document.addEventListener("turbo:before-fetch-response", (event) => {
    const response = event.detail.fetchResponse;
    if (event.target === document.documentElement && (!response.succeeded || !response.isHTML)) {
      failedVisit2(event, response.location);
    }
  });
  const reported = /* @__PURE__ */ new WeakSet();
  const reportFailure = (reason) => {
    if (typeof reason === "object" && reason !== null) reported.add(reason);
  };
  document.addEventListener("turbo:before-fetch-request", (event) => {
    if (event.target !== document.documentElement) return;
    const signal = event.detail.fetchOptions.signal;
    signal?.addEventListener("abort", () => reportFailure(signal.reason), { once: true });
  });
  document.addEventListener("turbo:fetch-request-error", (event) => {
    if (event.target !== document.documentElement) return;
    failedVisit2(event, event.detail.request.url);
    if (event.defaultPrevented) reportFailure(event.detail.error);
  });
  window.addEventListener("unhandledrejection", (event) => {
    if (reported.has(event.reason)) event.preventDefault();
  });
}
