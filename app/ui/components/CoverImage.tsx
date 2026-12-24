"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/app/lib/utils";
import type { Cover } from "@/app/lib/recipes/types";
import { WhiskIcon } from "@/app/ui/icons";
import { Skeleton } from "./Skeleton";

type CoverImageProps = {
  cover: Cover;
  /** Leave empty when the title is already next to the photo. */
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

/**
 * A photo that fills its box and owns its loading and failure states: shimmer, then the photo,
 * then the backup photo if the first fails, then a whisk. The photo is never hidden while it
 * loads, so it still shows without JavaScript.
 */
export function CoverImage({ cover, alt = "", sizes, priority, className, imageClassName }: CoverImageProps) {
  const sources = [cover.src, cover.fallbackSrc].filter((src): src is string => Boolean(src));
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const src = sources.at(attempt);

  return (
    <div className={cn("relative overflow-hidden bg-fold", className)}>
      {src ? (
        <>
          {!loaded && <Skeleton className="absolute inset-0 rounded-none" />}
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            onLoad={() => setLoaded(true)}
            onError={() => setAttempt((current) => current + 1)}
            className={cn("object-cover", imageClassName)}
          />
        </>
      ) : (
        <div
          className="absolute inset-0 grid place-items-center text-blueberry-soft"
          {...(alt ? { role: "img", "aria-label": alt } : {})}
        >
          <WhiskIcon className="size-10" />
        </div>
      )}
    </div>
  );
}
