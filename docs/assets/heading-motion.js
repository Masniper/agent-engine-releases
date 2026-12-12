const radius = 72;
const lensRadius = 29;
const headingSelector = "main :is(h1,h2,h3,h4,h5,h6)";
function displacementMap(isHeading) {
  const size = radius * 2;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return null;
  const pixels = context.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x + 0.5 - radius, dy = y + 0.5 - radius;
      const distance = Math.hypot(dx, dy);
      const zoom = Math.min(1, Math.max(0, (lensRadius - distance) / 8)) * 0.27;
      const bend = isHeading ? Math.max(0, 1 - distance / radius) ** 2 : 0;
      const offset = (y * size + x) * 4;
      pixels.data[offset] = 128 + (-dx * zoom + 4 * bend) * 8;
      pixels.data[offset + 1] = 128 + (-dy * zoom - 9 * bend) * 8;
      pixels.data[offset + 3] = 255;
    }
  }
  context.putImageData(pixels, 0, 0);
  return canvas.toDataURL();
}
function mountHeadingMotion(signal) {
  const active = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none) and (prefers-contrast: no-preference)");
  const transparent = matchMedia("(prefers-reduced-transparency: reduce)");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "pointer-optics");
  svg.setAttribute("aria-hidden", "true");
  const ring = document.createElement("span");
  ring.className = "glass-pointer";
  ring.setAttribute("aria-hidden", "true");
  ring.hidden = true;
  document.body.append(svg, ring);
  let frame = 0;
  let point;
  let heading;
  let content;
  function optics(id, isHeading) {
    const element = document.createElementNS(svg.namespaceURI, "filter");
    element.id = id;
    element.setAttribute("color-interpolation-filters", "sRGB");
    element.innerHTML = '<feFlood flood-color="rgb(128,128,0)" result="neutral"/><feImage width="144" height="144"/><feComposite in2="neutral" operator="over"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/>';
    const map = element.querySelector("feImage");
    const warp = element.lastElementChild;
    const image = displacementMap(isHeading);
    if (!map || !warp || !image) return null;
    map.setAttribute("href", image);
    svg.append(element);
    let source = null;
    let strength = 0;
    function clear() {
      source?.removeAttribute("data-pointer-optic");
      source = null;
      strength = 0;
    }
    const draw = (target) => {
      if (target && source !== target) {
        clear();
        source = target;
        source.setAttribute("data-pointer-optic", id);
      }
      if (!source) return false;
      if (target && point) {
        const rect = source.getBoundingClientRect();
        map.setAttribute("x", String(point.x - rect.left - radius));
        map.setAttribute("y", String(point.y - rect.top - radius));
      }
      strength = target ? Math.min(1, strength + 0.25) : strength * 0.7;
      if (strength < 0.015) {
        clear();
        return false;
      }
      warp.setAttribute("scale", (32 * strength).toFixed(2));
      return strength < 1;
    };
    return { draw, clear };
  }
  function paint() {
    frame = 0;
    const target = point?.target;
    const title = target?.closest(headingSelector);
    const surface = title ? null : target?.closest("p,li,dt,dd,pre,td,th,caption,label,summary,button,a,figcaption,img,svg,small,blockquote");
    const movingTitle = heading?.draw(title);
    const movingSurface = content?.draw(surface instanceof SVGElement ? surface.closest("button,a,figure") : surface);
    if (movingTitle || movingSurface) frame = requestAnimationFrame(paint);
  }
  function hide() {
    point = void 0;
    ring.hidden = true;
    document.documentElement.removeAttribute("data-glass-pointer");
    cancelAnimationFrame(frame);
    frame = 0;
    heading?.clear();
    content?.clear();
  }
  document.addEventListener("pointermove", (event) => {
    if (!active.matches || transparent.matches || event.pointerType !== "mouse" || event.buttons || !(event.target instanceof Element) || event.target.closest("input,textarea,select,[contenteditable]:not([contenteditable=false])")) return hide();
    if (heading === void 0) heading = optics("heading-refraction", true);
    if (content === void 0) content = optics("text-refraction", false);
    if (!heading || !content) return hide();
    point = { x: event.clientX, y: event.clientY, target: event.target };
    ring.hidden = false;
    ring.style.transform = `translate3d(${point.x}px,${point.y}px,0)`;
    document.documentElement.setAttribute("data-glass-pointer", "");
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive: true, signal });
  for (const event of ["pointerdown", "pointercancel", "keydown", "visibilitychange", "scroll"]) {
    document.addEventListener(event, hide, { capture: true, passive: true, signal });
  }
  document.documentElement.addEventListener("pointerleave", hide, { signal });
  window.addEventListener("blur", hide, { signal });
  window.addEventListener("resize", hide, { signal });
  active.addEventListener("change", hide, { signal });
  transparent.addEventListener("change", hide, { signal });
  signal.addEventListener("abort", () => {
    hide();
    svg.remove();
    ring.remove();
  }, { once: true });
}
export {
  mountHeadingMotion
};
