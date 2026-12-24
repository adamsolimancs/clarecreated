"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, siteName } from "@/app/lib/site";
import { cn } from "@/app/lib/utils";

/** The underline marks hover and the current page, and pulses while a slow page is on its way. */
function NavLabel({ children }: { children: string }) {
  const { pending } = useLinkStatus();

  return (
    <span
      className={cn(
        "bg-[linear-gradient(var(--color-matcha),var(--color-matcha))] bg-[position:0_100%] bg-no-repeat pb-0.5",
        "transition-[background-size] duration-300 ease-settle group-hover:bg-[length:100%_2px] group-aria-[current=page]:bg-[length:100%_2px]",
        pending ? "animate-pulse bg-[length:100%_2px]" : "bg-[length:0%_2px]",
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
          className="-ml-1 inline-flex min-h-11 items-center rounded-md px-1 font-display text-2xl transition-colors duration-200 hover:text-matcha sm:text-[1.75rem]"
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
