import React from 'react'

const Button = ({btnText,className,icon}) => {
  return (
    <button className={`bg-[#141414] text-white ${className}`}>
      {icon}
      {btnText}
    </button>
  )
}

export default Button