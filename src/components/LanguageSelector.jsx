import React from 'react'
import { useLang } from '../contexts/LangProvider'
import Button from './Button'

export default function LanguageSelector(){
  const { lang, setLang, t, showSelector, closeSelector } = useLang()

  if(!showSelector) return null

  return (
    <div className="lang-modal" role="dialog" aria-modal="true">
      <div className="lang-box">
        <h3 style={{marginTop:0}}>{t('chooseLanguage')}</h3>
        <p style={{color:'var(--muted)',margin:'.5rem 0 1rem'}}>{t('chooseLanguageSub')}</p>
        <div style={{display:'flex',gap:12,justifyContent:'center'}}>
          <Button variant={lang==='en' ? 'primary' : 'secondary'} onClick={()=>{ setLang('en'); closeSelector() }}>{t('english')}</Button>
          <Button variant={lang==='ar' ? 'primary' : 'secondary'} onClick={()=>{ setLang('ar'); closeSelector() }}>{t('arabic')}</Button>
        </div>
        <div style={{marginTop:12}}>
          <Button variant="ghost" onClick={closeSelector}>Close</Button>
        </div>
      </div>
    </div>
  )
}
