"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type DependencyList, type RefObject } from "react";
import { gsap, MOTION_QUERIES, type MotionConditions } from "@/lib/gsap";
import { withIntroMode } from "@/lib/intro";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const noopSubscribe = () => () => {};
const inBrowser = () => false;
const fromServer = () => true;

/**
 * Scoped GSAP setup. Everything created inside `setup` is recorded by a
 * matchMedia context and reverted on unmount, dependency change, or when a
 * media condition flips (e.g. the user toggles reduced motion).
 *
 * A component hydrated from the server HTML (a full page load) is already on
 * screen, so hero intros inside it settle at their end state instead of
 * hiding and replaying the content (see playIntro in src/lib/intro.ts).
 * A component rendered in the browser (a client-side navigation) is marked
 * `data-motion-client` before its first paint and plays its intros in full.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (conditions: MotionConditions) => void | (() => void),
  deps: DependencyList = [],
) {
  // The server snapshot is used only while hydrating, so the first render's value says where this instance came from.
  const hydrating = useSyncExternalStore(noopSubscribe, inBrowser, fromServer);
  const hydrated = useRef(hydrating);

  useIsomorphicLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (!hydrated.current) el.setAttribute("data-motion-client", "");
    const mm = gsap.matchMedia(el);
    mm.add(MOTION_QUERIES, (ctx) => withIntroMode(hydrated.current ? "settle" : "play", () => setup(ctx.conditions as MotionConditions)));
    return () => mm.revert();
  }, deps);
}
