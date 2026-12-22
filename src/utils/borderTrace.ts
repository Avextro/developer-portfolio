import type { PointerEvent, TransitionEvent } from "react";

/**
 * Pointer handlers for `.border-trace` (see global.css). Spread onto the
 * element: `<article className="border-trace" {...borderTraceHandlers}>`.
 */

/** Angle from the element's centre to the pointer (0deg = top, clockwise, matching conic-gradient). */
function pointerAngle(event: PointerEvent<HTMLElement>): string {
  const rect = event.currentTarget.getBoundingClientRect();

  const dx = event.clientX - (rect.left + rect.width / 2);
  const dy = event.clientY - (rect.top + rect.height / 2);

  return `${(Math.atan2(dx, -dy) * 180) / Math.PI}deg`;
}

/** Fill from where the pointer entered. */
function onPointerEnter(event: PointerEvent<HTMLElement>) {
  const element = event.currentTarget;

  // Re-entering mid-erase: snap to idle first so the new fill starts from
  // nothing. Reading the computed style forces the snap to apply before the
  // fill transition starts.
  if (element.dataset.trace === "out") {
    delete element.dataset.trace;
    getComputedStyle(element, "::after").getPropertyValue("--trace-progress");
  }

  element.style.setProperty("--trace-start", pointerAngle(event));
  element.dataset.trace = "in";
}

/** Erase from where the pointer left, letting any unfinished fill carry on. */
function onPointerLeave(event: PointerEvent<HTMLElement>) {
  const element = event.currentTarget;

  element.style.setProperty("--trace-exit", pointerAngle(event));
  element.dataset.trace = "out";
}

/** Once the erase has covered the whole ring, reset to idle. */
function onTransitionEnd(event: TransitionEvent<HTMLElement>) {
  const element = event.currentTarget;

  if (
    event.target === element &&
    event.propertyName === "--trace-erase" &&
    element.dataset.trace === "out"
  ) {
    delete element.dataset.trace;
  }
}

export const borderTraceHandlers = {
  onPointerEnter,
  onPointerLeave,
  onTransitionEnd,
};
