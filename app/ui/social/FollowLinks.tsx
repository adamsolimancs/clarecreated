import { ArrowUpRight } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { socials } from "@/app/lib/site";
import { ExternalLink } from "@/app/ui/components/ExternalLink";
import { socialIcons } from "@/app/ui/icons";

/** The reason the site exists. The first platform in `socials` gets the emphasis. */
export function FollowLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-2.5", className)}>
      {socials.map(({ platform, name, handle, href, detail }, index) => {
        const Icon = socialIcons[platform];
        const isPrimary = index === 0;

        return (
          <li key={platform} className={isPrimary ? "col-span-2" : "col-span-2 min-[360px]:col-span-1"}>
            <ExternalLink
              href={href}
              className={cn(
                "group flex h-full items-center gap-3 rounded-2xl p-3.5 transition-[background-color,transform] duration-200 ease-settle active:scale-[0.98] lg:gap-4 lg:p-4",
                isPrimary ? "bg-matcha text-white hover:bg-matcha-deep" : "bg-sheet hover:bg-petal",
              )}
            >
              <Icon className={cn("shrink-0", isPrimary ? "size-8" : "size-6")} />
              <span className="min-w-0 leading-snug">
                <span className={cn("block font-semibold", isPrimary && "text-lg")}>
                  {isPrimary ? `Follow on ${name}` : name}
                </span>
                {isPrimary ? (
                  <span className="block text-sm text-white/90">
                    {handle}, {detail}
                  </span>
                ) : (
                  <span className="block text-sm text-blueberry-soft">
                    {handle} <span className="block">{detail}</span>
                  </span>
                )}
              </span>
              {isPrimary && (
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto size-6 shrink-0 transition-transform duration-200 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              )}
            </ExternalLink>
          </li>
        );
      })}
    </ul>
  );
}
