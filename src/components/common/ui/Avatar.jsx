import { useState } from "react";
import { cn } from "~/lib/utils";

const SIZES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg",
};

function getInitials(name) {
  if (!name) return "??";
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
}

function Avatar({ className, size = "md", ...props }) {
  return (
    <div
      className={cn(
        "relative flex shrink-0 overflow-hidden rounded-full",
        SIZES[size],
        className,
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, src, alt = "", ...props }) {
  const [error, setError] = useState(false);
  if (error || !src) return null;
  return (
    <img
      src={src}
      alt={alt}
      className={cn("aspect-square h-full w-full object-cover", className)}
      onError={() => setError(true)}
      {...props}
    />
  );
}

function AvatarFallback({ className, name, children, ...props }) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground font-medium",
        className,
      )}
      {...props}
    >
      {children || getInitials(name)}
    </div>
  );
}

export { Avatar, AvatarImage, AvatarFallback };
