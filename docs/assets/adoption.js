import { syncLanguageLinks } from "./locale.js";
import { readUi } from "./ui-copy.js";
function normalize(text) {
  return text.toLocaleLowerCase().normalize("NFKC").replaceAll("\u064A", "\u06CC").replaceAll("\u0643", "\u06A9").replace(/[\u064b-\u065f]/g, "").replace(/[\u200c\u200d-]/g, " ").replace(/\s+/g, " ").trim();
}
function addCopyControls(root, ui) {
  const status = document.createElement("span");
  status.className = "sr-only";
  status.setAttribute("role", "status");
  root.append(status);
  for (const terminal of root.querySelectorAll(".ad-terminal,.ad-request")) {
    const command = terminal.querySelector("blockquote") ?? terminal.querySelector("code");
    if (!command) continue;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "ad-copy";
    const label = ui.copy;
    copy.textContent = label;
    copy.addEventListener("blur", () => {
      copy.textContent = label;
    });
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(command.textContent);
        copy.textContent = ui.copied;
        status.textContent = ui.copiedStatus;
      } catch {
        const range = document.createRange();
        range.selectNodeContents(command);
        const selection = window.getSelection();
        if (!selection) return;
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = ui.selected;
        status.textContent = ui.selectedStatus;
      }
    });
    terminal.append(copy);
  }
}
function mountAdoption(signal, changeUrl) {
  const root = document.querySelector("[data-adoption]");
  if (!root) return;
  if (root.dataset.adoption === "profile") return addCopyControls(root, readUi());
  const form = root.querySelector("[data-ad-controls]");
  if (!form) return;
  const catalog = root.dataset.adoption === "experts";
  const searchInput = form.querySelector("input[name=q]");
  const control = (name) => {
    const input = form.elements.namedItem(name);
    if (input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof RadioNodeList) return input;
    throw new Error("Unknown filter control: " + name);
  };
  const count = root.querySelector("[data-ad-count]");
  const reset = root.querySelector("[data-ad-reset]");
  const empty = root.querySelector("[data-ad-empty]");
  const clearButton = root.querySelector("[data-ad-clear]");
  const filters = catalog && searchInput && count && reset && empty && clearButton ? { q: searchInput, count, reset, empty, clearButton } : null;
  const supported = root.querySelector("[data-supported]");
  const hostFields = form.querySelector('[name="host"]')?.closest("fieldset");
  if (catalog ? !filters : !supported || !hostFields) return;
  const params = catalog ? ["q", "family"] : ["os", "host"];
  const cards = [...root.querySelectorAll("[data-expert]")].map((card) => ({ card, search: normalize(card.dataset.search ?? "") }));
  const ui = readUi();
  const numbers = new Intl.NumberFormat(document.documentElement.lang);
  let editing = false;
  const display = () => {
    if (filters) {
      const { q } = filters, family = control("family");
      const words = normalize(q.value).split(" ").filter(Boolean);
      let total = 0;
      for (const { card, search } of cards) {
        card.hidden = Boolean(family.value && card.dataset.family !== family.value) || !words.every((word) => search.includes(word));
        if (!card.hidden) total++;
      }
      filters.count.textContent = ui.count.replace("{0}", numbers.format(total)).replace("{1}", numbers.format(cards.length));
      filters.empty.hidden = total !== 0;
      filters.reset.disabled = !q.value && !family.value;
    } else if (supported && hostFields) {
      const os = control("os"), host = control("host");
      for (const pane of root.querySelectorAll("[data-platform]")) pane.hidden = pane.dataset.platform !== os.value;
      for (const pane of root.querySelectorAll("[data-host]")) pane.hidden = pane.dataset.host !== host.value;
      const unsupported = os.value === "macos";
      supported.hidden = unsupported;
      hostFields.disabled = unsupported;
    }
    syncLanguageLinks();
  };
  function save(replace = false) {
    const url = new URL(location.href);
    for (const key of params) {
      const value = control(key).value;
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) {
      changeUrl(url, replace);
    }
    display();
  }
  const restore = () => {
    form.reset();
    const query = new URLSearchParams(location.search);
    for (const key of params) {
      const value = query.get(key);
      if (!value) continue;
      if (key === "q" && filters) filters.q.value = value.slice(0, 160);
      else if ([...form.querySelectorAll(key === "family" ? "option" : 'input[name="' + key + '"]')].some((item) => item.value === value)) {
        control(key).value = value;
      }
    }
    editing = false;
    display();
  };
  if (filters) {
    filters.q.addEventListener("input", () => {
      save(editing);
      editing = true;
    });
    filters.q.addEventListener("blur", () => {
      editing = false;
    });
    const clear = () => {
      form.reset();
      editing = false;
      save();
      filters.q.focus();
    };
    filters.reset.addEventListener("click", clear);
    filters.clearButton.addEventListener("click", clear);
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    editing = false;
  });
  form.addEventListener("change", (event) => {
    if ((event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) && event.target.name !== "q") {
      editing = false;
      save();
    }
  });
  window.addEventListener("popstate", restore, { signal });
  window.addEventListener("site:restore-state", restore, { signal });
  window.addEventListener("pageshow", restore, { signal });
  restore();
  addCopyControls(root, ui);
  form.hidden = false;
}
export {
  mountAdoption
};
