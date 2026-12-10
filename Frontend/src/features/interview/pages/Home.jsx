import React,{useState,useRef} from "react";
import { useForm } from "react-hook-form";
import { useInterview } from "../hooks/useInterview.js";
const Home = () => {
  const {loading,generateReport}=useInterview();
  const [SelfDescription, setSelfDescription] = useState("")
  const [JobDescription, setJobDescription] = useState("")
  const resumeInputRef=useRef();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    console.log(data);
  };

  return (
    <main className="min-h-screen bg-gray-900 p-6 text-white">
      <div className="mx-auto max-w-3xl py-8">
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-400">
            AI-Powered Career Assistant
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            AI Resume Analyzer
          </h1>

          <p className="mt-3 text-gray-400">
            Upload your resume and match your skills with your dream job.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-7 rounded-2xl border border-gray-700 bg-gray-800 p-6 shadow-xl sm:p-8"
        >
          {/* Self Description */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 font-bold text-gray-900">
                1
              </span>
              <h2 className="text-lg font-semibold">About You</h2>
            </div>

            <label
              htmlFor="selfDescription"
              className="mb-2 block text-sm text-gray-300"
            >
              Self Description
            </label>

            <textarea
              id="selfDescription"
              rows={4}
              placeholder="Describe your skills, projects, experience, and career goals..."
              className="w-full resize-y rounded-xl border border-gray-600 bg-gray-900 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              {...register("selfDescription", {
                required: "Self description is required",
              })}
              onChange={(e)=>{setSelfDescription(e.target.value)}}
            />

            {errors.selfDescription && (
              <p className="mt-2 text-sm text-red-400">
                {errors.selfDescription.message}
              </p>
            )}
          </div>

          {/* Resume Upload */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 font-bold text-gray-900">
                2
              </span>
              <h2 className="text-lg font-semibold">Your Resume</h2>
            </div>

            <label
              htmlFor="resume"
              className="mb-2 block text-sm text-gray-300"
            >
              Upload Resume (PDF)
            </label>

            <div className="rounded-xl border-2 border-dashed border-gray-600 bg-gray-900 p-5 transition hover:border-amber-400">
              <input
                id="resume"
                type="file"
                accept=".pdf,application/pdf"
                className="w-full cursor-pointer text-sm text-gray-300 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-amber-300 file:px-4 file:py-2 file:font-semibold file:text-gray-900 hover:file:bg-amber-200"
                {...register("resume", {
                  required: "Resume is required",
                  validate: (files) =>
                    files[0]?.type === "application/pdf" ||
                    "Please upload a PDF file",
                })}
                ref={resumeInputRef}
              />

              <p className="mt-3 text-xs text-gray-500">
                PDF format only
              </p>
            </div>

            {errors.resume && (
              <p className="mt-2 text-sm text-red-400">
                {errors.resume.message}
              </p>
            )}
          </div>

          {/* Job Description */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 font-bold text-gray-900">
                3
              </span>
              <h2 className="text-lg font-semibold">Target Job</h2>
            </div>

            <label
              htmlFor="jobDescription"
              className="mb-2 block text-sm text-gray-300"
            >
              Job Description
            </label>

            <textarea
              id="jobDescription"
              rows={7}
              placeholder="Paste the job description here, including required skills and responsibilities..."
              className="w-full resize-y rounded-xl border border-gray-600 bg-gray-900 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              {...register("jobDescription", {
                required: "Job description is required",
              })}
              onChange={(e)=>{setJobDescription(e.target.value)}}
            />

            {errors.jobDescription && (
              <p className="mt-2 text-sm text-red-400">
                {errors.jobDescription.message}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 border-t border-gray-700 pt-6 sm:flex-row">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-xl border border-gray-600 px-5 py-3 font-medium text-gray-300 transition hover:bg-gray-700 hover:text-white sm:w-1/3"
            >
              Clear Form
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-xl bg-amber-300 px-5 py-3 font-bold text-gray-900 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Generating Report..."
                : "Analyze Resume"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Home;