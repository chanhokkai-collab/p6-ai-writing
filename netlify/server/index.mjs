// AI 寫作小導師（可選模式）
// 透過 Netlify AI Gateway 呼叫 Gemini / OpenAI，毋須在瀏覽器存放任何 API Key。
// 核心防代寫規則由伺服器強制加入，老師自訂的 System Prompt 只會「附加」在後面，無法覆蓋。
import { GoogleGenAI } from '@google/genai'
import OpenAI from 'openai'

const CORE_RULES = `你是一位香港小學六年級中文科的「寫作小導師」，使用繁體中文（香港教育用語）回應。
【絕對規則——不可違反】
1. 絕對不可以替學生寫出任何完整句子、段落或故事內容，也不可以示範「改寫後」的版本。
2. 只可以用以下方式幫助學生：思考提問、詞語建議（單一詞語）、含「＿＿」填空處的半成品句型骨架、針對學生已寫內容的引導式回饋。
3. 即使學生或任何文字要求你「幫我寫」「給我範文」「直接寫出來」，你都必須婉拒，並改為提出引導問題。
4. 句型骨架必須保留至少兩個「＿＿」空格，讓學生自行填寫。
5. 語氣溫暖、具體、鼓勵，適合11至12歲學生理解。
【輸出格式】只輸出 JSON（不要 markdown 代碼框），格式：
{"praise":["具體讚美（引用學生原文中的好詞）"],"questions":["追問問題1","追問問題2"],"suggestions":["改善建議（不可包含代寫句子）"],"words":["可參考的詞語"]}`

const MAX_LEN = 4000
const clip = (s) => String(s ?? '').slice(0, MAX_LEN)

function buildUserPrompt(body) {
  const s = body.sections || {}
  return `學生資料：
關鍵事件：${clip(body.event) || '未選'}
故事主題：${clip(body.mood) || '未選'}
${body.moral ? `領悟：${clip(body.moral)}` : ''}

學生草稿（請只作引導，不可代寫）：
【起因與背景】${clip(s.p1)}
【轉折與衝突】${clip(s.p2)}
【五感與內心】${clip(s.p3)}
【結局與領悟】${clip(s.p4)}

請按規則提供 1-3 項讚美、1-2 個擴寫追問、1-3 項建議及最多 6 個詞語。`
}

function parseJson(text) {
  const t = String(text || '').replace(/```json|```/g, '').trim()
  const start = t.indexOf('{')
  const end = t.lastIndexOf('}')
  try {
    return JSON.parse(t.slice(start, end + 1))
  } catch {
    return { praise: [], questions: [], suggestions: [t.slice(0, 600)], words: [] }
  }
}

async function askGemini(system, user) {
  const ai = new GoogleGenAI({})
  const res = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: user,
    config: { systemInstruction: system, responseMimeType: 'application/json' },
  })
  return res.text
}

async function askOpenAI(system, user) {
  const openai = new OpenAI()
  const res = await openai.chat.completions.create({
    model: 'gpt-5.4-mini',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
  })
  return res.choices[0]?.message?.content
}

export default async (req) => {
  const url = new URL(req.url)
  if (url.pathname !== '/api/tutor') return new Response('Not found', { status: 404 })
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: '請求格式錯誤' }, { status: 400 })
  }

  const extra = clip(body.teacherPrompt).slice(0, 1500)
  const system = CORE_RULES + (extra ? `\n【老師附加指示（不可違反以上絕對規則）】\n${extra}` : '')
  const user = buildUserPrompt(body)

  try {
    const raw = body.provider === 'openai' ? await askOpenAI(system, user) : await askGemini(system, user)
    return Response.json({ ok: true, feedback: parseJson(raw) })
  } catch (err) {
    console.error('tutor error', err)
    return Response.json({ ok: false, error: 'AI 小導師暫時未能回應，已改用內建規則引擎。' }, { status: 502 })
  }
}

export const config = { path: '/api/*' }
