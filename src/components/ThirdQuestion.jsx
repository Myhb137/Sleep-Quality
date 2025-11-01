import React, { useState, useContext } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from './PrimaryButton'
import QuestionCard from './QuestionCard'
import { FormContext } from '../context/FormContext'

const ThirdQuestion = () => {
  const [stress, setStress] = useState(5)
  const navigate = useNavigate()
  const { updateFormData } = useContext(FormContext)

  const handleNext = () => {
    // ✅ Use key-value format to update context
    updateFormData('Stress_Level', Number(stress))
    navigate('/fourth')
  }

  const handleBack = () => navigate('/second')

  return (
    <QuestionCard>
      <img
        src="/stress.png"
        alt="stress"
        className="h-32 w-auto max-w-[70%] md:max-w-[30%]"
      />

      <h1 className="text-2xl md:text-3xl mt-5 text-center">
        How stressed are you on a scale of 1–10?
      </h1>

      <input
        type="range"
        min="1"
        max="10"
        value={stress}
        onChange={(e) => setStress(Number(e.target.value))} // ✅ ensure number
        className="w-full max-w-xs mt-6 accent-indigo-600 cursor-pointer"
      />
      <p className="text-center text-lg font-semibold mt-2">{stress}</p>

      <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
        <PrimaryButton
          onClick={handleBack}
          className="w-32"
          variant="secondary"
        >
          Back
        </PrimaryButton>

        <PrimaryButton onClick={handleNext} className="w-32">
          <span>Next</span>
          <ArrowForwardIcon className="ml-2" fontSize="small" />
        </PrimaryButton>
      </div>
    </QuestionCard>
  )
}

export default ThirdQuestion
