import math
import logging
from fastapi import APIRouter, Query
from models import GraphNode, GraphEdge, GraphResponse, GraphStats, ClusterInfo
from services import cognee

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/graph", tags=["graph"])

DEFAULT_DATASET_ID = "ef446883-7ed2-5f27-9a25-cb9996875a36"

NODE_COLORS = {"paper": "#C4956A", "concept": "#8A9A7B", "field": "#7B9FA6"}
NODE_SIZES = {"paper": 1.5, "concept": 0.8, "field": 1.0}
EDGE_WEIGHTS = {"introduces": 1.0, "builds_on": 0.9, "belongs_to": 0.7, "cited_by": 0.9, "influenced": 0.6}

SKIP_TYPES = {"textsummary", "documentchunk", "textdocument"}

CLUSTER_MAP = {"paper": 1, "concept": 2, "field": 3}
CLUSTER_LABELS = {1: "Papers", 2: "Concepts", 3: "Fields"}
CLUSTER_COLORS = {1: "#C4956A", 2: "#8A9A7B", 3: "#7B9FA6"}


def assign_positions(nodes: list, center_id: str = None) -> list[dict]:
    positioned = []
    for i, node in enumerate(nodes):
        node_id = node.id if hasattr(node, "id") else node.get("id", "")
        if center_id and node_id == center_id:
            x, y, z = 0.0, 0.0, 0.0
        else:
            angle = i * 2.399
            radius = 1.5 + (i * 0.3)
            x = radius * math.cos(angle)
            z = radius * math.sin(angle) * 0.6
            y = math.sin(i * 0.5) * 0.5
        positioned.append({"x": x, "y": y, "z": z})
    return positioned


def is_skip_node(raw_type: str, label: str = "") -> bool:
    t = raw_type.lower().replace("_", "").replace("-", "")
    return any(s in t for s in SKIP_TYPES)


def get_node_type(raw_type: str) -> str:
    t = raw_type.lower()
    if "document" in t or "summary" in t:
        return "paper"
    if raw_type == "Entity":
        return "concept"
    return "field"


def shorten_id(uuid: str) -> str:
    return uuid[:8] if uuid else ""


def map_node(node: dict) -> GraphNode | None:
    node_id = node.get("id", "")
    if not node_id:
        return None
    label = node.get("label", "") or node.get("properties", {}).get("name", "")
    raw_type = node.get("type", "")
    ntype = get_node_type(raw_type)
    return GraphNode(
        id=shorten_id(node_id), label=label, type=ntype,
        x=0.0, y=0.0, z=0.0,
        size=NODE_SIZES.get(ntype, 1.0), color=NODE_COLORS.get(ntype, "#7A7A8A"),
        emphasis=0.0, clusterId=CLUSTER_MAP.get(ntype, 0), neighborCount=0,
    )


def map_search_node(node_data: dict) -> GraphNode | None:
    attrs = node_data.get("node_attributes", {})
    node_id = node_data.get("node_id", "")
    if not node_id:
        return None
    label = attrs.get("name", "") or attrs.get("description", "")
    raw_type = attrs.get("type", "Entity")
    ntype = get_node_type(raw_type)
    return GraphNode(
        id=shorten_id(node_id), label=label, type=ntype,
        x=0.0, y=0.0, z=0.0,
        size=NODE_SIZES.get(ntype, 1.0), color=NODE_COLORS.get(ntype, "#7A7A8A"),
        emphasis=0.0, clusterId=CLUSTER_MAP.get(ntype, 0), neighborCount=0,
    )


def map_edge(edge: dict) -> GraphEdge | None:
    label = edge.get("label", "")
    return GraphEdge(
        source=shorten_id(edge.get("source", "")),
        target=shorten_id(edge.get("target", "")),
        label=label,
        weight=EDGE_WEIGHTS.get(label, 0.5),
    )


