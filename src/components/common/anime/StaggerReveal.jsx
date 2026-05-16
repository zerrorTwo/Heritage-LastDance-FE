import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { cn } from "~/lib/utils";

const StaggerReveal = ({
  children,
  direction = "up",
  staggerDelay = 80,
  duration = 600,
  distance = 30,
  easing = "out(2)",
  className = "",
  threshold = 0.1,
  once = true,
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let animation = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsVisible(false);
          if (animation) {
            animation.cancel();
            animation = null;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once]);

  useEffect(() => {
    if (!isVisible || !ref.current) return;

    const children = [...ref.current.children];
    if (!children.length) return;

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

    const anim = animate(children, {
      ...fromProps,
      delay: stagger(staggerDelay),
      duration,
      ease: easing,
      autoplay: true,
    });

    return () => anim?.cancel?.();
  }, [isVisible, direction, staggerDelay, duration, distance, easing]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
};

export default StaggerReveal;
