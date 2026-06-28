import asyncio
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.search import router as search_router
from routes.workspaces import router as workspaces_router
from routes.graph import router as graph_router
from routes.chat import router as chat_router
from routes.stats import router as stats_router
from routes.seed import router as seed_router
from routes.summary import router as summary_router
from routes.papers import router as papers_router
from routes.detect import router as detect_router
from services import cognee
from services.semantic_scholar import FALLBACK_PAPERS

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger(__name__)

app = FastAPI(title="Research Mesh Engine API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search_router, prefix="/api")
app.include_router(workspaces_router, prefix="/api")
app.include_router(graph_router, prefix="/api")
app.include_router(chat_router, prefix="/api")
app.include_router(stats_router, prefix="/api")
app.include_router(seed_router, prefix="/api")
app.include_router(summary_router, prefix="/api")
app.include_router(papers_router, prefix="/api")
app.include_router(detect_router, prefix="/api")


async def _seed_cognee():
    try:
        try:
            await cognee.create_dataset("research_papers")
            logger.info("Created Cognee dataset 'research_papers'")
        except Exception as e:
            logger.info(f"Dataset may already exist: {e}")

        papers_data = [
            {"title": p.title, "authors": p.authors, "year": p.year, "citationCount": p.citationCount, "abstract": p.abstract}
            for p in FALLBACK_PAPERS
        ]

        count = 0
        for i, p in enumerate(papers_data):
            try:
                text_content = (
                    f"{p['title']}. Authors: {', '.join(p['authors'])}. "
                    f"Year: {p['year']}. Citations: {p['citationCount']}. "
                    f"Abstract: {p['abstract']}"
                )
                await cognee.add_text([text_content])
                count += 1
                if count % 10 == 0:
                    logger.info(f"Seeded {count}/{len(papers_data)} papers to Cognee")
            except Exception as e:
                logger.warning(f"Failed to seed paper {i}: {e}")

        logger.info(f"Cognee seeding complete: {count}/{len(papers_data)} papers")
    except Exception as e:
        logger.warning(f"Startup Cognee seeding error: {e}")


@app.on_event("startup")
async def seed_cognee_on_startup():
    asyncio.create_task(_seed_cognee())


@app.get("/")
async def root():
    return {"message": "Welcome to Research Mesh Engine API"}
