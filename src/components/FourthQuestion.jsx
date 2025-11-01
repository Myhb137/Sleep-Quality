import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from './PrimaryButton'
import QuestionCard from './QuestionCard'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { FormContext } from '../context/FormContext'

const FourthQuestion = () => {
  const navigate = useNavigate()
  const { formData, updateFormData } = useContext(FormContext) // use context like FirstQuestion
  const [hours, setHours] = useState(formData.Physical_Activity_Hours || '')

  const handleChange = (e) => {
    const value = e.target.value
    if (value === '') {
      setHours('')
      return
    }
    const num = Number(value)
    if (!Number.isNaN(num)) setHours(num < 0 ? 0 : num)
  }

  const handleKeyDown = (e) => {
    if (e.key === '-') e.preventDefault()
  }

  const handleNext = () => {
    updateFormData('Physical_Activity_Hours', Number(hours)) // update context
    navigate('/fifth') // go to next step
  }

  const handleBack = () => navigate('/third') // go back

  useEffect(() => {
    if (formData.Physical_Activity_Hours !== undefined) {
      setHours(formData.Physical_Activity_Hours) // keep local state in sync
    }
  }, [formData])

  return (
    <QuestionCard>
      <img
        src="/public/ex.png"
        alt="exercise"
        className="h-24 sm:h-32 w-auto mb-4 mx-auto"
      />

      <h2 className="text-2xl sm:text-3xl font-semibold my-4 text-center">
        How long do you usually exercise or stay active in a typical day?
      </h2>

      <input
        type="number"
        min="0"
        value={hours}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="border rounded-3xl p-3 text-center w-40 sm:w-48 text-sm sm:text-base"
        placeholder="Hours per day"
      />

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10 mt-8">
        <PrimaryButton onClick={handleBack} className="w-full sm:w-32" variant="secondary">
          Back
        </PrimaryButton>

        <PrimaryButton onClick={handleNext} className="w-full sm:w-32">
          Next
          <ArrowForwardIcon className="ml-2" fontSize="small" />
        </PrimaryButton>
      </div>
    </QuestionCard>
  )
}

export default FourthQuestion
