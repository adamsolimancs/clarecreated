"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useEffect, useTransition } from "react";
import { Button } from "@/app/ui/components/button";
import { StatusMessage } from "@/app/ui/components/StatusMessage";

type ErrorPageProps = { error: Error & { digest?: string }; reset: () => void };

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const router = useRouter();
  const [pending, startRetry] = useTransition();

  useEffect(() => {
    console.error(error);
  }, [error]);

  // Refresh first: resetting alone would show the same failed result again.
  const retry = () =>
    startRetry(() => {
      router.refresh();
      startTransition(reset);
    });

  return (
    <div className="page-gutter py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <StatusMessage
          tone="error"
          headingLevel="h1"
          title="this page didn’t load"
          actions={
            <>
              <Button onClick={retry} pending={pending}>
                Try again
              </Button>
              <Button asChild variant="outline">
                <Link href="/">Go to the home page</Link>
              </Button>
            </>
          }
        >
          Something went wrong on our side. Trying again usually fixes it.
        </StatusMessage>
      </div>
    </div>
  );
}
