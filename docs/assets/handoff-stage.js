function mountStage(signal) {
  const stage = document.querySelector("[data-handoff-stage]");
  const range = stage?.querySelector("[data-stage-focus]");
  if (!stage || !range) return;
  const tags = [...stage.querySelectorAll(".stage-tag")];
  const radios = [...document.querySelectorAll('[name="handoff-host"]')];
  const start = document.querySelector("[data-host-start]");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const control = range.closest("label");
  if (!control || tags.length !== 3) return;
  const props = ["--focus", "--px", "--py"];
  let dragging = false, originX = 0, originFocus = 1;
  const focusOn = (value) => stage.style.setProperty("--focus", String(value));
  const settle = (index) => {
    if (!Number.isInteger(index) || index < 0 || index >= tags.length) return;
    range.value = String(index);
    range.setAttribute("aria-valuetext", tags[index].innerText.replace(/\s+/g, " ").trim());
    focusOn(index);
  };
  function chooseHost() {
    const host = radios.find((radio) => radio.checked)?.value || "claude";
    if (start) {
      const url = new URL(start.href);
      url.searchParams.set("host", host);
      start.href = url.pathname + url.search;
    }
    settle(2);
  }
  const tilt = (x = 0, y = 0) => {
    stage.style.setProperty("--px", x.toFixed(3));
    stage.style.setProperty("--py", y.toFixed(3));
  };
  control.hidden = false;
  if (radios.some((radio) => radio.checked && !radio.defaultChecked)) chooseHost();
  else settle(Number(range.value));
  range.addEventListener("input", () => settle(Number(range.value)), { signal });
  for (const radio of radios) radio.addEventListener("change", chooseHost, { signal });
  radios.find((radio) => radio.defaultChecked)?.addEventListener("click", chooseHost, { signal });
  stage.addEventListener("pointermove", (event) => {
    if (dragging || !fine.matches || still.matches) return;
    const box = stage.getBoundingClientRect();
    tilt((event.clientX - box.left) / box.width * 2 - 1, (event.clientY - box.top) / box.height * 2 - 1);
  }, { signal });
  stage.addEventListener("pointerleave", () => tilt(), { signal });
  still.addEventListener("change", () => tilt(), { signal });
  stage.addEventListener("pointerdown", (event) => {
    if (event.button || !(event.target instanceof Element) || event.target.closest("a, input, label, button, summary")) return;
    dragging = true;
    originX = event.clientX;
    originFocus = Number(range.value);
    stage.setPointerCapture(event.pointerId);
    stage.dataset.dragging = "";
    if (event.pointerType === "mouse") event.preventDefault();
  }, { signal });
  stage.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const direction = getComputedStyle(stage).direction === "rtl" ? -1 : 1;
    const step = stage.getBoundingClientRect().width / 3;
    focusOn(Math.min(2, Math.max(0, originFocus + (event.clientX - originX) / step * direction)));
  }, { signal });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    delete stage.dataset.dragging;
    settle(Math.round(Number(stage.style.getPropertyValue("--focus")) || 0));
  };
  stage.addEventListener("pointerup", release, { signal });
  stage.addEventListener("pointercancel", release, { signal });
  signal.addEventListener("abort", () => {
    for (const name of props) stage.style.removeProperty(name);
    delete stage.dataset.dragging;
    control.hidden = true;
  }, { once: true });
}
export {
  mountStage
};
