import { FollowLinks } from "./FollowLinks";

/** Closes the inner pages with the same invitation the home page opens with. */
export function FollowBand() {
  return (
    <section aria-labelledby="follow-heading" className="page-gutter bg-petal py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-2 md:gap-12">
        <h2 id="follow-heading" className="font-display text-4xl leading-tight sm:text-5xl">
          follow along for more
        </h2>
        <FollowLinks />
      </div>
    </section>
  );
}
