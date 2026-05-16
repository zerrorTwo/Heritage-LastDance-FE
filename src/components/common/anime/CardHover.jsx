import { useRef, useEffect, useCallback } from "react";
import { animate } from "animejs";
import { cn } from "~/lib/utils";

const CardHover = ({
  children,
  className = "",
  tiltAmount = 5,
  scaleAmount = 1.02,
  glare = true,
  perspective = 800,
}) => {
  const ref = useRef(null);
  const animRef = useRef(null);

  const handleMouseMove = useCallback(
    (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -tiltAmount;
      const rotateY = ((x - centerX) / centerX) * tiltAmount;

      if (animRef.current) animRef.current.cancel();

      animRef.current = animate(ref.current, {
        rotateX,
        rotateY,
        scale: scaleAmount,
        duration: 400,
        ease: "out(2)",
        autoplay: true,
      });

      if (glare && ref.current) {
        const glareMoveX = (x / rect.width) * 100;
        const glareMoveY = (y / rect.height) * 100;
        ref.current.style.setProperty(
          "--glare-x",
          `${glareMoveX}%`,
        );
        ref.current.style.setProperty(
          "--glare-y",
          `${glareMoveY}%`,
        );
      }
    },
    [tiltAmount, scaleAmount, glare],
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    if (animRef.current) animRef.current.cancel();

    animRef.current = animate(ref.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 600,
      ease: "out(3)",
      autoplay: true,
    });
  }, []);

  useEffect(() => {
    return () => {
      if (animRef.current) animRef.current.cancel();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative will-change-transform",
        glare &&
          "before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-30",
        glare &&
          "before:bg-[radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(255,255,255,0.3)_0%,transparent_60%)]",
        className,
      )}
      style={{ perspective: `${perspective}px`, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

export default CardHover;
