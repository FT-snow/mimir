"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command"
import {
  Search,
  BookOpen,
  Network,
  MessageSquareText,
  NotebookPen,
  LayoutDashboard,
  Settings,
} from "lucide-react"

const destinations = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Search papers", href: "/search", icon: Search },
  { label: "Paper library", href: "/papers", icon: BookOpen },
  { label: "Knowledge graph", href: "/graph", icon: Network },
  { label: "Notebooks", href: "/notebooks", icon: NotebookPen },
  { label: "Assistant", href: "/ai", icon: MessageSquareText },
  { label: "Settings", href: "/settings", icon: Settings },
]

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const navigate = (href: string) => {
    setOpen(false)
    setQuery("")
    router.push(href)
  }

  const term = query.trim()

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Go to page or search papers"
        className="flex h-11 items-center gap-2 rounded-md px-3 text-sm text-text-muted transition-colors hover:text-text-primary md:h-9 md:border md:border-control md:hover:border-text-muted"
      >
        <Search className="size-4" strokeWidth={1.5} aria-hidden />
        <span className="hidden md:inline">Go to</span>
        <kbd className="hidden font-sans text-xs md:inline">Ctrl K</kbd>
      </button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Go to"
        description="Jump to a page or search for papers"
        className="sm:max-w-lg"
      >
        <Command>
          <CommandInput value={query} onValueChange={setQuery} placeholder="Go to a page or search papers" />
          <CommandList>
            <CommandEmpty>Nothing matches.</CommandEmpty>
            <CommandGroup heading="Pages">
              {destinations.map(({ label, href, icon: Icon }) => (
                <CommandItem key={href} onSelect={() => navigate(href)}>
                  <Icon strokeWidth={1.5} />
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
            {term && (
              <CommandGroup heading="Papers" forceMount>
                <CommandItem
                  forceMount
                  value={`search papers for ${term}`}
                  onSelect={() => navigate(`/search?q=${encodeURIComponent(term)}`)}
                >
                  <Search strokeWidth={1.5} />
                  Search papers for “{term}”
                </CommandItem>
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