@router.get("/nodes", response_model=GraphResponse)
async def get_graph(
    q: str = Query(None, description="Search query to filter graph"),
    paper_id: str = Query(None, description="Highlight a specific paper"),
    dataset_id: str = Query(DEFAULT_DATASET_ID, description="Dataset ID"),
):
    try:
        graph_data = await cognee.get_graph(dataset_id)
    except Exception as e:
        logger.error("Failed to fetch graph from Cognee: %s", e)
        return GraphResponse(nodes=[], edges=[])

    raw_nodes = graph_data.get("nodes", [])
    raw_edges = graph_data.get("edges", [])

    node_lookup = {}
    edge_list = []

    for raw in raw_nodes:
        node = map_node(raw)
        if node and not is_skip_node(raw.get("type", ""), node.label):
            node_lookup[node.id] = node

    for raw in raw_edges:
        edge = map_edge(raw)
        if edge and edge.source in node_lookup and edge.target in node_lookup:
            edge_list.append(edge)

    # Compute degree centrality for emphasis
    degree_count: dict[str, int] = {}
    for e in edge_list:
        degree_count[e.source] = degree_count.get(e.source, 0) + 1
        degree_count[e.target] = degree_count.get(e.target, 0) + 1

    max_degree = max(degree_count.values()) if degree_count else 1
    for n in node_lookup.values():
        n.neighborCount = degree_count.get(n.id, 0)
        n.emphasis = n.neighborCount / max_degree if max_degree > 0 else 0
        n.size = n.size * (0.6 + n.emphasis * 0.8)

    if q:
        try:
            search_results = await cognee.search(q)
            if isinstance(search_results, list):
                for ds_result in search_results:
                    objects_result = ds_result.get("objects_result", [])
                    if not isinstance(objects_result, list):
                        continue
                    for obj in objects_result:
                        if not isinstance(obj, dict):
                            continue
                        for key in ("node1", "node2"):
                            nd = obj.get(key)
                            if nd:
                                node = map_search_node(nd)
                                if node and node.id not in node_lookup:
                                    node_lookup[node.id] = node

                        edge_attrs = obj.get("attributes", {})
                        if edge_attrs:
                            n1 = obj.get("node1", {})
                            n2 = obj.get("node2", {})
                            n1_id = shorten_id(n1.get("node_id", ""))
                            n2_id = shorten_id(n2.get("node_id", ""))
                            rel = edge_attrs.get("relationship_name", "")
                            if n1_id and n2_id and rel and n1_id in node_lookup and n2_id in node_lookup:
                                edge_list.append(GraphEdge(
                                    source=n1_id, target=n2_id,
                                    label=rel, weight=0.5,
                                ))
        except Exception as e:
            logger.error("Failed to search Cognee graph: %s", e)

    # Recompute emphasis after search enrichment
    degree_count = {}
    for e in edge_list:
        degree_count[e.source] = degree_count.get(e.source, 0) + 1
        degree_count[e.target] = degree_count.get(e.target, 0) + 1
    max_degree = max(degree_count.values()) if degree_count else 1
    for n in node_lookup.values():
        n.neighborCount = degree_count.get(n.id, 0)
        n.emphasis = n.neighborCount / max_degree if max_degree > 0 else 0

    nodes_list = list(node_lookup.values())
    positions = assign_positions(nodes_list, center_id=paper_id)
    for i, node in enumerate(nodes_list):
        node.x = positions[i]["x"]
        node.y = positions[i]["y"]
        node.z = positions[i]["z"]

    # Build cluster info
    cluster_groups: dict[int, list[str]] = {}
    for n in nodes_list:
        cid = n.clusterId
        if cid not in cluster_groups:
            cluster_groups[cid] = []
        cluster_groups[cid].append(n.id)

    clusters = [
        ClusterInfo(clusterId=cid, label=CLUSTER_LABELS.get(cid, "Unknown"), color=CLUSTER_COLORS.get(cid, "#7A7A8A"), nodeIds=ids)
        for cid, ids in cluster_groups.items()
    ]

    return GraphResponse(nodes=nodes_list, edges=edge_list, clusters=clusters)


@router.get("/stats", response_model=GraphStats)
async def get_graph_stats(dataset_id: str = Query(DEFAULT_DATASET_ID)):
    try:
        graph_data = await cognee.get_graph(dataset_id)
    except Exception as e:
        logger.error("Failed to fetch graph stats: %s", e)
        return GraphStats(totalNodes=0, totalEdges=0, paperCount=0, conceptCount=0, fieldCount=0)

    raw_nodes = graph_data.get("nodes", [])
    raw_edges = graph_data.get("edges", [])

    paper_count = 0
    concept_count = 0
    field_count = 0

    for raw in raw_nodes:
        if is_skip_node(raw.get("type", "")):
            continue
        ntype = get_node_type(raw.get("type", ""))
        if ntype == "paper":
            paper_count += 1
        elif ntype == "concept":
            concept_count += 1
        else:
            field_count += 1

    return GraphStats(
        totalNodes=paper_count + concept_count + field_count,
        totalEdges=len(raw_edges),
        paperCount=paper_count,
        conceptCount=concept_count,
        fieldCount=field_count,
    )
