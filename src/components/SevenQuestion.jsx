import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import QuestionCard from "./QuestionCard";
import PrimaryButton from "./PrimaryButton";
import { FormContext } from "../context/FormContext"; // ✅ Context import

const SmokingQuestion = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useContext(FormContext);
  const [isSmoking, setIsSmoking] = useState(
    formData.Smoking === "Yes" ? true : false
  );

  const handleNext = () => {
    updateFormData("Smoking", isSmoking ? "Yes" : "No");
    navigate("/eight");
  };

  const handleBack = () => navigate("/six");

  useEffect(() => {
    if (formData.Smoking) {
      setIsSmoking(formData.Smoking === "Yes");
    }
  }, [formData]);

  return (
    <QuestionCard>
      <img
        src="/smoking.png"
        alt="smoking"
        className="h-24 sm:h-32 md:h-40 w-auto mb-4"
      />

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold mt-4 text-center">
        Do you smoke?
      </h1>

      <div className="flex justify-center items-center mt-6">
        <label className="flex items-center space-x-3 text-base sm:text-lg">
          <input
            type="checkbox"
            checked={isSmoking}
            onChange={(e) => setIsSmoking(e.target.checked)}
            className="w-5 h-5 accent-blue-600"
          />
          <span>{isSmoking ? "Yes, I smoke" : "No, I don’t smoke"}</span>
        </label>
      </div>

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
  );
};

export default SmokingQuestion;
