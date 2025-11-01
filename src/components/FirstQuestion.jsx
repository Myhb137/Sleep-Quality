import React, { useState, useContext } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from './PrimaryButton'
import QuestionCard from './QuestionCard'
import { FormContext } from '../context/FormContext'

const FirstQuestion = () => {
  const [cups, setCups] = useState('')
  const navigate = useNavigate()
  const { updateFormData } = useContext(FormContext)

  const handleChange = (e) => {
    const v = e.target.value
    if (v === '') {
      setCups('')
      return
    }
    const num = Number(v)
    if (Number.isNaN(num)) return
    setCups(num < 0 ? 0 : num)
  }

  const handleKeyDown = (e) => {
    if (e.key === '-') e.preventDefault()
  }

  const nextStep = () => {
    // ✅ Correctly update context
    updateFormData('Coffee_Intake', cups === '' ? 0 : Number(cups))
    navigate('/second')
  }

  return (
    <QuestionCard>
      <img
        src="/coffee.png"
        alt="coffee"
        className="h-32 w-auto max-w-[70%] md:max-w-[30%]"
      />

      <h1 className="text-2xl md:text-3xl mt-5 text-center">
        How much coffee do you drink per day?
      </h1>

      <input
        type="number"
        min="0"
        value={cups}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="border rounded-3xl p-3 text-center w-48 mt-6 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        placeholder="Number of cups"
      />

      <div className="mt-6">
        <PrimaryButton onClick={nextStep} className="m-auto w-fit">
          <span>Next</span>
          <ArrowForwardIcon className="ml-2" fontSize="small" />
        </PrimaryButton>
      </div>
    </QuestionCard>
  )
}

export default FirstQuestion
