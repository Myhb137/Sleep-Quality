import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import QuestionCard from "./QuestionCard";
import PrimaryButton from "./PrimaryButton";
import { FormContext } from "../context/FormContext"; // ✅ context import

const GenderQuestion = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useContext(FormContext); // ✅ use context
  const [gender, setGender] = useState(formData.Gender || "");

  // Sync local state with context
  useEffect(() => {
    if (formData.Gender) setGender(formData.Gender);
  }, [formData]);

  const handleNext = () => {
    if (!gender) {
      alert("Please select your gender");
      return;
    }
    updateFormData("Gender", gender); // ✅ update context
    navigate("/result"); // move to results page
  };

  const handleBack = () => navigate("/seven"); // back to previous question

  return (
    <QuestionCard>
      <img
        src="/public/gender.png"
        alt="gender"
        className="h-32 w-auto max-sm:h-24"
      />

      <h1 className="text-3xl mt-5 text-center max-sm:text-2xl">
        Select your gender
      </h1>

      <div className="flex flex-col mt-6 space-y-4 items-center">
        <label className="flex items-center space-x-2 text-lg max-sm:text-base">
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={gender === "Male"}
            onChange={(e) => setGender(e.target.value)}
            className="w-5 h-5 accent-blue-600"
          />
          <span>Male</span>
        </label>

        <label className="flex items-center space-x-2 text-lg max-sm:text-base">
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={gender === "Female"}
            onChange={(e) => setGender(e.target.value)}
            className="w-5 h-5 accent-pink-600"
          />
          <span>Female</span>
        </label>
      </div>

      <div className="mt-8 flex justify-center gap-10 max-sm:flex-col max-sm:items-center max-sm:gap-4">
        <PrimaryButton
          onClick={handleBack}
          variant="secondary"
          className="w-32 max-sm:w-40"
        >
          Back
        </PrimaryButton>

        <PrimaryButton
          onClick={handleNext}
          className="w-32 max-sm:w-40 flex items-center justify-center"
        >
          See results
          <ArrowForwardIcon className="ml-2" fontSize="small" />
        </PrimaryButton>
      </div>
    </QuestionCard>
  );
};

export default GenderQuestion;
