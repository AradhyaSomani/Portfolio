"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
const watchReduced = (notify: () => void) => {
  const query = matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

/** True when the visitor asks for less motion. Always false in the server render, so hydration matches. */
export function useStill() {
  return useSyncExternalStore(watchReduced, () => matchMedia(REDUCED).matches, () => false);
}

/** Ref plus a flag that is true only while the element is on screen and motion is allowed. */
export function useLive<T extends Element>() {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { amount: 0.2 });
  const still = useStill();
  return { ref, live: seen && !still, still };
}

/** Calls `tick` every `ms` while `on` is true. */
export function useTicker(tick: () => void, ms: number, on: boolean) {
  const latest = useRef(tick);
  useEffect(() => {
    latest.current = tick;
  });
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => latest.current(), ms);
    return () => clearInterval(id);
  }, [ms, on]);
}

/** True on devices with a precise pointer, such as a mouse or trackpad. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return fine;
}

/** Small seeded random generator, so server and browser draw the same thing. */
export function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
