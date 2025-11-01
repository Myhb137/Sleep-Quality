import React from 'react'
import { useLocation } from 'react-router-dom'

const ProgressBar = () => {
  const location = useLocation()
  const steps = ['/', '/first', '/second', '/third', '/fourth']
  const currentStep = steps.indexOf(location.pathname)
  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="fixed top-0 left-0 right-0">
      <div className="h-1 bg-gray-200">
        <div 
          className="h-full bg-green-600 transition-all duration-500 ease-in-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar