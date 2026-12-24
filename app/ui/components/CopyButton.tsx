"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { Button } from "./button";

const RESET_AFTER_MS = 2400;

type CopyButtonProps = {
  value: string;
  /** What is being copied, e.g. "code" gives "Copy code" and "Copied code". */
  noun: string;
  className?: string;
};

export function CopyButton({ value, noun, className }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      // Blocked by permissions or an insecure origin. The value is on screen to select by hand.
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), RESET_AFTER_MS);
  };

  const labels = {
    idle: { icon: Copy, text: `Copy ${noun}` },
    copied: { icon: Check, text: `Copied ${noun}` },
    failed: { icon: X, text: "Couldn’t copy" },
  };

  return (
    <>
      <Button variant="outline" className={className} onClick={copy} aria-label={`Copy ${noun} ${value}`}>
        {/* All labels share one grid cell, so the button never changes width. */}
        <span className="grid" aria-hidden="true">
          {Object.entries(labels).map(([key, { icon: Icon, text }]) => (
            <span
              key={key}
              className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-[opacity,translate] duration-200 ease-settle ${
                key === status ? "" : "translate-y-1 opacity-0"
              }`}
            >
              <Icon />
              {text}
            </span>
          ))}
        </span>
      </Button>
      <span role="status" className="sr-only">
        {status === "copied" && `Copied ${value}`}
        {status === "failed" && `Couldn’t copy. Select ${value} and copy it by hand.`}
      </span>
    </>
  );
}
