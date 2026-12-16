const englishUi = {
  choose: "Choose language",
  copy: "Copy",
  copied: "Copied",
  copiedStatus: "Copied to clipboard.",
  selected: "Selected",
  selectedStatus: "Text selected. Use your device\u2019s Copy command.",
  count: "{0} of {1} experts",
  failed: "This page couldn\u2019t be loaded.",
  retry: "Try again"
};
const persianUi = {
  choose: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0632\u0628\u0627\u0646",
  copy: "\u06A9\u067E\u06CC",
  copied: "\u06A9\u067E\u06CC \u0634\u062F",
  copiedStatus: "\u0645\u062A\u0646 \u06A9\u067E\u06CC \u0634\u062F.",
  selected: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F",
  selectedStatus: "\u0645\u062A\u0646 \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F. \u0622\u0646 \u0631\u0627 \u0628\u0627 \u0641\u0631\u0645\u0627\u0646 \u06A9\u067E\u06CC \u062F\u0633\u062A\u06AF\u0627\u0647 \u0628\u0631\u062F\u0627\u0631.",
  count: "{0} \u0645\u062A\u062E\u0635\u0635 \u0627\u0632 {1}",
  failed: "\u0635\u0641\u062D\u0647 \u0628\u0627\u0632 \u0646\u0634\u062F.",
  retry: "\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647"
};
function currentUi() {
  const data = document.querySelector("#site-copy");
  if (data) return JSON.parse(data.textContent);
  return document.documentElement.lang === "fa" ? persianUi : englishUi;
}
let lastBody, lastState;
function syncLanguageLinks(hash = location.hash, step) {
  const current = new URL(location.href);
  if (step !== void 0) {
    if (step > 1) current.searchParams.set("step", String(step));
    else current.searchParams.delete("step");
  }
  const state = current.search + "|" + hash;
  if (document.body === lastBody && state === lastState) return;
  lastBody = document.body;
  lastState = state;
  for (const link of document.querySelectorAll("[data-language-link],a.language")) {
    if (!(link instanceof HTMLAnchorElement)) continue;
    const url = new URL(link.href);
    url.search = current.search;
    url.hash = hash;
    link.href = url.href;
  }
}
export {
  currentUi,
  englishUi,
  persianUi,
  syncLanguageLinks
};
