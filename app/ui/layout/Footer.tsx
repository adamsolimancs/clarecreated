import { contactEmail, siteName, socials } from "@/app/lib/site";
import { CopyButton } from "@/app/ui/components/CopyButton";
import { ExternalLink } from "@/app/ui/components/ExternalLink";
import { socialIcons } from "@/app/ui/icons";

export function Footer() {
  return (
    <footer
      id="contact"
      className="page-gutter mt-auto bg-matcha-deep py-12 text-linen [--focus-ring:var(--color-petal)] sm:py-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">business inquiries</h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex min-h-11 items-center rounded-md text-lg underline decoration-linen/50 underline-offset-4 transition-colors duration-200 hover:decoration-linen"
              >
                {contactEmail}
              </a>
              <CopyButton
                value={contactEmail}
                noun="email"
                className="text-linen ring-linen/50 hover:bg-linen/10 hover:ring-linen"
              />
            </div>
          </div>

          <ul className="-mx-2.5 flex">
            {socials.map(({ platform, name, href }) => {
              const Icon = socialIcons[platform];
              return (
                <li key={platform}>
                  <ExternalLink
                    href={href}
                    className="grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-linen/15"
                  >
                    <Icon className="size-6" />
                    <span className="sr-only">{name}</span>
                  </ExternalLink>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="text-sm text-linen/80">
          © {new Date().getFullYear()} {siteName}. made with love for food lovers everywhere.
        </p>
      </div>
    </footer>
  );
}
