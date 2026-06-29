# Research Mesh Engine

AI-powered research operating system. Ingest papers, explore knowledge graphs, detect contradictions, and discover research gaps — all in one workspace.

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| 3D Graph | Three.js + R3F + d3-force-3d |
| Database | Convex (reactive real-time) |
| LLM | OpenRouter (GPT-4o, Claude, Gemini) |
| Graph Engine | Cognee Cloud |
| Auth | Convex Auth |
| Package Manager | Bun |

## Architecture

```
apps/web/
├── app/
│   ├── api/              # Next.js API routes (replaces FastAPI)
│   │   ├── graph/nodes   # Knowledge graph nodes & edges
│   │   ├── graph/stats   # Graph statistics
│   │   ├── search        # Semantic paper search
│   │   ├── chat          # LLM-powered chat
│   │   ├── detect        # Contradiction & gap detection
│   │   ├── summary       # Paper summarization
│   │   ├── papers/       # Paper details & refresh
│   │   ├── workspaces/   # Workspace CRUD
│   │   ├── seed/cognee   # Seed Cognee with papers
│   │   └── stats         # Dashboard stats
│   ├── graph/            # 3D knowledge graph explorer
│   ├── papers/           # Paper browser
│   ├── search/           # Semantic search UI
│   ├── ai/               # AI workspace
│   ├── dashboard/        # Stats dashboard
│   ├── notebooks/        # Research notebooks
│   ├── sentinel/         # Monitoring & alerts
│   └── workspace/        # Individual workspace
├── src/
│   ├── components/
│   │   └── graph/        # R3F graph rendering (batched BufferGeometry + GLSL shaders)
│   ├── lib/
│   │   └── services/     # Backend service clients
│   │       ├── cognee.ts           # Cognee Cloud API
│   │       ├── openrouter.ts       # OpenRouter LLM
│   │       ├── arxiv-content.ts    # arXiv HTML parser
│   │       ├── semantic-scholar.ts # Semantic Scholar search
│   │       └── fallback-papers.ts  # 301 static fallback papers
│   └── stores/           # Zustand stores (chat, workspace)
└── convex/               # Convex backend (schema, queries, mutations)
```

## Services

- **Cognee** — Graph construction from paper corpus. Returns 500+ nodes (papers, concepts, fields) with ~950 edges.
- **OpenRouter** — LLM proxy for chat, summarization, contradiction detection, gap analysis.
- **arXiv** — Full-text HTML retrieval with section/citation parsing for 301+ papers.
- **Semantic Scholar** — Search API for paper discovery.
- **Fallback Papers** — 301 pre-extracted papers with synthetic graph edges (static data, no external service needed).

## Setup

```bash
# Install dependencies
bun install

# Copy env vars
cp apps/web/.env.example apps/web/.env.local

# Fill in your env vars in apps/web/.env.local:
# NEXT_PUBLIC_CONVEX_URL=<your-convex-deployment>
# CONVEX_DEPLOYMENT=<deployment-name>
# OPENROUTER_API_KEY=<your-key>
# COGNEE_API_KEY=<your-key>
# COGNEE_API_URL=<cognee-instance-url>

# Run dev server
bun run dev
```

Opens at `http://localhost:3001`.

## Graph Rendering

The knowledge graph is rendered with Three.js via React Three Fiber:

- **Batched rendering** — All nodes as a single `THREE.Points` with `BufferGeometry`, all edges as a single `THREE.LineSegments`. No per-node/edge React components.
- **Custom GLSL shaders** — Sharp dot rendering (tight gaussian), per-node highlight system (dim/normal/connected/selected), entrance animation.
- **Color by type**: Papers = warm amber `#D4A574`, Concepts = sage `#9DB08C`, Fields = dusty blue `#8CB0C4`.
- **Interaction**: Click to highlight connected subgraph, hover tooltip via drei `<Html>`, OrbitControls with damping.
- **Layout**: Fibonacci sunflower spiral (golden angle distribution). Highest-degree nodes at center, spiraling outward by rank. Three vertical layers by type: fields (top), papers (middle), concepts (bottom).

## Deployment

Deployed on [Vercel](https://vercel.com). The entire backend runs as Next.js API routes — no separate server needed.

### Required Environment Variables

```
NEXT_PUBLIC_CONVEX_URL
CONVEX_DEPLOYMENT
NEXT_PUBLIC_CONVEX_SITE_URL
OPENROUTER_API_KEY
COGNEE_API_KEY
COGNEE_API_URL
```

### Build

```bash
bun next build
```

All 23 routes (16 API + 7 pages) are compiled into a single Vercel deployment.
