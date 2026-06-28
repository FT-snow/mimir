import { NextRequest, NextResponse } from 'next/server'

interface Workspace {
  id: string
  name: string
  createdAt: string
}

const workspaces: Workspace[] = []

export async function GET() {
  return NextResponse.json(workspaces)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.name || typeof body.name !== 'string') {
      return NextResponse.json({ error: 'Missing name in request body' }, { status: 400 })
    }

    const workspace: Workspace = {
      id: crypto.randomUUID(),
      name: body.name,
      createdAt: new Date().toISOString(),
    }

    workspaces.push(workspace)
    return NextResponse.json(workspace, { status: 201 })
  } catch (error) {
    console.error('Create workspace error:', error)
    return NextResponse.json({ error: 'Failed to create workspace' }, { status: 500 })
  }
}
