import React, {useState} from 'react'
export default function Toast({children}){
  const [show,setShow]=useState(true)
  if(!show) return null
  return <div className="toast" onClick={()=>setShow(false)}>{children}</div>
}
