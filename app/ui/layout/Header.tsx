"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, siteName } from "@/app/lib/site";
import { cn } from "@/app/lib/utils";

/** A mint marker stroke for hover and the current page. It pulses while a slow page is on its way. */
function NavLabel({ children }: { children: string }) {
  const { pending } = useLinkStatus();

  return (
    <span
      className={cn(
        "bg-[linear-gradient(var(--color-mint),var(--color-mint))] bg-[position:0_100%] bg-no-repeat -mx-1 px-1",
        "transition-[background-size] duration-300 ease-settle group-hover:bg-[length:100%_55%] group-aria-[current=page]:bg-[length:100%_55%]",
        // Mint alone is too faint to mark the current page, so it also gets an ink underline.
        "decoration-2 underline-offset-4 group-aria-[current=page]:underline",
        pending ? "animate-pulse bg-[length:100%_55%]" : "bg-[length:0%_55%]",
      )}
    >
      {children}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="page-gutter py-1.5 sm:py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="-ml-1 inline-flex min-h-11 items-center rounded-md px-1 font-display text-2xl transition-colors duration-200 hover:text-blueberry-soft sm:text-[1.75rem]"
        >
          {siteName}
        </Link>

        <nav aria-label="Main">
          <ul className="-mx-2 flex flex-wrap sm:-mx-3">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="group inline-flex min-h-11 items-center rounded-md px-2 font-medium sm:px-3"
                >
                  <NavLabel>{label}</NavLabel>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
