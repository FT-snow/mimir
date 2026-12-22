"use client"

import Link from "next/link"
import { Page, PageHeader, StateMessage } from "@/components/page"
import { Button, buttonVariants } from "@/components/ui/button"

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Page>
      <PageHeader title="Something went wrong" />
      <StateMessage
        tone="error"
        title="This page stopped working"
        action={
          <>
            <Button variant="outline" onClick={() => reset()}>Try again</Button>
            <Link href="/dashboard" className={buttonVariants({ variant: "ghost" })}>Go to dashboard</Link>
          </>
        }
      >
        Saved notes and notebooks are not affected.
      </StateMessage>
    </Page>
  )
}
