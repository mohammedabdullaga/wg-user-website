import React, {useState} from 'react'
import { request } from '../api/client'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import { useLang } from '../contexts/LangProvider'

function normalizeCode(code){
  return code.replace(/[^A-Za-z0-9]/g,'').toUpperCase()
}

export default function Redeem(){
  const { t } = useLang()
  const [code,setCode]=useState('')
  const [email,setEmail]=useState('')
  const [phone,setPhone]=useState('')
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const [result,setResult]=useState(null)
  const nav = useNavigate()

  const submit = async e =>{
    e?.preventDefault()
    setError('')
    const plain = normalizeCode(code)
    if(!/^[A-Z2-9]{16}$/.test(plain)){
      return setError(t('invalidVoucher'))
    }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setError(t('invalidEmail'))
    setLoading(true)
    try{
      const body = { code: plain, email, phone }
      const res = await request('/api/voucher/redeem', { method: 'POST', body: JSON.stringify(body) })
      // expected: { userUrl OR token, expiresAt }
      const token = res.token || (res.userUrl && res.userUrl.split('/').pop()) || res.userUrl
      const expiresAt = res.expiresAt || res.expires_at
      setResult({ token, expiresAt })
    }catch(err){
      if(err.status===429) setError('Too many attempts, try later')
      else setError(err.message)
    }finally{ setLoading(false) }
  }

  if(result) return (
    <div className="center">
      <Card header={t('subscriptionLinkTitle')}>
        <p style={{color:'var(--muted)'}}>{t('saveLinkNotice')}</p>
        <div style={{display:'flex',gap:8,alignItems:'center',marginTop:8}}>
          <input className="input" readOnly value={`https://wg.playmetod.store/s/${result.token}`} />
          <Button variant="secondary" onClick={()=>{navigator.clipboard.writeText(`https://wg.playmetod.store/s/${result.token}`)}}>{t('copy')}</Button>
        </div>
        <div style={{marginTop:12}}>
          <Button onClick={()=>nav(`/s/${result.token}`)}>{t('continueButton')}</Button>
        </div>
      </Card>
    </div>
  )

  return (
    <div className="center">
      <Card header={t('redeemTitle')}>
        {error && <div className="error">{error}</div>}
        <form onSubmit={submit} className="space-y-2">
          <label>{t('voucherCode')}</label>
          <Input placeholder="XXXX-XXXX-XXXX-XXXX" value={code} onChange={e=>setCode(e.target.value)} />
          <label>{t('email')}</label>
          <Input placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
          <label>{t('phone')}</label>
          <Input placeholder="+123456789" value={phone} onChange={e=>setPhone(e.target.value)} />
          <div style={{marginTop:12,display:'flex',gap:10}}>
            <Button type="submit" disabled={loading}>{loading? t('loading') : t('redeemButton')}</Button>
            <Button variant="secondary" type="button" onClick={()=>{ setCode(''); setEmail(''); setPhone('') }}>{t('clear')}</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
