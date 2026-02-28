import React from 'react'
import { useLang } from '../contexts/LangProvider'
import LanguageSelector from './LanguageSelector'

export default function Navbar(){
  const { t, lang, openSelector } = useLang()
  return (
    <header className="nav" role="navigation">
      <div className="container nav-inner">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <span className="logo" aria-hidden="true"></span>
          <div className="brand">{t('brand')}</div>
        </div>
        <div style={{marginLeft:'auto', display:'flex', alignItems:'center', gap:12}}>
          <button className="btn secondary" style={{padding:'.45rem .7rem', fontSize:'.88rem'}} onClick={openSelector} aria-label="Change language">{lang ? lang.toUpperCase() : 'LANG'}</button>
        </div>
      </div>
      <LanguageSelector />
    </header>
  )
}
