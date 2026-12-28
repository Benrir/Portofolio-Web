"use client";

import React, { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Box } from "@chakra-ui/react";

import Navbar from "./Navbar";
import Socials from "./ui/Socials";

export interface Slide {
  // Used in the address bar, e.g. /#experiences, and to light up its tab
  id: string;
  content: ReactNode;
}

// Wheel events closer together than this belong to one gesture
const gestureGap = 160;
const wheelThreshold = 40;
const swipeThreshold = 50;

const canScroll = (el: HTMLElement, direction: number) =>
  direction > 0
    ? el.scrollTop + el.clientHeight < el.scrollHeight - 2
    : el.scrollTop > 2;

// Shows one section at a time, pushing sideways like a slide show. Move with
// the bar, arrow keys, wheel or a swipe. A slide taller than the window
// scrolls first, and only a new gesture at its edge turns the page.
const Deck = ({ slides }: { slides: Slide[] }) => {
  const [index, setIndex] = useState(0);
  // Off until the first move, so opening a link to a slide doesn't animate
  const [animate, setAnimate] = useState(false);
  const current = useRef(0);
  const deck = useRef<HTMLDivElement>(null);

  const slideEl = (i: number) =>
    deck.current?.children[i] as HTMLElement | undefined;

  const show = useCallback((next: number) => {
    if (next === current.current) return;
    const el = slideEl(next);
    if (el) el.scrollTop = 0;
    current.current = next;
    setIndex(next);
  }, []);

  // `history` is "push" for jumps, so Back undoes them, and "replace" for
  // stepping, so Back doesn't replay every slide
  const go = useCallback(
    (next: number, history: "push" | "replace") => {
      if (next < 0 || next >= slides.length || next === current.current) return;
      setAnimate(true);
      show(next);
      const url = `#${slides[next].id}`;
      // Next's router keeps its own data in the state, so pass it along
      if (history === "push") window.history.pushState(window.history.state, "", url);
      else window.history.replaceState(window.history.state, "", url);
    },
    [show, slides]
  );

  const step = useCallback(
    (direction: number) => go(current.current + direction, "replace"),
    [go]
  );

  // Follow the address bar: first load, Back and Forward
  useEffect(() => {
    const sync = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const found = slides.findIndex((slide) => slide.id === id);
      if (found >= 0) show(found);
      else if (!id) show(0);
    };
    const onHistory = () => {
      setAnimate(true);
      sync();
    };
    sync();
    window.addEventListener("popstate", onHistory);
    window.addEventListener("hashchange", onHistory);
    return () => {
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("hashchange", onHistory);
    };
  }, [show, slides]);

  // In-page links jump to their slide
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = (e.target as Element).closest?.("a")?.getAttribute("href");
      if (!href?.startsWith("#")) return;
      const next = slides.findIndex((slide) => slide.id === href.slice(1));
      if (next < 0) return;
      e.preventDefault();
      go(next, "push");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [go, slides]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      // The keys belong to a popup while one is open
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") step(1);
      else if (e.key === "ArrowLeft" || e.key === "PageUp") step(-1);
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const direction = e.key === "ArrowDown" ? 1 : -1;
        const el = slideEl(current.current);
        if (!el || canScroll(el, direction)) return;
        // Holding the key down to scroll stops at the edge
        if (!e.repeat) step(direction);
      } else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  useEffect(() => {
    const el = deck.current;
    if (!el) return;

    let lastWheel = 0;
    let travelled = 0;
    // Set once a gesture has scrolled or turned the page, so that the rest of
    // it, including a trackpad's momentum, can't turn another
    let spent = false;
    let turned = false;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      if (e.timeStamp - lastWheel > gestureGap) {
        travelled = 0;
        spent = false;
        turned = false;
      }
      lastWheel = e.timeStamp;
      // Keep the rest of the gesture from scrolling the slide it turned to
      if (turned) e.preventDefault();
      if (spent) return;
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = sideways ? e.deltaX : e.deltaY;
      const slide = slideEl(current.current);
      if (!delta || !slide) return;
      if (!sideways && canScroll(slide, Math.sign(delta))) {
        spent = true;
        return;
      }
      // Firefox reports lines rather than pixels
      travelled += e.deltaMode === 1 ? delta * 16 : delta;
      if (Math.abs(travelled) < wheelThreshold) return;
      spent = true;
      turned = true;
      step(Math.sign(travelled));
    };

    let start: { x: number; y: number; up: boolean; down: boolean } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const slide = slideEl(current.current);
      const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
      if (e.touches.length !== 1 || zoomed || !slide) {
        start = null;
        return;
      }
      start = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        up: !canScroll(slide, -1),
        down: !canScroll(slide, 1),
      };
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!start) return;
      const dx = start.x - e.changedTouches[0].clientX;
      const dy = start.y - e.changedTouches[0].clientY;
      const { up, down } = start;
      start = null;
      if (Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (Math.abs(dx) > swipeThreshold) step(Math.sign(dx));
      } else if ((dy > swipeThreshold && down) || (dy < -swipeThreshold && up)) {
        step(Math.sign(dy));
      }
    };
    const onTouchCancel = () => {
      start = null;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [step]);

  // Lazy images off to the side would only load on arrival, so fetch the
  // neighbours' once this slide has settled
  useEffect(() => {
    const timer = setTimeout(() => {
      for (const i of [index + 1, index - 1]) {
        slideEl(i)
          ?.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
          .forEach((img) => (img.loading = "eager"));
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [index]);

  // Move focus along with the slide, so the keyboard scrolls the one showing.
  // The bar's own arrows keep it, to be pressed again.
  useEffect(() => {
    if (!animate) return;
    const timer = setTimeout(() => {
      if (document.activeElement?.hasAttribute("data-step")) return;
      slideEl(index)?.focus({ preventScroll: true });
    }, 60);
    return () => clearTimeout(timer);
  }, [index, animate]);

  return (
    <>
      <Navbar
        active={slides[index].id}
        index={index}
        count={slides.length}
        onStep={step}
      />
      <Box
        as="main"
        id="main"
        ref={deck}
        position="fixed"
        inset="0"
        // `clip` rather than `hidden`: the browser can't scroll it sideways
        overflow="clip"
      >
        {slides.map(({ id, content }, i) => (
          <Box
            key={id}
            data-slide={id}
            tabIndex={-1}
            position="absolute"
            inset="0"
            display="flex"
            flexDirection="column"
            overflowX="hidden"
            overflowY="auto"
            overscrollBehavior="contain"
            outline="none"
            visibility={i === index ? "visible" : "hidden"}
            style={{
              transform: `translateX(${Math.sign(i - index) * 100}%)`,
              // Hidden slides leave the tab order; `visibility` waits for the
              // move to finish before hiding the old one
              transition: animate
                ? "transform 650ms cubic-bezier(0.65, 0, 0.25, 1), visibility 650ms"
                : "none",
            }}
          >
            {content}
          </Box>
        ))}
      </Box>
      {/* Wide windows have a free margin beside every slide */}
      <Socials hideBelow="xl" position="fixed" />
    </>
  );
};

export default Deck;
