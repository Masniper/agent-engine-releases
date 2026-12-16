import { syncLanguageLinks } from "./locale.js";
import { mountStage } from "./handoff-stage.js";
import { isRecord } from "./ui-copy.js";
function mountHome(signal, changeUrl) {
  const script = document.getElementById("replay-copy");
  const replay = document.querySelector("[data-handoff-replay]");
  if (!script || !replay) return;
  mountStage(signal);
  let copy;
  try {
    copy = JSON.parse(script.textContent ?? "");
  } catch {
    return;
  }
  const sections = [...document.querySelectorAll("main > section[id]")];
  function sectionInView() {
    const top = document.querySelector(".mast")?.getBoundingClientRect().bottom ?? 0;
    const anchored = sections.find((section) => "#" + section.id === location.hash);
    if (anchored) {
      const box = anchored.getBoundingClientRect();
      if (box.bottom > top && box.top < window.innerHeight) return anchored.id;
    }
    if (window.scrollY < 2) return "overview";
    const footerTop = document.getElementById("footer")?.getBoundingClientRect().top ?? Infinity;
    if (footerTop < window.innerHeight && (location.hash === "#footer" || footerTop < window.innerHeight * 0.45)) return "footer";
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) return sections.at(-1)?.id ?? "overview";
    let active = sections[0];
    let largest = 0;
    for (const section of sections) {
      const box = section.getBoundingClientRect();
      const visible = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, top);
      if (visible > largest) {
        largest = visible;
        active = section;
      }
    }
    return active?.id ?? "overview";
  }
  function updateLanguageLink() {
    const section = sectionInView();
    syncLanguageLinks(section === "overview" ? "" : section);
  }
  const chooser = document.querySelector(".language-menu");
  const trackReadingPosition = () => {
    if (!chooser?.open) updateLanguageLink();
  };
  chooser?.querySelector("summary")?.addEventListener("click", trackReadingPosition, { signal });
  window.addEventListener("scroll", trackReadingPosition, { passive: true, signal });
  window.addEventListener("resize", trackReadingPosition, { signal });
  updateLanguageLink();
  const copyButton = document.querySelector("[data-copy-commands]");
  const installCode = document.querySelector("[data-install-code]");
  const copyStatus = document.querySelector("[data-copy-status]");
  if (copyButton && installCode && copyStatus && isRecord(copy) && typeof copy.copied === "string" && typeof copy.selectCode === "string") {
    const { copied, selectCode } = copy;
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(installCode.textContent);
        copyStatus.textContent = copied;
      } catch {
        const range = document.createRange();
        range.selectNodeContents(installCode);
        const selection = window.getSelection();
        if (!selection) return;
        selection.removeAllRanges();
        selection.addRange(range);
        copyStatus.textContent = selectCode;
      }
    });
  }
  return import("./handoff-replay-client.js").then(({ hydrateReplay }) => {
    hydrateReplay(replay, copy, signal, (url, replace) => {
      changeUrl(url, replace);
      syncLanguageLinks(url.hash);
    });
  }).catch(() => {
  });
}
export {
  mountHome
};
