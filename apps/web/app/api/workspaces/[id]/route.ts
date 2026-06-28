import { NextRequest, NextResponse } from 'next/server'

interface Workspace {
  id: string
  name: string
  createdAt: string
}

const workspaces: Workspace[] = []

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const workspace = workspaces.find((w) => w.id === id)

  if (!workspace) {
    return NextResponse.json({ error: 'Workspace not found' }, { status: 404 })
  }

  return NextResponse.json(workspace)
}
