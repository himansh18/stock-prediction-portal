import React from 'react'

const Button = (props) => {
  return (
    <>
     <a className={`btn ${props.class || 'btn-outline-info'} px-4`}>
       {props.text}
     </a>
    </>
  )
}

export default Button