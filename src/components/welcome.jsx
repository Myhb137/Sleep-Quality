import React from "react";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PrimaryButton from "./PrimaryButton";
import QuestionCard from "./QuestionCard";

function Welcome() {
  const navigate = useNavigate();

  return (
    <QuestionCard>
      <div className="flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 lg:px-16 w-full max-w-2xl mx-auto">
        <img
          src="/public/logo1.png"
          alt="logo"
          className="h-28 sm:h-36 md:h-40 w-auto mb-4 sm:mb-6"
        />

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 leading-snug">
          Welcome to The Sleep Quality Project 💤
        </h1>

        <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg">
          Discover how your daily habits affect your sleep quality.
        </p>

        <div className="mt-8 sm:mt-10">
          <PrimaryButton
            onClick={() => navigate("/first")}
            className="flex items-center justify-center mx-auto px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base"
          >
            <span>Get Started</span>
            <ArrowForwardIcon className="ml-2" fontSize="small" />
          </PrimaryButton>
        </div>
      </div>
    </QuestionCard>
  );
}

export default Welcome;
