import React from 'react'

const PrimaryButton = ({ children, onClick, className = '', type = 'button', variant = 'primary' }) => {
  const base = 'flex flex-col-revese items-center gap-2 py-3 px-6 cursor-pointer rounded-2xl hover:-translate-y-1 transition-all duration-200'
  const variants = {
    primary: 'bg-green-600 text-white hover:bg-green-700',
    secondary: 'bg-gray-300 text-gray-700 hover:bg-gray-400'
  }
  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${base} ${variants[variant]} ${className}`.trim()}
    >
      {children}
    </button>
  )
}

export default PrimaryButton
