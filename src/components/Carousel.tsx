import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import "./Carousel.css";

interface CarouselProps {
  children: ReactNode;

  // Animation
  itemEdgeToEdgeTime?: number;
  playPauseRampTime?: number;

  // Interaction
  enableDrag?: boolean;
  pauseOnHover?: boolean;
}

function Carousel({
  children,
  itemEdgeToEdgeTime = 15,
  playPauseRampTime = 250,
  enableDrag = true,
  pauseOnHover = true,
}: CarouselProps) {
  const items = Children.toArray(children);

  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);

  const durationMsRef = useRef(30000);
  const pixelTimeRef = useRef(0);

  const dragStartX = useRef(0);
  const dragStartTime = useRef(0);
  const isDragging = useRef(false);
  const hasDragged = useRef(false);

  const rampPlaybackRate = (targetRate: number) => {
    const animation = animationRef.current;
    if (!animation) return;

    const startRate = animation.playbackRate;
    const startTime = performance.now();

    const animateRamp = (now: number) => {
      const progress = Math.min((now - startTime) / playPauseRampTime, 1);

      // Ease in/out
      const eased = progress * progress * (3 - 2 * progress);

      animation.playbackRate = startRate + (targetRate - startRate) * eased;

      if (progress < 1) {
        requestAnimationFrame(animateRamp);
      }
    };

    requestAnimationFrame(animateRamp);
  };

  useEffect(() => {
    const group = groupRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;

    if (!group || !track || !viewport) return;

    animationRef.current = track.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      {
        duration: durationMsRef.current,
        iterations: Infinity,
        easing: "linear",
      },
    );

    const updateDuration = () => {
      const groupWidth = group.getBoundingClientRect().width;
      const averageItemWidth = groupWidth / items.length;
      const viewportWidth = viewport.clientWidth;

      if (groupWidth <= 0 || viewportWidth <= 0 || averageItemWidth <= 0)
        return;

      const newDurationMs =
        (groupWidth / (averageItemWidth + viewportWidth)) *
        itemEdgeToEdgeTime *
        1000;

      console.log("Viewport resized:", viewportWidth);

      durationMsRef.current = newDurationMs;
      pixelTimeRef.current = newDurationMs / groupWidth;

      animationRef.current?.effect?.updateTiming({
        duration: newDurationMs,
      });

      console.log({
        viewportWidth,
        newDurationSeconds: newDurationMs / 1000,
        actualDuration: animationRef.current?.effect?.getTiming().duration,
      });
    };

    const observer = new ResizeObserver(updateDuration);

    observer.observe(group);
    observer.observe(track);
    observer.observe(viewport);

    updateDuration();

    return () => {
      animationRef.current?.cancel();
      animationRef.current = null;
      observer.disconnect();
    };
  }, []);

  // Drag is tracked with window listeners rather than pointer capture: capture
  // retargets the pointer to the track, which fires pointerleave on the card
  // under the cursor and erases its border-trace highlight mid-drag.
  const stopDragRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopDragRef.current?.(), []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enableDrag || event.button !== 0) return;

    isDragging.current = true;
    hasDragged.current = false;

    dragStartX.current = event.clientX;

    const currentTime = animationRef.current?.currentTime;
    dragStartTime.current = typeof currentTime === "number" ? currentTime : 0;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isDragging.current) return;

      const dragDistance = dragStartX.current - moveEvent.clientX;

      if (!hasDragged.current) {
        if (Math.abs(dragDistance) < 5) return;
        hasDragged.current = true;
      }

      const newTime =
        dragStartTime.current + dragDistance * pixelTimeRef.current;
      const durationMs = durationMsRef.current;
      const wrappedTime = ((newTime % durationMs) + durationMs) % durationMs;

      if (animationRef.current) {
        animationRef.current.currentTime = wrappedTime;
      }
    };

    const stopDrag = () => {
      isDragging.current = false;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
      stopDragRef.current = null;
    };

    stopDragRef.current?.();
    stopDragRef.current = stopDrag;
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (hasDragged.current) {
      event.preventDefault();
      event.stopPropagation();
      hasDragged.current = false;
    }
  };

  const handleMouseEnter = () => {
    if (pauseOnHover) {
      rampPlaybackRate(0);
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) {
      rampPlaybackRate(1);
    }
  };

  return (
    <div className="carousel relative w-full ">
      <div
        className="carousel-mask w-full overflow-hidden"
        ref={viewportRef}
        role="region"
        aria-label="Carousel"
        tabIndex={0}
      >
        <div
          className="flex w-max select-none"
          ref={trackRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onPointerDown={handlePointerDown}
          onClickCapture={handleClickCapture}
        >
          <div className="flex shrink-0 gap-3 pr-3" ref={groupRef}>
            {items}
          </div>
          <div className="flex shrink-0 gap-3 pr-3" aria-hidden="true">
            {items.map((child, index) =>
              isValidElement(child)
                ? cloneElement(child, {
                    key: `duplicate-${index}`,
                  })
                : child,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Carousel;
