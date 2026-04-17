import React, { useState } from "react";
import Result from "../Result/Result";
import { analyzeResume } from "../../api/analyzeResume";
import { convertPDFToText } from "../Pdf";
import hero1 from "../../assets/hero1.png";

function Home() {
  const [role, setRole] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Software Engineer",
    "Data Analyst",
    "Data Scientist",
    "Machine Learning Engineer",
    "DevOps Engineer",
    "Cloud Engineer",
    "Cybersecurity Analyst",
    "Mobile App Developer",
    "UI/UX Designer",
    "Database Administrator",
    "System Administrator",
    "AI Engineer",
    "Game Developer",
    "Embedded Systems Engineer",
    "QA Engineer",
    "Product Manager",
    "Technical Support Engineer",
  ];

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError("");
    setResult(null);
    setResumeText("");

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }

    setFileName(file.name);
    setLoading(true);

    try {
      const text = await convertPDFToText(file);

      if (!text) {
        setError("Could not extract text (maybe scanned PDF)");
      }

      setResumeText(text);
    } catch (error) {
      console.error(error);
      setError("Error reading PDF");
    }

    setLoading(false);
  };

  const handleAnalyze = async () => {
    if (!resumeText) return;

    setLoading(true);
    setError("");

    try {
      const data = await analyzeResume({ role, resumeText });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze resume");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center pt-20 px-4">
      <h1 className="text-4xl md:text-6xl font-bold text-center bg-linear-to-b from-purple-200 to-purple-500 bg-clip-text text-transparent">
        Upgrade Your Resume with AI
      </h1>

      <p className="max-w-2xl my-8 text-center text-gray-400">
        Build smarter resumes with AI. Analyze and optimize your resume.
      </p>

      <img src={hero1} alt="hero" />

      <div
        id="input"
        className="my-10 w-full max-w-5xl p-8 rounded-2xl bg-white/10 border border-white/10"
      >
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full mb-4 p-3 rounded border border-purple-600 bg-gray-900"
        >
          <option value="">Select Role (optional)</option>
          {roles.map((role, index) => (
            <option key={index}>{role}</option>
          ))}
        </select>

        <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-purple-500 rounded-xl cursor-pointer bg-gray-900 hover:bg-gray-800 hover:scale-[1.02] transition-all duration-300">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <p className="mb-2 text-sm text-gray-300">
              <span className="font-semibold text-purple-400">
                Click to upload
              </span>{" "}
                or drag & drop
            </p>

            <p className="text-xs text-gray-500">PDF only</p>
          </div>

          <input
            type="file"
            accept="application/pdf"
            onChange={handleFile}
            className="hidden"
          />
        </label>

        {error && <p className="text-red-400 mt-2">{error}</p>}

        {resumeText && !error && (
          <p className="text-green-400 mt-2">PDF Loaded ✅</p>
        )}

        <button
          onClick={handleAnalyze}
          disabled={!resumeText || loading || error}
          className="mt-4 px-6 py-2 bg-purple-600 rounded disabled:opacity-50"
        >
          {loading ? "Processing..." : "Analyze Resume"}
        </button>
      </div>

      {result && <Result data={result} />}
    </div>
  );
}

export default Home;
