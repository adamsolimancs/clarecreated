import Link from "next/link";
import { instagramPicks } from "@/app/lib/site";
import { ExternalLink } from "@/app/ui/components/ExternalLink";
import { FollowLinks } from "@/app/ui/social/FollowLinks";

const textLink =
  "rounded-sm font-semibold underline decoration-matcha decoration-2 underline-offset-4 transition-colors duration-200 hover:text-matcha";

export function Intro() {
  return (
    <div className="page-gutter pt-6 pb-10 md:py-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1fr_1.05fr] md:gap-x-8 lg:grid-cols-[1.15fr_1fr] lg:gap-x-14">
        <div>
          <h1 className="font-display text-[clamp(3rem,8.2vw,7.25rem)] leading-[0.95] tracking-[-0.02em]">
            hi, i’m clare!
          </h1>
          <p className="mt-3 max-w-[34rem] text-[1.0625rem] leading-normal md:mt-6 md:text-lg lg:text-xl">
            i share fun &amp; yummy recipes, baking/cooking hacks, and lifestyle content. 150+ recipes so far, with 50k+
            weekly viewers across TikTok, Instagram, and YouTube.
          </p>
        </div>

        <section id="socials" aria-label="Follow Clare" className="self-end">
          <FollowLinks />
        </section>

        <p className="text-blueberry-soft md:col-span-2">
          <Link href="/recipes" className={`${textLink} text-blueberry`}>
            See all recipes
          </Link>
          {" or watch two favorites on Instagram: "}
          {instagramPicks.map(({ title, href }, index) => (
            <span key={href}>
              {index > 0 && " and "}
              <ExternalLink href={href} className={`${textLink} text-blueberry`}>
                {title}
              </ExternalLink>
            </span>
          ))}
          .
        </p>
      </div>
    </div>
  );
}
