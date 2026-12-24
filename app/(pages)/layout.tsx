import { SiteShell } from "@/app/ui/layout/SiteShell";

export default function PagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
