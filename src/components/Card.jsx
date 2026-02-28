import React from 'react'
export default function Card({children, className='', header}){
  return (
    <div className={`card ${className}`}>
      {header ? <div style={{padding:'1rem 1.25rem', borderBottom:'1px solid rgba(255,255,255,0.02)', display:'flex',alignItems:'center',justifyContent:'space-between'}}><strong style={{color:'#e6eef8'}}>{header}</strong></div> : null}
      <div className="p-4">{children}</div>
    </div>
  )
}
