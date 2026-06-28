from fastapi import APIRouter, HTTPException
from models import Workspace, WorkspaceCreate
from typing import List

router = APIRouter(prefix="/workspaces", tags=["workspaces"])

workspaces_db: List[Workspace] = [
    Workspace(id="1", name="My Research"),
    Workspace(id="2", name="LLM Safety"),
    Workspace(id="3", name="Diffusion Models"),
]


@router.get("", response_model=List[Workspace])
async def list_workspaces():
    return workspaces_db


@router.post("", response_model=Workspace, status_code=201)
async def create_workspace(body: WorkspaceCreate):
    ws = Workspace(id=str(len(workspaces_db) + 1), name=body.name)
    workspaces_db.append(ws)
    return ws


@router.get("/{workspace_id}", response_model=Workspace)
async def get_workspace(workspace_id: str):
    for ws in workspaces_db:
        if ws.id == workspace_id:
            return ws
    raise HTTPException(status_code=404, detail="Workspace not found")
