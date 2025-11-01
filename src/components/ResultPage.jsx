import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import PrimaryButton from "./PrimaryButton";
import { FormContext } from "../context/FormContext";

const ResultPage = () => {
  const { formData } = useContext(FormContext); // ✅ get form data from context
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Ensure all numeric fields are numbers
  const preparePayload = () => ({
    Coffee_Intake: Number(formData.Coffee_Intake) || 0,
    Sleep_Hours: Number(formData.Sleep_Hours) || 0,
    Stress_Level: Number(formData.Stress_Level) || 0,
    Physical_Activity_Hours: Number(formData.Physical_Activity_Hours) || 0,
    Age: Number(formData.Age) || 0,
    BMI: Number(formData.BMI) || 0,
    Smoking: formData.Smoking || "No",
    Gender: formData.Gender || "",
  });

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = preparePayload();
      console.log("Sending payload to API:", payload); // ✅ debug

      const response = await fetch(import.meta.env.VITE_API_KEY, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Prediction failed");
      const data = await response.json();
      setResult(data.label); // adjust according to API response
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please check your input and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-3xl font-semibold text-gray-800 mb-8"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Your Sleep Quality Result
      </motion.h1>

      {!result && !loading && !error && (
        <PrimaryButton onClick={handlePredict}>
          Analyze My Data
        </PrimaryButton>
      )}

      {loading && (
        <motion.div
          className="mt-8 text-lg text-gray-600 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.2 }}
        >
          Analyzing your sleep pattern...
        </motion.div>
      )}

      {error && (
        <motion.p className="text-red-500 mt-6 text-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        >
          {error}
        </motion.p>
      )}

      {result && (
        <motion.div
          className="mt-10 bg-white shadow-md rounded-3xl px-8 py-10 text-center w-full max-w-md"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <motion.h2
            className="text-2xl font-semibold text-gray-700"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Predicted Sleep Quality
          </motion.h2>

          <motion.p
            className="text-5xl font-bold text-indigo-600 mt-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring" }}
          >
            {result}
          </motion.p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ResultPage;
