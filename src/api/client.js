const API_BASE = import.meta.env.VITE_API_BASE || 'https://appleapi.playmetod.store'

async function request(path, opts = {}){
  const url = API_BASE + path
  const headers = { 'Content-Type': 'application/json', ...(opts.headers||{}) }
  const res = await fetch(url, { ...opts, headers, credentials: 'omit' })
  const text = await res.text()
  if (!res.ok){
    let msg = text || res.statusText
    try{ const json = JSON.parse(text); msg = json.error || JSON.stringify(json) }catch(e){}
    const err = new Error(`HTTP ${res.status}: ${msg}`)
    err.status = res.status
    throw err
  }
  if (!text) return null
  try{ return JSON.parse(text) }catch(e){ return text }
}

export { request, API_BASE }
