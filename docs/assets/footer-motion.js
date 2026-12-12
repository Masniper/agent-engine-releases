function mountFooter(signal) {
  const art = document.querySelector(".footer-art");
  if (!art) return;
  const svg = art.querySelector("svg");
  const path = svg?.querySelector("#footer-lettering");
  const toggle = document.querySelector("[data-footer-motion]");
  const quiet = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
  const original = path?.getAttribute("d");
  if (!svg || !path || !toggle || !original) return;
  const pair = /(-?[\d.]+) (-?[\d.]+)/g;
  const parts = original.split(pair);
  const points = [];
  for (let i = 1; i < parts.length; i += 3) points.push([Number(parts[i]), Number(parts[i + 1])]);
  let visible = false;
  let paused = false;
  let target = null;
  let position = null;
  let strength = 0;
  let frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    strength = 0;
    position = target = null;
    if (path.getAttribute("d") !== original) path.setAttribute("d", original);
  };
  const update = () => {
    const active = visible && !document.hidden && !quiet.matches && !paused;
    art.toggleAttribute("data-running", active);
    toggle.hidden = quiet.matches;
    toggle.setAttribute("aria-pressed", String(paused));
    if (!active) reset();
  };
  const draw = () => {
    frame = 0;
    strength += ((target ? 1 : 0) - strength) * 0.23;
    if (!target && strength < 0.012) return reset();
    if (target) {
      position ??= { ...target };
      position.x += (target.x - position.x) * 0.36;
      position.y += (target.y - position.y) * 0.36;
    }
    if (!position) return reset();
    const radius = 145;
    let shape = parts[0];
    for (let n = 0; n < points.length; n++) {
      const [x, y] = points[n];
      const dx = x - position.x, dy = y - position.y;
      const distance = Math.hypot(dx, dy);
      const part = n * 3 + 1;
      if (distance > 0.01 && distance < radius) {
        const offset = (1 - distance / radius) ** 2 * 14 * strength / distance;
        shape += (x + dx * offset).toFixed(2) + " " + (y + dy * offset).toFixed(2);
      } else {
        shape += parts[part] + " " + parts[part + 1];
      }
      shape += parts[part + 2];
    }
    path.setAttribute("d", shape);
    if (!target || strength < 0.995 || Math.hypot(target.x - position.x, target.y - position.y) > 0.1) queue();
  };
  function queue() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function release() {
    target = null;
    if (position) queue();
  }
  art.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || !art.hasAttribute("data-running")) return;
    const matrix = svg.getScreenCTM();
    if (!matrix || !matrix.a) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    target = { x: point.x, y: point.y };
    queue();
  }, { passive: true });
  art.addEventListener("pointerleave", release);
  art.addEventListener("pointercancel", release);
  window.addEventListener("resize", reset, { signal });
  toggle.addEventListener("click", () => {
    paused = !paused;
    update();
  });
  quiet.addEventListener("change", update, { signal });
  document.addEventListener("visibilitychange", update, { signal });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(art);
    signal.addEventListener("abort", () => {
      observer.disconnect();
      reset();
    }, { once: true });
  }
}
export {
  mountFooter
};
