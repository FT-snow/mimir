from pydantic import BaseModel
from typing import Optional


class SearchResult(BaseModel):
    id: str
    title: str
    authors: list[str]
    year: int
    citationCount: int
    field: str
    abstract: str
    doi: Optional[str] = None
    relevanceScore: float = 0.0


class SearchResponse(BaseModel):
    results: list[SearchResult]
    total: int


class ChatRequest(BaseModel):
    message: str
    searchType: Optional[str] = "CHUNKS"


class ChatResponse(BaseModel):
    message: str
    sources: Optional[list[str]] = None


class Workspace(BaseModel):
    id: str
    name: str


class WorkspaceCreate(BaseModel):
    name: str


class GraphNode(BaseModel):
    id: str
    label: str
    type: str
    x: float
    y: float
    z: float
    size: float
    color: str
    emphasis: float = 0.0
    clusterId: int = 0
    neighborCount: int = 0


class GraphEdge(BaseModel):
    source: str
    target: str
    label: str
    weight: float


class ClusterInfo(BaseModel):
    clusterId: int
    label: str
    color: str
    nodeIds: list[str]


class GraphStats(BaseModel):
    totalNodes: int
    totalEdges: int
    paperCount: int
    conceptCount: int
    fieldCount: int


class GraphResponse(BaseModel):
    nodes: list[GraphNode]
    edges: list[GraphEdge]
    clusters: list[ClusterInfo] = []


class StatsResponse(BaseModel):
    papersInGraph: int
    conceptsMapped: int
    aiReviews: int


class SummaryRequest(BaseModel):
    title: str
    abstract: str = ""
    authors: str = ""


class SummaryResponse(BaseModel):
    summary: str


class DetectRequest(BaseModel):
    notebookContent: str


class ContradictionResult(BaseModel):
    claim: str
    contradiction: str
    source: str


class DetectContradictionsResponse(BaseModel):
    contradictions: list[ContradictionResult]
    message: Optional[str] = None


class DetectGapsResponse(BaseModel):
    gaps: list[str]
    message: Optional[str] = None


class PaperSection(BaseModel):
    heading: str
    body: str


class PaperCitation(BaseModel):
    text: str


class PaperContentResponse(BaseModel):
    id: str
    title: str
    authors: list[str]
    year: int
    abstract: str
    field: str
    citationCount: int = 0
    doi: Optional[str] = None
    sections: list[PaperSection] = []
    citations: list[PaperCitation] = []
    contentSource: str = "abstract"
    arxivUrl: Optional[str] = None
    pdfUrl: Optional[str] = None
