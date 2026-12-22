const COGNEE_API_URL = (process.env.COGNEE_API_URL || '').replace(/\/+$/, '')
const COGNEE_API_KEY = process.env.COGNEE_API_KEY || ''

async function request(url: string, options: RequestInit = {}): Promise<any> {
  const resp = await fetch(url, {
    ...options,
    headers: {
      'X-Api-Key': COGNEE_API_KEY,
      ...(options.headers || {}),
    },
  })
  if (resp.status === 307) {
    const location = resp.headers.get('location')
    if (location) {
      return request(location, options)
    }
  }
  if (!resp.ok) {
    throw new Error(`Cognee API error: ${resp.status} ${resp.statusText}`)
  }
  return resp.json()
}

export async function createDataset(name: string): Promise<any> {
  return request(`${COGNEE_API_URL}/api/v1/datasets/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
}

export async function addText(texts: string[], datasetName = 'research_papers'): Promise<any> {
  return request(`${COGNEE_API_URL}/api/v1/add_text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ textData: texts, datasetName }),
  })
}

export async function search(query: string, datasetName = 'research_papers', topK = 5, searchType = 'CHUNKS'): Promise<any> {
  return request(`${COGNEE_API_URL}/api/v1/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, searchType, datasetName, topK, verbose: true }),
  })
}

export async function getGraph(datasetId: string): Promise<any> {
  return request(`${COGNEE_API_URL}/api/v1/datasets/${datasetId}/graph`, { signal: AbortSignal.timeout(15000) })
}
