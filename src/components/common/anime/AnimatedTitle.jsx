import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { cn } from "~/lib/utils";

const AnimatedTitle = ({
  icon: Icon,
  title,
  subtitle,
  className,
  titleClassName,
  threshold = 0.2,
  once = true,
}) => {
  const rootRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(element);
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once]);

  useEffect(() => {
    if (!isVisible || !rootRef.current) return;

    const iconEl = rootRef.current.querySelector('[data-animate="icon"]');
    const titleEl = rootRef.current.querySelector('[data-animate="title"]');
    const subtitleEl = rootRef.current.querySelector('[data-animate="subtitle"]');

    const anim1 = animate(iconEl, {
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 500,
      ease: "out(3)",
      autoplay: true,
    });

    const anim2 = animate(titleEl, {
      opacity: [0, 1],
      translateX: [-20, 0],
      duration: 500,
      ease: "out(2)",
      autoplay: true,
    });

    const anims = [anim1, anim2];

    if (subtitleEl) {
      const anim3 = animate(subtitleEl, {
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 400,
        ease: "out(2)",
        autoplay: true,
      });
      anims.push(anim3);
    }

    return () => anims.forEach((a) => a?.cancel?.());
  }, [isVisible]);

  return (
    <div ref={rootRef} className={cn("space-y-1", className)}>
      <div className="inline-flex items-center gap-3">
        {Icon && (
          <div
            data-animate="icon"
            className="flex-shrink-0 p-2 rounded-lg bg-heritage-light"
            style={{ opacity: 0 }}
          >
            <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-heritage" />
          </div>
        )}
        <div data-animate="title" style={{ opacity: 0 }}>
          <h2
            className={cn(
              "text-2xl sm:text-3xl text-heritage-dark font-semibold tracking-tight",
              titleClassName,
            )}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              data-animate="subtitle"
              className="text-sm text-muted-foreground mt-0.5"
              style={{ opacity: 0 }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimatedTitle;
