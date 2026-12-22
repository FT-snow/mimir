"use client";
import { createContext, useContext, useReducer, ReactNode, useCallback, useEffect } from "react";
import { apiClient } from "@/lib/api";

type Workspace = {
  id: string;
  name: string;
};

type State = {
  workspaces: Workspace[];
  activeWorkspaceId: string | null;
  isLoading: boolean;
  error: string | null;
};

type Action =
  | { type: "SET_WORKSPACES"; payload: Workspace[] }
  | { type: "SET_ACTIVE_WORKSPACE"; payload: string }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null };

const initialState: State = {
  workspaces: [],
  activeWorkspaceId: null,
  isLoading: true,
  error: null,
};

function workspaceReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_WORKSPACES":
      return { ...state, workspaces: action.payload, isLoading: false, error: null };
    case "SET_ACTIVE_WORKSPACE":
      return { ...state, activeWorkspaceId: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, isLoading: false };
    default:
      return state;
  }
}

const WorkspaceContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
  fetchWorkspaces: () => Promise<void>;
  createWorkspace: (name: string) => Promise<void>;
} | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(workspaceReducer, initialState);

  const fetchWorkspaces = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const data = await apiClient.get("/api/workspaces");
      const workspaces = data.workspaces ?? data ?? [];
      dispatch({ type: "SET_WORKSPACES", payload: workspaces });
      if (workspaces.length > 0 && !state.activeWorkspaceId) {
        dispatch({ type: "SET_ACTIVE_WORKSPACE", payload: workspaces[0].id });
      }
    } catch {
      dispatch({ type: "SET_ERROR", payload: "Failed to fetch workspaces" });
    }
  }, [state.activeWorkspaceId]);

  const createWorkspace = useCallback(async (name: string) => {
    try {
      const data = await apiClient.post("/api/workspaces", { name });
      dispatch({ type: "SET_WORKSPACES", payload: [...state.workspaces, data] });
    } catch {
      dispatch({ type: "SET_ERROR", payload: "Failed to create workspace" });
    }
  }, [state.workspaces]);

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  return (
    <WorkspaceContext.Provider value={{ state, dispatch, fetchWorkspaces, createWorkspace }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
