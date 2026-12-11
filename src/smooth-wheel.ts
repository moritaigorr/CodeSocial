import Lenis from "lenis";

export function enableSmoothWheel() {
  return new Lenis({
    autoRaf: true,
    allowNestedScroll: true,
    anchors: true,
    lerp: 0.08,
    wheelMultiplier: 0.3,
  });
}
