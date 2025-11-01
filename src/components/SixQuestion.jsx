import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from './PrimaryButton'
import QuestionCard from './QuestionCard'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { FormContext } from '../context/FormContext' // ✅ use shared form context

const FifthQuestion = () => {
  const navigate = useNavigate()
  const { formData, updateFormData } = useContext(FormContext)
  const [bmi, setBmi] = useState(formData.BMI || '')

  const handleNext = () => {
    updateFormData('BMI', Number(bmi))
    navigate('/seven')
  }

  const handleBack = () => navigate('/fifth')

  const handleChange = (e) => {
    const v = e.target.value
    if (v === '') {
      setBmi('')
      return
    }
    const num = Number(v)
    if (!Number.isNaN(num)) setBmi(num < 10 ? 10 : num) // minimal realistic BMI
  }

  const handleKeyDown = (e) => {
    if (e.key === '-') e.preventDefault()
  }

  useEffect(() => {
    if (formData.BMI !== undefined) {
      setBmi(formData.BMI)
    }
  }, [formData])

  return (
    <>
      <QuestionCard>
        <img
          src="/bmi.png"
          alt="BMI"
          className="h-24 sm:h-32 md:h-40 w-auto mb-4 mx-auto"
        />

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mt-4">
          What is your BMI?
        </h2>
        <p className="text-gray-600 text-center text-sm sm:text-base mt-2 max-w-md mx-auto px-2">
          BMI (Body Mass Index) compares your weight and height to estimate
          body fat and general health status.
        </p>

        <input
          type="number"
          min="0"
          value={bmi}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="border rounded-3xl p-3 text-center w-40 sm:w-48 md:w-56 text-sm sm:text-base md:text-lg mt-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your BMI"
        />

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10 mt-8">
          <PrimaryButton
            onClick={handleBack}
            className="w-full sm:w-32"
            variant="secondary"
          >
            Back
          </PrimaryButton>

          <PrimaryButton
            onClick={handleNext}
            className="w-full sm:w-32"
          >
            Next
            <ArrowForwardIcon className="ml-2" fontSize="small" />
          </PrimaryButton>
        </div>
      </QuestionCard>

      <a
        href="https://www.calculator.net/bmi-calculator.html"
        target="_blank"
        rel="noopener noreferrer"
        className="underline text-blue-700 hover:text-blue-900 text-center block mt-[-20%] lg:mt-[-90px] text-sm sm:text-base"
      >
        Calculate your BMI here
      </a>
    </>
  )
}

export default FifthQuestion
