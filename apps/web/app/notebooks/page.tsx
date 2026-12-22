"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Doc, Id } from "../../convex/_generated/dataModel";
import { Suspense, useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { useConvexAvailable } from "@/components/convex-provider";
import { Bar, fieldClass, Page, PageHeader, StateMessage } from "@/components/page";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { htmlToText } from "@/lib/html";
import { createPaperNotebook } from "@/lib/paper-notebook";
import { formatTime } from "@/lib/time";
import { cn } from "@/lib/utils";

const DESCRIPTION = "Notes on papers and ideas, with checks for contradictions and gaps while you write.";

function NotebooksContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const createNotebook = useMutation(api.notebooks.create);
  const deleteNotebook = useMutation(api.notebooks.remove);
  const { workspaceId, status } = useWorkspaceId();
  const notebooks = useQuery(api.notebooks.list, workspaceId ? { workspaceId } : "skip");

  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [toDelete, setToDelete] = useState<Doc<"notebooks"> | null>(null);
  const startedFromParams = useRef(false);

  // Links of the form /notebooks?title=…&abstract=… create a notebook for that paper.
  const titleParam = searchParams.get("title");
  useEffect(() => {
    if (!titleParam || !workspaceId || startedFromParams.current) return;
    startedFromParams.current = true;
    createPaperNotebook(
      {
        id: "",
        title: titleParam,
        abstract: searchParams.get("abstract") ?? "",
        authors: (searchParams.get("authors") ?? "").split(", ").filter(Boolean),
        year: Number(searchParams.get("year")) || undefined,
        citationCount: Number(searchParams.get("citations")) || undefined,
      },
      (title, content) => createNotebook({ title, content, workspaceId })
    )
      .then((id) => router.replace(`/notebooks/${id}`))
      .catch(() => {
        setError("The notebook could not be created.");
        router.replace("/notebooks");
      });
  }, [titleParam, searchParams, workspaceId, createNotebook, router]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !workspaceId) return;
    setCreating(true);
    setError("");
    try {
      const id = await createNotebook({ title: title.trim(), workspaceId });
      router.push(`/notebooks/${id}`);
    } catch {
      setError("The notebook could not be created. Try again.");
      setCreating(false);
    }
  };

  const handleDelete = async (id: Id<"notebooks">) => {
    setToDelete(null);
    setError("");
    try {
      await deleteNotebook({ id });
    } catch {
      setError("The notebook could not be deleted. Try again.");
    }
  };

  const unreachable = status === "slow" || status === "error";

  return (
    <Page>
      <PageHeader
        title="Notebooks"
        description={DESCRIPTION}
        actions={!showNew && notebooks?.length !== 0 && <Button disabled={!workspaceId} onClick={() => setShowNew(true)}>New notebook</Button>}
      />

      {showNew && (
        <form onSubmit={handleCreate} className="mb-8 rounded-md border border-border bg-card p-5">
          <label htmlFor="notebook-title" className="mb-2 block text-sm font-medium">Notebook title</label>
          <div className="flex flex-wrap gap-2">
            <input
              id="notebook-title"
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") { setShowNew(false); setTitle(""); } }}
              className={cn(fieldClass, "h-11 min-w-0 flex-1 basis-full sm:basis-0 md:h-9")}
            />
            <Button type="submit" className="h-11 md:h-9" disabled={!title.trim() || creating}>{creating ? "Creating…" : "Create"}</Button>
            <Button type="button" className="h-11 md:h-9" variant="ghost" onClick={() => { setShowNew(false); setTitle(""); }}>Cancel</Button>
          </div>
        </form>
      )}

      {error && <p role="alert" className="mb-4 text-sm text-accent-terracotta">{error}</p>}

      {unreachable && (
        <StateMessage
          tone="error"
          title="Notebooks could not be reached"
          action={<Button variant="outline" onClick={() => window.location.reload()}>Try again</Button>}
        >
          The notebook service is not answering. Nothing has been lost: this page fills in when it is back.
        </StateMessage>
      )}

      {titleParam && !unreachable && (
        <p role="status" className="mb-6 text-sm text-text-secondary">
          Starting a notebook for “{titleParam}” and writing a summary…
        </p>
      )}

      {notebooks === undefined && !unreachable && <NotebookRowsLoading />}

      {notebooks && notebooks.length > 0 && (
        <ul className="border-t border-border">
          {notebooks.map((nb) => (
            <li key={nb._id} className="group relative flex items-center gap-4 border-b border-border py-4">
              <div className="min-w-0 flex-1">
                <h2 className="font-medium leading-snug">
                  <Link href={`/notebooks/${nb._id}`} className="after:absolute after:inset-0 group-hover:text-accent-warm">
                    {nb.title}
                  </Link>
                </h2>
                <p className="mt-1 line-clamp-1 text-sm text-text-secondary">{excerpt(nb)}</p>
                <p className="mt-1 text-xs text-text-muted">Updated {formatTime(nb.updatedAt)}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="relative size-11 text-text-muted hover:text-accent-terracotta"
                aria-label={`Delete ${nb.title}`}
                onClick={() => setToDelete(nb)}
              >
                <Trash2 strokeWidth={1.5} />
              </Button>
            </li>
          ))}
        </ul>
      )}

      {notebooks && notebooks.length === 0 && !titleParam && (
        <StateMessage
          title="No notebooks yet"
          action={
            <>
              <Button onClick={() => setShowNew(true)}>New notebook</Button>
              <Link href="/search" className={buttonVariants({ variant: "outline" })}>Search papers</Link>
            </>
          }
        >
          Start a blank one, or find a paper and choose “Start notebook” to begin with its abstract and an AI summary.
        </StateMessage>
      )}

      <AlertDialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{toDelete?.title}”?</AlertDialogTitle>
            <AlertDialogDescription>Its notes are removed for everyone and cannot be recovered.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <Button variant="destructive" onClick={() => toDelete && handleDelete(toDelete._id)}>Delete notebook</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Page>
  );
}

function excerpt(nb: Doc<"notebooks">) {
  const text = nb.content ? htmlToText(nb.content) : "";
  const body = text.startsWith(nb.title) ? text.slice(nb.title.length).trim() : text;
  return body.slice(0, 200) || "Empty";
}

function NotebookRowsLoading() {
  return (
    <div role="status" aria-label="Loading notebooks" className="border-t border-border">
      {[1, 2, 3].map((i) => (
        <div key={i} className="border-b border-border py-5">
          <Bar className="h-4 w-1/3" />
          <Bar className="mt-3 h-3.5 w-2/3" />
        </div>
      ))}
    </div>
  );
}

export default function NotebooksPage() {
  const available = useConvexAvailable();

  if (!available) {
    return (
      <Page>
        <PageHeader title="Notebooks" description={DESCRIPTION} />
        <StateMessage title="Notebooks are not set up here" action={<Link href="/search" className={buttonVariants({ variant: "outline" })}>Search papers</Link>}>
          This deployment has no notebook storage. You can still keep notes on any paper; they stay in this browser.
        </StateMessage>
      </Page>
    );
  }

  return (
    <Suspense fallback={<Page><PageHeader title="Notebooks" description={DESCRIPTION} /><NotebookRowsLoading /></Page>}>
      <NotebooksContent />
    </Suspense>
  );
}
