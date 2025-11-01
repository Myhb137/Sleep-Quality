import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen"; // your full-page loader
import Welcome from "./components/welcome";
import FirstQuestion from "./components/FirstQuestion";
import SecondQuestion from "./components/SecondQuestion";
import ThirdQuestion from "./components/ThirdQuestion";
import FourthQuestion from "./components/FourthQuestion";
import FifthQuestion from "./components/FifthQuestion";
import SixQuestion from "./components/SixQuestion";
import SevenQuestion from "./components/SevenQuestion";
import EightQuestion from "./components/EightQuestion";
import ResultPage from "./components/ResultPage";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading (e.g., fetching initial data, or just a splash)
    const timer = setTimeout(() => setLoading(false), 2000); // 2 seconds
    return () => clearTimeout(timer);
  }, []);

  // Show loading screen first
  if (loading) return <LoadingScreen />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/first" element={<FirstQuestion />} />
        <Route path="/second" element={<SecondQuestion />} />
        <Route path="/third" element={<ThirdQuestion />} />
        <Route path="/fourth" element={<FourthQuestion />} />
        <Route path="/fifth" element={<FifthQuestion />} />
        <Route path="/six" element={<SixQuestion />} />
        <Route path="/seven" element={<SevenQuestion />} />
        <Route path="/eight" element={<EightQuestion />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
