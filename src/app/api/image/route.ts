import { NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const url = req.nextUrl
    const id = url.searchParams.get('id')
    const src = url.searchParams.get('url')

    let fetchUrl = ''
    if (id) {
      fetchUrl = `https://drive.google.com/uc?export=download&id=${id}`
    } else if (src) {
      fetchUrl = src
    }

    if (!fetchUrl) {
      return new Response(JSON.stringify({ error: 'missing id or url' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
    }

    const res = await fetch(fetchUrl)
    if (!res.ok) return new Response('Failed to fetch image', { status: 502 })

    const contentType = res.headers.get('content-type') || 'application/octet-stream'
    const buffer = await res.arrayBuffer()

    const headers = new Headers()
    headers.set('Content-Type', contentType)
    headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    headers.set('Access-Control-Allow-Origin', '*')

    return new Response(buffer, { headers })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'unknown'
    return new Response(JSON.stringify({ error: message }), { status: 500, headers: { 'Content-Type': 'application/json' } })
  }
}
