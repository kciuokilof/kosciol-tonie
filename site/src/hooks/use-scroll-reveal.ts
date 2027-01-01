"use client";

import { useRef, type CSSProperties } from "react";

/**
 * Previously a scroll-triggered fade-in. The IntersectionObserver reveal left
 * tall sections (Ogłoszenia, Kolęda) stuck at opacity:0 on short mobile
 * viewports — the section never reached the visibility threshold, so content
 * rendered as an empty white box. The reveal animation has been removed:
 * content is always visible. The hook keeps the same API (ref + visible) so
 * existing components need no changes.
 */
export function useScrollReveal(_threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  return { ref, visible: true };
}

/**
 * No-op styling — reveal animation removed. Content always renders fully
 * visible with no opacity/transform/transition. Arguments are accepted for
 * backwards compatibility but ignored.
 */
export function revealStyle(
  _visible: boolean,
  _delayMs: number,
  _options?: { translateY?: number; scale?: boolean; duration?: number },
): CSSProperties {
  return {};
}
