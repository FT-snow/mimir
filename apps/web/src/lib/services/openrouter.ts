const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || ''
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || 'openai/gpt-4o'
const OPENROUTER_BASE_URL = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'

const SUMMARY_SYSTEM_PROMPT = 'You are a research assistant that writes concise, insightful AI summaries of academic papers. Output markdown-formatted summaries covering: key contributions, methodology, results, significance. Keep summaries under 300 words.'

async function chatCompletion(messages: { role: string; content: string }[], maxTokens = 512): Promise<string> {
  const resp = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages,
      max_tokens: maxTokens,
    }),
  })
  if (!resp.ok) {
    const text = await resp.text()
    throw new Error(`OpenRouter error ${resp.status}: ${text.slice(0, 500)}`)
  }
  const data = await resp.json()
  if (!data.choices?.[0]?.message?.content) {
    throw new Error(`OpenRouter returned unexpected response shape: ${JSON.stringify(data).slice(0, 300)}`)
  }
  return data.choices[0].message.content
}

export async function generateSummary(title: string, abstract: string, authors: string): Promise<string> {
  const prompt = `Write a concise AI summary of this paper:\n\nTitle: ${title}\nAuthors: ${authors}\nAbstract: ${abstract}`
  return chatCompletion([
    { role: 'system', content: SUMMARY_SYSTEM_PROMPT },
    { role: 'user', content: prompt },
  ], 512)
}

export async function generateAnswer(message: string, context?: string): Promise<string> {
  let systemPrompt = 'You are a research assistant. Answer questions based on the provided context from research papers.'
  if (context) {
    systemPrompt += `\n\nRelevant context from knowledge graph:\n${context}`
  }
  return chatCompletion([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: message },
  ], 1024)
}

export async function callLLM(systemPrompt: string, userPrompt: string): Promise<string> {
  return chatCompletion([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ], 1024)
}
