import { FollowBand } from "@/app/ui/social/FollowBand";

export default function InnerPageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <FollowBand />
    </>
  );
}
