import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/app/ui/components/button";
import { StatusMessage } from "@/app/ui/components/StatusMessage";
import { SiteShell } from "@/app/ui/layout/SiteShell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="page-gutter py-10 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <StatusMessage
            headingLevel="h1"
            title="nothing’s cooking here"
            actions={
              <>
                <Button asChild>
                  <Link href="/recipes">See all recipes</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/">Go to the home page</Link>
                </Button>
              </>
            }
          >
            This page doesn’t exist, or it moved. The recipes are still where they should be.
          </StatusMessage>
        </div>
      </div>
    </SiteShell>
  );
}
