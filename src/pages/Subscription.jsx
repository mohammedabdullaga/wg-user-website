import React, {useEffect, useState} from 'react'
import { request, API_BASE } from '../api/client'
import { useParams } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import Loader from '../components/Loader'
import { useLang } from '../contexts/LangProvider'

function maskEmail(e){
  if(!e) return ''
  const [user,domain]=e.split('@')
  return user[0] + '***@' + (domain||'')
}

export default function Subscription(){
  const { t } = useLang()
  const { token } = useParams()
  const [data,setData]=useState(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [showConfig,setShowConfig]=useState(false)
  const [configText,setConfigText]=useState('')

  useEffect(()=>{
    (async ()=>{
      try{
        const res = await request(`/api/subscription/${token}`)
        setData(res)
        if(res.configText) setConfigText(res.configText)
      }catch(err){
        if(err.status===404) setError(t('invalidOrExpired'))
        else setError(err.message)
      }finally{ setLoading(false) }
    })()
  },[token])

  const fetchQr = async ()=>{
    try{
      const url = API_BASE + `/api/subscription/${token}/qr`
      // image endpoint - let's fetch blob
      const r = await fetch(url, { credentials: 'omit' })
      if(!r.ok) throw new Error('Failed to load QR')
      const blob = await r.blob()
      return URL.createObjectURL(blob)
    }catch(e){ return null }
  }

  const downloadConfig = async ()=>{
    try{
      const url = API_BASE + `/api/subscription/${token}/config`
      const r = await fetch(url, { credentials: 'omit' })
      if(!r.ok) throw new Error('Failed to download')
      const text = await r.text()
      const blob = new Blob([text], { type: 'text/plain' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = 'playme-wg.conf'
      document.body.appendChild(a)
      a.click()
      a.remove()
    }catch(e){ alert(e.message) }
  }

  if(loading) return <div className="center"><Loader/></div>
  if(error) return <div className="center"><Card header={t('subscription')}><h3>{error}</h3></Card></div>
  if(!data) return null

  const status = (data.status||'').toLowerCase()
  const badgeColor = status==='active' ? 'green' : status==='expired' ? 'red' : 'gray'

  return (
    <div className="center">
      <Card header={t('subscription')} className="subscription-card">
        <div style={{display:'grid',gap:8}}>
          <div><strong>{t('email')}:</strong> {maskEmail(data.email)}</div>
          <div><strong>{t('expires') || 'Expires'}:</strong> {new Date(data.expiresAt||data.expires_at).toLocaleString()}</div>
          <div><strong>{t('status')}:</strong> <Badge color={badgeColor}>{status}</Badge></div>
        </div>

        <div className="qr-section" style={{marginTop:12}}>
          {data.qrBase64 ? (
            <img src={`data:image/png;base64,${data.qrBase64}`} alt="QR" className="qr" />
          ) : (
            <QRLoader token={token} />
          )}
        </div>

        <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:12}}>
          <Button onClick={downloadConfig}>{t('downloadConfig')}</Button>
          <Button variant="secondary" onClick={async ()=>{ if(!configText){ const r = await request(`/api/subscription/${token}/config`); setConfigText(r)} setShowConfig(s => !s) }}>{showConfig? t('hideConfig') : t('showConfig')}</Button>
          <Button variant="secondary" onClick={()=>{ navigator.clipboard.writeText(configText || '') }}>{t('copyConfig')}</Button>
          <Button variant="ghost" onClick={async ()=>{ const r = await request(`/api/subscription/${token}`); setData(r); if(r.configText) setConfigText(r.configText) }}>{t('refresh')}</Button>
        </div>

        {showConfig && <pre className="config-view" style={{whiteSpace:'pre-wrap',marginTop:12,padding:12,background:'rgba(255,255,255,0.02)',borderRadius:8}}>{configText||'No config available'}</pre>}
      </Card>
    </div>
  )
}

function QRLoader({token}){
  const [src,setSrc]=useState(null)
  useEffect(()=>{ let mounted=true; (async ()=>{ const s = await (async ()=>{
    try{ const u = await fetch(`/api/subscription/${token}/qr`, { credentials: 'omit' }); if(!u.ok) return null; const b = await u.blob(); return URL.createObjectURL(b) }catch(e){ return null } })(); if(mounted) setSrc(s) })(); return ()=>{ mounted=false }} , [token])
  if(!src) return <div>Loading QR…</div>
  return <img src={src} alt="QR" className="qr" />
}
