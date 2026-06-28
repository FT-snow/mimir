"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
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
  Sparkles,
  Layers,
  Home,
} from "lucide-react"

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const navigate = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => navigate("/dashboard")}>
            <Home className="w-4 h-4 mr-2" />
            Dashboard
          </CommandItem>
          <CommandItem onSelect={() => navigate("/search")}>
            <Search className="w-4 h-4 mr-2" />
            Search Papers
          </CommandItem>
          <CommandItem onSelect={() => navigate("/papers")}>
            <BookOpen className="w-4 h-4 mr-2" />
            Papers
          </CommandItem>
          <CommandItem onSelect={() => navigate("/graph")}>
            <Network className="w-4 h-4 mr-2" />
            Knowledge Graph
          </CommandItem>
          <CommandItem onSelect={() => navigate("/ai")}>
            <Sparkles className="w-4 h-4 mr-2" />
            AI Assistant
          </CommandItem>
          <CommandItem onSelect={() => navigate("/notebooks")}>
            <Layers className="w-4 h-4 mr-2" />
            Notebooks
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
