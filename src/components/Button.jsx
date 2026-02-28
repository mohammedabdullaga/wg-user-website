import React from 'react'
export default function Button({children, variant='primary', className='', ...props}){
  const vClass = variant === 'primary' ? 'btn' : variant === 'secondary' ? 'btn secondary' : 'btn ghost'
  return <button className={`${vClass} ${className}`} {...props}>{children}</button>
}
