import React from 'react'
import Welcome from './welcome'
import FirstQuestion from '../components/FirstQuestion'
import { useState } from 'react'


const Holder = () => {
   
        const [Next , SetNext] = useState(1)
        const NextStep = () => SetNext((prev) => prev + 1)
        const PrevtStep = () => SetNext((prev) => prev - 1)
    
  return (
    <div>
    {Next === 1 && <Welcome/>}
    <button onClick={NextStep}
                className='m-auto flex mt-10 w-fit py-3 px-6 cursor-pointer rounded-2xl bg-green-600 text-white hover:-translate-y-1 transition-all duration-200'>
                Get Started
            </button>
    {Next === 0 && <FirstQuestion/>}
    </div>

)
}

export default Holder
