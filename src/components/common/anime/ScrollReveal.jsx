import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { cn } from "~/lib/utils";

const ScrollReveal = ({
  children,
  direction = "up",
  delay = 0,
  duration = 600,
  distance = 30,
  easing = "out(2)",
  className = "",
  threshold = 0.15,
  once = true,
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once]);

  useEffect(() => {
    if (!isVisible || !ref.current) return;

    const el = ref.current;
    const fromProps =
      direction === "up"
        ? { translateY: [distance, 0], opacity: [0, 1] }
        : direction === "down"
          ? { translateY: [-distance, 0], opacity: [0, 1] }
          : direction === "left"
            ? { translateX: [distance, 0], opacity: [0, 1] }
            : direction === "right"
              ? { translateX: [-distance, 0], opacity: [0, 1] }
            : { translateY: [distance, 0], opacity: [0, 1] };

    const anim = animate(el, {
      ...fromProps,
      delay,
      duration,
      ease: easing,
      autoplay: true,
    });

    return () => anim?.cancel?.();
  }, [isVisible, direction, delay, duration, distance, easing]);

  return (
    <div ref={ref} className={cn("opacity-0", className)}>
      {children}
    </div>
  );
};

export default ScrollReveal;
