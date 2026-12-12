import { currentUi, englishUi, persianUi } from "./locale.js";
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isUiCopy(value) {
  return isRecord(value) && Object.keys(englishUi).every((key) => typeof value[key] === "string");
}
function readUi() {
  try {
    const raw = currentUi();
    if (isUiCopy(raw)) return raw;
  } catch {
  }
  return document.documentElement.lang === "fa" ? persianUi : englishUi;
}
export {
  isRecord,
  readUi
};
