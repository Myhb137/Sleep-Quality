import React from 'react'

const QuestionCard = ({ children, className = '' }) => {
  return (
    <div className="flex justify-center items-center min-h-screen px-4 sm:px-6">
      <div
        className={`w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-250 bg-gray-100 p-6 sm:p-10 rounded-2xl shadow-lg flex flex-col items-center justify-center text-center ${className}`}
      >
        {children}
      </div>
    </div>
  )
}

export default QuestionCard
