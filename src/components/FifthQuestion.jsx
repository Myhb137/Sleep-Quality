import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from './PrimaryButton'
import QuestionCard from './QuestionCard'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { FormContext } from '../context/FormContext'

const FifthQuestion = () => {
  const navigate = useNavigate()
  const { formData, updateFormData } = useContext(FormContext)
  const [age, setAge] = useState(formData.Age || '')

  useEffect(() => {
    if (formData.Age !== undefined) setAge(formData.Age)
  }, [formData])

  const handleChange = (e) => {
    const value = e.target.value
    if (value === '') {
      setAge('')
      return
    }
    const num = Number(value)
    if (!Number.isNaN(num)) setAge(num < 0 ? 0 : num)
  }

  const handleNext = () => {
    updateFormData('Age', Number(age))
    navigate('/six') // go to sixth question
  }

  const handleBack = () => navigate('/fourth')

  const handleKeyDown = (e) => {
    if (e.key === '-') e.preventDefault()
  }

  return (
    <QuestionCard>
      <img
        src="/age.png"
        alt="age"
        className="w-40 h-auto sm:w-52 md:w-60 lg:w-72 mx-auto"
      />

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mt-5 mb-3">
        How old are you?
      </h2>

      <input
        type="number"
        min="0"
        value={age}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="border rounded-3xl p-3 text-center w-40 sm:w-48 md:w-56 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter your age"
      />

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10 mt-6">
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

export default FifthQuestion
