import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fieldClass } from "@/components/page";
import { Button, buttonVariants } from "@/components/ui/button";
import { PaperMesh } from "@/components/ui/paper-mesh";
import { layoutMesh } from "@/lib/mesh-layout";
import { cn } from "@/lib/utils";
import graphShot from "../../../public/screens/graph.webp";
import notebookShot from "../../../public/screens/notebook.webp";
import paperShot from "../../../public/screens/paper.webp";

const questions = [
  "What problem did the Transformer solve that recurrent networks had?",
  "How do graph neural networks pass information between nodes?",
  "Compare BERT and GPT as ways to pre-train a language model.",
];

const footerLinks = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Search papers", href: "/search" },
  { name: "Knowledge graph", href: "/graph" },
  { name: "Paper library", href: "/papers" },
  { name: "Notebooks", href: "/notebooks" },
  { name: "Assistant", href: "/ai" },
  { name: "Settings", href: "/settings" },
];

const mesh = layoutMesh();
const mostLinked = mesh.papers.reduce((best, p, i) => (p.links.length > mesh.papers[best].links.length ? i : best), 0);

export function EditorialLanding() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
      <section className="grid items-center gap-x-12 gap-y-10 pt-10 md:pt-14 lg:min-h-[calc(100dvh-var(--header))] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-8">
        <div>
          <h1 className="font-serif text-[2.625rem] leading-[1.05] tracking-[-0.02em] md:text-6xl">
            See how research papers connect
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-text-secondary">
            Mimir is a research workspace. Search for papers, follow the links between them in a 3D graph, and keep
            notebooks with an AI assistant.
          </p>
          <form action="/search" role="search" className="mt-8 flex max-w-lg gap-2">
            <input
              type="search"
              name="q"
              required
              aria-label="Search papers"
              placeholder="Topic, title or method"
              className={cn(fieldClass, "h-12 min-w-0 px-4 md:text-base")}
            />
            <Button type="submit" size="lg" className="h-12 text-base">Search</Button>
          </form>
          <Link href="/graph" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-3 h-12 text-base")}>
            Explore the 3D graph
            <ArrowRight aria-hidden />
          </Link>
        </div>
        <PaperMesh papers={mesh.papers} edges={mesh.edges} start={mostLinked} />
      </section>

      <section className="pt-28 md:pt-40">
        <div className="grid gap-x-12 gap-y-4 md:grid-cols-2">
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.01em] md:text-[2.75rem]">Walk from paper to paper</h2>
          <div>
            <p className="max-w-[52ch] text-base leading-relaxed text-text-secondary">
              Turn the graph, choose a paper, and everything it links to lights up. The library that comes with Mimir
              has {mesh.papers.length} papers, from attention to astrophysics, so there is something to explore before you add your own.
            </p>
            <TextLink href="/papers">Browse them as a list</TextLink>
          </div>
        </div>
        <Shot href="/graph" src={graphShot} alt="The 3D graph with one paper selected and its linked papers highlighted" sizes="(min-width: 1152px) 1088px, 100vw" className="mt-10" />
      </section>

      <section className="grid gap-x-12 gap-y-20 pt-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pt-40">
        <div className="md:pt-40">
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.01em]">Read without leaving</h2>
          <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-text-secondary">
            Open any arXiv paper by its ID. Its sections and references sit on one page, with room for your notes beside them.
          </p>
          <TextLink href="/dashboard#open">Open a paper by ID</TextLink>
          <Shot href="/search" src={paperShot} alt="A paper open in Mimir, with its sections and a notes field" sizes="(min-width: 768px) 440px, 100vw" className="mt-8" />
        </div>
        <div>
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.01em]">Turn a paper into a notebook</h2>
          <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-text-secondary">
            A notebook starts with the abstract and an AI summary. As you write, it can check your claims against
            papers in the graph and suggest questions nobody has covered.
          </p>
          <TextLink href="/notebooks">Open notebooks</TextLink>
          <Shot href="/notebooks" src={notebookShot} alt="A notebook with a paper's abstract, and checks for contradictions and research gaps" sizes="(min-width: 768px) 620px, 100vw" className="mt-8" />
        </div>
      </section>

      <section className="grid gap-x-12 gap-y-6 pt-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pt-40">
        <div>
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.01em]">Ask the assistant</h2>
          <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-text-secondary">
            Answers draw on passages from the graph, and list the ones they used.
          </p>
        </div>
        <ul>
          {questions.map((q) => (
            <li key={q}>
              <Link
                href={`/ai?q=${encodeURIComponent(q)}`}
                className="group flex items-center justify-between gap-6 py-4 font-serif text-xl leading-snug text-text-secondary transition-colors hover:text-text-primary md:text-2xl"
              >
                {q}
                <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="grid gap-x-12 gap-y-8 pb-16 pt-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pt-40">
        <div>
          <p className="font-serif text-3xl">Mimir</p>
          <p className="mt-2 text-sm text-text-muted">&copy; 2026 Research Mesh Engine</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-11 items-center text-sm text-text-secondary transition-colors hover:text-text-primary md:min-h-9">{l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-base text-accent-warm underline-offset-4 hover:underline">
      {children}
      <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
    </Link>
  );
}

function Shot({ href, src, alt, sizes, className }: { href: string; src: StaticImageData; alt: string; sizes: string; className?: string }) {
  return (
    <Link href={href} className={cn("group block overflow-hidden bg-card", className)}>
      <Image src={src} alt={alt} sizes={sizes} className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]" />
    </Link>
  );
}
