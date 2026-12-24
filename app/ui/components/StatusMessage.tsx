import type { ReactNode } from "react";
import { cn } from "@/app/lib/utils";
import { WhiskIcon } from "@/app/ui/icons";

type StatusMessageProps = {
  title: string;
  children: ReactNode;
  /** One or two buttons that move the visitor forward. */
  actions: ReactNode;
  tone?: "neutral" | "error";
  /** "h1" when the message is the whole page. */
  headingLevel?: "h1" | "h2";
};

/** Empty, error and not-found states share this so they always explain and offer a next step. */
export function StatusMessage({
  title,
  children,
  actions,
  tone = "neutral",
  headingLevel: Heading = "h2",
}: StatusMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : undefined}
      className="flex flex-col items-start gap-4 rounded-2xl bg-sheet p-6 sm:p-10"
    >
      <WhiskIcon className={cn("-ml-2.5 size-11", tone === "error" ? "text-strawberry" : "text-matcha")} />
      <Heading className="font-display text-3xl leading-tight sm:text-4xl">{title}</Heading>
      <p className="max-w-prose text-blueberry-soft">{children}</p>
      <div className="mt-2 flex flex-wrap gap-3">{actions}</div>
    </div>
  );
}
