import { deals, type Deal } from "@/app/lib/site";
import { Button } from "@/app/ui/components/button";
import { CopyButton } from "@/app/ui/components/CopyButton";
import { ExternalLink } from "@/app/ui/components/ExternalLink";

function DealRow({ title, description, href, action, code }: Deal) {
  return (
    <li className="grid gap-x-10 gap-y-3 border-t-[1.5px] border-blueberry/20 py-7 md:grid-cols-[1fr_auto] md:items-center lg:grid-cols-[1fr_1.1fr_21rem]">
      <h3 className="font-display text-2xl leading-tight sm:text-3xl">{title}</h3>
      <p className="max-w-prose md:row-start-2 lg:row-start-auto">
        {description}
        {code && (
          <>
            {" Use code "}
            <strong className="font-bold select-all">{code}</strong> at checkout.
          </>
        )}
      </p>
      <div className="mt-1 flex flex-wrap gap-2.5 md:row-span-2 md:mt-0 md:justify-end lg:row-span-1">
        {code && <CopyButton value={code} noun="code" />}
        <Button asChild>
          <ExternalLink href={href} rel="noopener sponsored">
            {action}
          </ExternalLink>
        </Button>
      </div>
    </li>
  );
}

export function DealsSection() {
  return (
    <section id="deals" aria-labelledby="deals-heading" className="page-gutter bg-petal py-14 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 id="deals-heading" className="font-display text-4xl leading-tight sm:text-5xl">
          my favorite deals
        </h2>
        <ul className="mt-8">
          {deals.map((deal) => (
            <DealRow key={deal.href} {...deal} />
          ))}
        </ul>
      </div>
    </section>
  );
}
