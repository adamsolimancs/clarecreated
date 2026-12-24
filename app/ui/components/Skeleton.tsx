import type { ComponentProps } from "react";
import { cn } from "@/app/lib/utils";

/** A decorative placeholder. The region it sits in is responsible for announcing the wait. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-shimmer rounded-md bg-fold bg-[linear-gradient(100deg,transparent_35%,rgb(255_255_255/0.7)_50%,transparent_65%)] bg-[length:200%_100%] bg-no-repeat",
        className,
      )}
      {...props}
    />
  );
}
