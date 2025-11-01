import React, { useState, useContext } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from './PrimaryButton'
import QuestionCard from './QuestionCard'
import { FormContext } from '../context/FormContext'

const SecondQuestion = () => {
  const [hours, setHours] = useState('')
  const navigate = useNavigate()
  const { updateFormData } = useContext(FormContext)

  const handleChange = (e) => {
    const v = e.target.value
    if (v === '') {
      setHours('')
      return
    }
    const num = Number(v)
    if (Number.isNaN(num)) return
    setHours(num < 0 ? 0 : num)
  }

  const handleKeyDown = (e) => {
    if (e.key === '-') e.preventDefault()
  }

  const nextStep = () => {
    // ✅ Pass key and value separately
    updateFormData('Sleep_Hours', hours === '' ? 0 : Number(hours))
    navigate('/third')
  }

  const backStep = () => navigate('/first')

  return (
    <QuestionCard>
      <img
        src="/sleep.png"
        alt="sleep"
        className="h-32 w-auto max-w-[70%] md:max-w-[30%]"
      />

      <h1 className="text-2xl md:text-3xl mt-5 text-center">
        How many hours do you sleep per day?
      </h1>

      <input
        type="number"
        min="0"
        value={hours}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="border rounded-3xl p-3 text-center w-48 mt-6 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        placeholder="Enter hours"
      />

      <div className="flex justify-center gap-10 mt-6">
        <PrimaryButton onClick={backStep} variant="secondary" className="w-32">
          <span>Back</span>
        </PrimaryButton>

        <PrimaryButton onClick={nextStep} className="w-32">
          <span>Next</span>
          <ArrowForwardIcon className="ml-2" fontSize="small" />
        </PrimaryButton>
      </div>
    </QuestionCard>
  )
}

export default SecondQuestion
