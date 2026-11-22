export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const COLORS = ["#275f5b", "#cfe5ca", "#f5c451", "#e0efdc", "#4e9a8f"];

/** Confetti burst at viewport coordinates. */
export function burst(x: number, y: number) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < 28; i++) {
    const p = document.createElement("i");
    p.className = "cf";
    p.style.background = COLORS[i % COLORS.length];
    document.body.append(p);
    const a = Math.random() * Math.PI * 2;
    const d = 60 + Math.random() * 110;
    p.animate(
      [
        { transform: `translate(${x}px,${y}px) rotate(0deg)`, opacity: 1 },
        {
          transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d - 40}px) rotate(${Math.random() * 720}deg)`,
          opacity: 1,
          offset: 0.6,
        },
        {
          transform: `translate(${x + Math.cos(a) * d * 1.2}px,${y + Math.sin(a) * d + 120}px) rotate(900deg)`,
          opacity: 0,
        },
      ],
      { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" },
    ).onfinish = () => p.remove();
  }
}

/** A coin that arcs from one rect to another. `done` receives the landing point. */
export function flyCoin(
  from: DOMRect,
  to: DOMRect,
  label: string,
  done: (x: number, y: number) => void,
) {
  const x0 = from.left + 30;
  const y0 = from.top + from.height / 2;
  const x1 = to.right - 30;
  const y1 = to.top + to.height / 2;
  if (prefersReducedMotion()) {
    done(x1, y1);
    return;
  }
  const c = document.createElement("div");
  c.className = "coin";
  c.textContent = label;
  document.body.append(c);
  c.animate(
    [
      { transform: `translate(${x0}px,${y0}px) scale(.5)`, opacity: 0 },
      { transform: `translate(${x0}px,${y0}px) scale(1)`, opacity: 1, offset: 0.15 },
      {
        transform: `translate(${(x0 + x1) / 2 + 60}px,${Math.min(y0, y1) - 90}px) scale(1.25) rotate(540deg)`,
        offset: 0.55,
      },
      { transform: `translate(${x1}px,${y1}px) scale(.8) rotate(1080deg)`, opacity: 1 },
    ],
    { duration: 1100, easing: "cubic-bezier(.45,0,.25,1)" },
  ).onfinish = () => {
    c.remove();
    done(x1, y1);
  };
}
