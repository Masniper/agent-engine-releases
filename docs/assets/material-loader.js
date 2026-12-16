function mountMaterials(signal) {
  if (!window.IntersectionObserver || !window.ResizeObserver) return;
  const opaque = matchMedia("(forced-colors: active), (prefers-contrast: more), (prefers-reduced-transparency: reduce)");
  const stage = document.querySelector("#handoff-glass");
  if (stage && CSS.supports("backdrop-filter", "url(#handoff-glass)")) {
    const enable = () => import("./liquid-glass.js").then(({ createRefractionMap }) => {
      if (signal.aborted) return;
      const map = createRefractionMap("rounded", 160, 112, 12, 0.09, { width: 160, height: 112 });
      if (!map) return;
      stage.querySelector("feDisplacementMap")?.setAttribute("scale", String(map.scale));
      stage.querySelector("feImage")?.setAttribute("href", map.href);
    }).catch(() => {
    });
    if (opaque.matches) opaque.addEventListener("change", enable, { once: true, signal });
    else enable();
  }
  const visible = /* @__PURE__ */ new Set();
  const empty = /* @__PURE__ */ new Set();
  let render;
  let loading;
  function update() {
    if (signal.aborted) return;
    if (render) {
      render(opaque.matches ? empty : visible);
    } else if (visible.size && !opaque.matches) {
      loading ??= import("./session-glass.js").then(({ mountGlassLayer }) => {
        if (signal.aborted) return;
        render = mountGlassLayer(signal);
        update();
      }).catch(() => {
      });
    }
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!(target instanceof HTMLElement)) continue;
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    update();
  });
  document.querySelectorAll("[data-material]").forEach((surface) => observer.observe(surface));
  opaque.addEventListener("change", update, { signal });
  signal.addEventListener("abort", () => observer.disconnect(), { once: true });
}
export {
  mountMaterials
};
