import { NextResponse } from 'next/server'

interface AppStats {
  papersInGraph: number
  conceptsMapped: number
  aiReviews: number
}

export async function GET() {
  return NextResponse.json({
    papersInGraph: 6,
    conceptsMapped: 4,
    aiReviews: 0,
  } satisfies AppStats)
}
