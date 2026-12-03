// Un-procrast-inator transfer relay: a tiny Cloudflare Worker that holds one encrypted blob for ten minutes.
// It never sees the pairing code or the key. It cannot read what it stores.
//
//   POST /v1/drop             { id, blob }  -> 201   (409 if the id is already used)
//   GET  /v1/drop/:id                       -> 200 blob, or 404
//   GET  /v1/drop/:id/exists                -> 204 if it is still waiting, 404 if it was collected or expired
//   POST /v1/drop/:id/delete                -> 204
//   GET  /v1/health                         -> 200 ok

const TTL_SECONDS = 600 // 10 minutes
const MAX_BLOB_CHARS = 8 * 1024 * 1024
const ID = /^[0-9a-f]{32}$/

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
}

const reply = (body, status = 200, extra = {}) => new Response(body, { status, headers: { ...CORS, 'Cache-Control': 'no-store', ...extra } })
const json = (obj, status = 200) => reply(JSON.stringify(obj), status, { 'Content-Type': 'application/json' })

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const path = url.pathname.replace(/\/+$/, '')

    if (request.method === 'OPTIONS') return reply(null, 204)
    if (path === '/v1/health') return reply('ok')
    if (!env.TRANSFERS) return json({ error: 'The TRANSFERS storage is not connected to this worker.' }, 500)

    if (path === '/v1/drop' && request.method === 'POST') {
      const declared = Number(request.headers.get('content-length') || 0)
      if (declared > MAX_BLOB_CHARS + 1024) return json({ error: 'Too big' }, 413)
      let body
      try {
        body = await request.json()
      } catch {
        return json({ error: 'Bad request' }, 400)
      }
      if (!body || typeof body.id !== 'string' || !ID.test(body.id) || typeof body.blob !== 'string' || body.blob.length < 16) return json({ error: 'Bad request' }, 400)
      if (body.blob.length > MAX_BLOB_CHARS) return json({ error: 'Too big' }, 413)
      if ((await env.TRANSFERS.get(body.id)) !== null) return json({ error: 'That code is already in use' }, 409)
      await env.TRANSFERS.put(body.id, body.blob, { expirationTtl: TTL_SECONDS })
      return json({ ok: true, expiresIn: TTL_SECONDS }, 201)
    }

    const m = path.match(/^\/v1\/drop\/([0-9a-f]{32})(\/delete|\/exists)?$/)
    if (m) {
      const id = m[1]
      if (m[2] === '/delete' && request.method === 'POST') {
        await env.TRANSFERS.delete(id)
        return reply(null, 204)
      }
      if (m[2] === '/exists' && request.method === 'GET') {
        return (await env.TRANSFERS.get(id)) === null ? json({ error: 'Not found' }, 404) : reply(null, 204)
      }
      if (!m[2] && request.method === 'GET') {
        const blob = await env.TRANSFERS.get(id)
        return blob === null ? json({ error: 'Not found' }, 404) : reply(blob, 200, { 'Content-Type': 'text/plain; charset=utf-8' })
      }
    }
    return json({ error: 'Not found' }, 404)
  },
}
