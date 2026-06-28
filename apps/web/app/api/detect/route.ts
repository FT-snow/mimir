import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    { error: 'Use /api/detect/contradictions or /api/detect/gaps' },
    { status: 404 }
  )
}

export async function POST() {
  return NextResponse.json(
    { error: 'Use /api/detect/contradictions or /api/detect/gaps' },
    { status: 404 }
  )
}
