import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useInterview } from "../hooks/useInterview.js";
import { useAuth } from "../../auth/hooks/useAuth.js";
const Home = () => {
  const { loading, reports = [], generateReport, getReports } = useInterview();
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();
  const { handleLogout } = useAuth();
  const recentReportsRef = useRef(null);

  const scrollToRecent = () => {
    recentReportsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    getReports();
  }, []);

  const onSubmit = async (formData) => {
    const resumeFile = formData.resume[0];

    try {
      const data = await generateReport(
        formData.selfDescription,
        resumeFile,
        formData.jobDescription
      );

      if (data?.id) {
        navigate(`/interview/${data.id}`);
      }
    } catch (error) {
      console.error("Error generating interview report:", error);
    }
  };

  if (isSubmitting) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-900 p-6 text-white">
        <div className="flex max-w-sm flex-col items-center rounded-2xl border border-gray-700 bg-gray-800 p-8 text-center shadow-2xl">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-gray-600 border-t-amber-400" />
          <h3 className="text-lg font-semibold text-white">
            Analyzing Your Resume
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            Matching your experience against the job description and generating
            your interview report...
          </p>
        </div>
      </main>
    );
  }

  const visibleReports = showAll ? reports : reports.slice(0, 3);

  return (
    <main className="min-h-screen bg-gray-900 p-6 text-white">
      <div className="mx-auto max-w-3xl py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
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

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={scrollToRecent}
              className="rounded-xl border border-gray-600 bg-gray-800 px-4 py-2.5 text-sm font-semibold text-amber-400 transition hover:border-amber-400 hover:bg-gray-700"
            >
              Recent Reports ({reports.length}) ↓
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-red-500/40 bg-gray-800 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:border-red-400 hover:bg-red-500/10"
            >
              Logout
            </button>
          </div>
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
                    files?.[0]?.type === "application/pdf" ||
                    "Please upload a PDF file",
                })}
              />

              <p className="mt-3 text-xs text-gray-500">PDF format only</p>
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
              className="flex-1 rounded-xl bg-amber-300 px-5 py-3 font-bold text-gray-900 transition hover:bg-amber-200"
            >
              Analyze Resume
            </button>
          </div>
        </form>

        {/* Recent Reports Pane */}
        <section ref={recentReportsRef} className="mt-10 rounded-2xl border border-gray-700 bg-gray-800 p-6 shadow-xl sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Recent Reports</h2>
            <span className="text-sm text-gray-400">
              {reports.length} total
            </span>
          </div>

          {loading ? (
            <p className="py-6 text-center text-sm text-gray-400">
              Loading recent reports...
            </p>
          ) : reports.length === 0 ? (
            <p className="rounded-xl border border-gray-700 bg-gray-900 p-6 text-center text-sm text-gray-400">
              No reports yet. Submit the form above to generate your first one.
            </p>
          ) : (
            <>
              <div className="space-y-3">
                {visibleReports.map((item) => {
                  const score = Math.round(
                    item.match_score ?? item.matchScore ?? 0
                  );
                  const dateStr = item.created_at || item.createdAt;
                  const scoreColor =
                    score >= 80
                      ? "text-green-400"
                      : score >= 60
                        ? "text-amber-400"
                        : "text-red-400";

                  return (
                    <div
                      key={item.id}
                      onClick={() => navigate(`/interview/${item.id}`)}
                      className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-gray-700 bg-gray-900 p-4 transition hover:border-amber-400"
                    >
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-white">
                          {item.title || "Interview Report"}
                        </h3>
                        {dateStr && (
                          <p className="mt-1 text-xs text-gray-400">
                            {new Date(dateStr).toLocaleDateString()}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className={`text-sm font-bold ${scoreColor}`}>
                          {score}%
                        </span>
                        <span className="text-gray-500">→</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {reports.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAll(!showAll)}
                  className="mt-5 w-full rounded-xl border border-gray-600 py-2.5 text-sm font-semibold text-gray-300 transition hover:bg-gray-700 hover:text-white"
                >
                  {showAll
                    ? "Show Less"
                    : `View More (${reports.length - 3} more)`}
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
};

export default Home;