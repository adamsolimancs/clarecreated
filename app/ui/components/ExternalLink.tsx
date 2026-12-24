import type { ComponentProps } from "react";

type ExternalLinkProps = Omit<ComponentProps<"a">, "href" | "target"> & { href: string };

/**
 * Opens in a new tab and says so to screen readers. The referrer is kept on purpose,
 * so Clare's platforms and partners can see the visit came from this site.
 */
export function ExternalLink({ children, rel = "noopener", ...props }: ExternalLinkProps) {
  return (
    <a target="_blank" rel={rel} {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
