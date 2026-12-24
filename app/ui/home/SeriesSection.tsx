import type { CSSProperties } from "react";
import { series } from "@/app/lib/site";
import { youtubeCover } from "@/app/lib/recipes/youtube-feed";
import { CoverImage } from "@/app/ui/components/CoverImage";
import { ExternalLink } from "@/app/ui/components/ExternalLink";

const COVER_GAP = 6;

export function SeriesSection() {
  return (
    <section aria-labelledby="series-heading" className="page-gutter bg-sheet py-14 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 id="series-heading" className="font-display text-4xl leading-tight sm:text-5xl">
          start with a series
        </h2>

        <ul className="mt-8 flex flex-col gap-12 md:flex-row md:gap-8 lg:gap-12">
          {series.map(({ title, description, playlistId, videoIds }) => (
            <li
              key={playlistId}
              // Each series is as wide as its episode count plus its gaps, so all covers match in size.
              style={
                { "--episodes": videoIds.length, "--gaps": `${(videoIds.length - 1) * COVER_GAP}px` } as CSSProperties
              }
              className="group relative min-w-0 rounded-xl md:flex-[var(--episodes)_1_var(--gaps)] has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-8 has-[:focus-visible]:outline-blueberry"
            >
              <div
                className="grid grid-cols-[repeat(var(--episodes),minmax(0,1fr))] overflow-hidden rounded-xl"
                style={{ gap: COVER_GAP }}
              >
                {videoIds.map((id) => (
                  <CoverImage
                    key={id}
                    cover={youtubeCover(id)}
                    sizes="(min-width: 768px) 17vw, 45vw"
                    className="aspect-[9/13]"
                    imageClassName="transition-transform duration-500 ease-settle group-hover:scale-[1.04]"
                  />
                ))}
              </div>
              <h3 className="mt-4 font-display text-2xl sm:text-3xl">{title}</h3>
              <p className="mt-1 max-w-[40ch] text-blueberry-soft">{description}</p>
              <ExternalLink
                href={`https://www.youtube.com/watch?v=${videoIds[0]}&list=${playlistId}`}
                className="mt-3 inline-block font-semibold underline decoration-matcha decoration-2 underline-offset-4 outline-none transition-colors duration-200 group-hover:text-matcha after:absolute after:inset-0"
              >
                Watch the {title} series
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
