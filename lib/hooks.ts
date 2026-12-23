"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True when the visitor asked their system for less motion. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
}

/** True while the element is on screen. */
export function useInView(ref: RefObject<Element | null>, threshold: number) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}

/** Autoplay state for a demo: on by default, off for reduced motion, and the visitor's choice wins. */
export function usePlaying() {
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  const toggle = useCallback(() => setChoice(!playing), [playing]);
  const stop = useCallback(() => setChoice(false), []);
  return { playing, reduced, toggle, stop };
}

/** Types a text two letters at a time. Give the component a new `key` to start again. */
export function useTypewriter(text: string, onDone?: () => void) {
  const reduced = useReducedMotion();
  const [length, setLength] = useState(0);
  const shown = reduced ? text.length : length;
  const done = shown >= text.length;

  useEffect(() => {
    if (done) {
      onDone?.();
      return;
    }
    const timer = setTimeout(() => setLength((n) => n + 2), 24);
    return () => clearTimeout(timer);
  }, [done, length, onDone]);

  return { shown: text.slice(0, shown), done };
}
