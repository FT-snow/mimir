import { NextRequest, NextResponse } from 'next/server'
import { searchPapers } from '@/lib/services/semantic-scholar'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q')
    const page = parseInt(searchParams.get('page') || '0', 10)
    const limit = parseInt(searchParams.get('limit') || '50', 10)

    if (!q) {
      return NextResponse.json({ error: 'Missing query parameter: q' }, { status: 400 })
    }

    const results = await searchPapers(q, page, limit)
    return NextResponse.json(results)
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json({ error: 'Search failed' }, { status: 500 })
  }
}
