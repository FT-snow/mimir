import Link from "next/link"
import { Page, PageHeader } from "@/components/page"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <Page>
      <PageHeader title="Page not found" description="There is nothing at this address." />
      <div className="flex gap-2">
        <Link href="/search" className={buttonVariants()}>Search papers</Link>
        <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>Go to dashboard</Link>
      </div>
    </Page>
  )
}
