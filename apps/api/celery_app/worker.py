from celery import Celery
from dotenv import load_dotenv
import os

load_dotenv()

app = Celery(
    "research_mesh",
    broker=os.getenv("REDIS_URL", "redis://localhost:6379"),
    backend=os.getenv("REDIS_URL", "redis://localhost:6379"),
)

app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
)


@app.task(bind=True, max_retries=3)
def ingest_paper(self, file_path: str, paper_id: str):
    import asyncio
    from pipeline import stage_1, stage_2, stage_3, stage_4, stage_5, stage_6, stage_7

    async def _run():
        file_path = await stage_1.validate_pdf(file_path)
        self.update_state(state="EXTRACTING")
        text = await stage_2.extract_text(file_path)
        self.update_state(state="CHUNKING")
        chunks = await stage_3.chunk_text(text)
        self.update_state(state="EMBEDDING")
        embeddings = await stage_4.generate_embeddings(chunks)
        self.update_state(state="STORING")
        await stage_5.store_in_graph(chunks, embeddings, paper_id)
        self.update_state(state="INDEXING")
        await stage_6.index_in_cognee(paper_id, chunks)
        self.update_state(state="COMPLETED")
        await stage_7.update_status(paper_id, "completed")
        return paper_id

    try:
        return asyncio.run(_run())
    except Exception as exc:
        import asyncio
        asyncio.run(stage_7.update_status(paper_id, "failed"))
        raise self.retry(exc=exc)
