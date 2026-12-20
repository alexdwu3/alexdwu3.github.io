"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const TYPE_MS = 28;
const CARET_FADE_MS = 220;
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Phase = "static" | "pending" | "typing" | "done";

export function TypewriterHeading({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [phase, setPhase] = useState<Phase>("static");
  const [count, setCount] = useState(text.length);
  const [caretVisible, setCaretVisible] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setPhase("static");
      setCount(text.length);
      setCaretVisible(false);
      return;
    }

    setPhase("pending");
    setCount(0);
    setCaretVisible(false);
  }, [text]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const node = ref.current;
    if (!node) return;

    const showFull = () => {
      setPhase("static");
      setCount(text.length);
      setCaretVisible(false);
    };

    if (media.matches) {
      showFull();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setPhase("typing");
        setCaretVisible(true);
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);

    const onMotionChange = () => {
      if (!media.matches) return;
      observer.disconnect();
      showFull();
    };
    media.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", onMotionChange);
    };
  }, [text]);

  useEffect(() => {
    if (phase !== "typing" || count >= text.length) return;

    const id = window.setTimeout(() => {
      const next = count + 1;
      setCount(next);
      if (next >= text.length) setPhase("done");
    }, TYPE_MS);
    return () => window.clearTimeout(id);
  }, [phase, count, text.length]);

  useEffect(() => {
    if (phase !== "done") return;
    const id = window.setTimeout(() => setCaretVisible(false), CARET_FADE_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  const animated = phase !== "static";
  const visibleText = animated ? text.slice(0, count) : text;
  const showCaret = animated && caretVisible;

  return (
    <h2 ref={ref} className={className} aria-label={text}>
      <span className="typewriter-heading" aria-hidden="true">
        <span className="typewriter-phantom">{text}</span>
        <span className="typewriter-live">
          {visibleText}
          {showCaret ? (
            <span className={`typewriter-caret${phase === "done" ? " typewriter-caret-done" : ""}`} />
          ) : null}
        </span>
      </span>
    </h2>
  );
}
