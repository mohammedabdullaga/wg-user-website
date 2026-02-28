import React, { createContext, useContext, useEffect, useState } from 'react'
import translations from '../i18n'

const LangContext = createContext()

export function LangProvider({ children }){
  const [lang, setLang] = useState(() => localStorage.getItem('playme_lang') || '')
  const [showSelector, setShowSelector] = useState(false)

  useEffect(()=>{
    const stored = localStorage.getItem('playme_lang')
    if(!stored && !lang){
      // first visit: open selector
      setShowSelector(true)
      return
    }
    if(!lang) return
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.setAttribute('data-lang', lang)
    localStorage.setItem('playme_lang', lang)
  }, [lang])

  const openSelector = () => setShowSelector(true)
  const closeSelector = () => setShowSelector(false)

  const t = (key) => {
    if(!lang) return translations.en[key] || key
    return (translations[lang] && translations[lang][key]) || translations.en[key] || key
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t, showSelector, openSelector, closeSelector }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang(){
  return useContext(LangContext)
}
