import React, { useState, useEffect } from "react";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate, useParams } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth.js"
const QuestionCard = ({ item, index }) => {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="p-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <div className="flex gap-3">
          <span className="font-mono text-sm font-bold text-amber-400">
            Q{index + 1}
          </span>
          <p className="font-semibold text-white">{item.question}</p>
        </div>
        <span className="text-gray-400">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="mt-4 space-y-3 border-t border-gray-700 pt-4 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase text-gray-400">
              Intention
            </p>
            <p className="mt-1 text-gray-300">{item.intention}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-amber-400">
              Model Answer
            </p>
            <p className="mt-1 text-gray-200">{item.answer}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const RoadMapDay = ({ day }) => (
  <div className="p-4">
    <div className="mb-2 flex items-center gap-3">
      <span className="rounded-lg bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-gray-900">
        Day {day.day}
      </span>
      <h3 className="font-semibold text-white">{day.focus}</h3>
    </div>
    <ul className="list-disc space-y-1 pl-6 text-sm text-gray-300">
      {day.tasks.map((task, i) => (
        <li key={i}>{task}</li>
      ))}
    </ul>
  </div>
);

const Interview = () => {
  const [activeNav, setActiveNav] = useState("technical");
  const { report, getReportById, loading, generateResumePDFReport } = useInterview();
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);
  const { handleLogout } = useAuth();
  const handleDownload = async () => {
    try {
      setDownloading(true);
      await generateResumePDFReport(interviewId);
    } catch (error) {
      console.error("Failed to download resume PDF:", error);
    } finally {
      setDownloading(false);
    }
  };
  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    }
  }, [interviewId]);

  if (loading || !report) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
        <h1 className="text-xl font-bold">Loading your interview plan...</h1>
      </main>
    );
  }

  const technical = report.technical_questions || report.technicalQuestions || [];
  const behavioral = report.behavioral_questions || report.behavioralQuestions || [];
  const roadmap = report.preparation_plan || report.preparationPlan || [];
  const skillGaps = report.skill_gaps || report.skillGaps || [];
  const matchScore = Math.round(report.match_score ?? report.matchScore ?? 0);

  const scoreBorder =
    matchScore >= 80
      ? "border-green-400 text-green-400"
      : matchScore >= 60
        ? "border-amber-400 text-amber-400"
        : "border-red-400 text-red-400";

  return (
    <main className="min-h-screen bg-gray-900 p-6 text-white">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-700 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              AI Resume Analyzer
            </p>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Interview Preparation Report
            </h1>
            <p className="mt-1 text-sm text-gray-400">{report.title}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="rounded-xl border border-gray-600 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              ← New Analysis
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-red-500/40 bg-gray-800 px-4 py-2 text-sm font-semibold text-red-400 transition hover:border-red-400 hover:bg-red-500/10"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tabs & Download */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-700 bg-gray-800 p-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "technical", label: `Technical (${technical.length})` },
              { id: "behavioral", label: `Behavioral (${behavioral.length})` },
              { id: "roadmap", label: `Road Map (${roadmap.length}d)` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveNav(tab.id)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${activeNav === tab.id
                  ? "bg-amber-400 text-gray-900"
                  : "text-gray-300 hover:bg-gray-700"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="rounded-xl bg-amber-300 px-4 py-2 text-sm font-bold text-gray-900 hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {downloading ? "Generating PDF..." : "Download Resume"}
          </button>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Content (2 columns) */}
          <div className="lg:col-span-2">
            {activeNav === "technical" && (
              <div className="divide-y divide-gray-700 rounded-2xl border border-gray-700 bg-gray-800">
                {technical.map((q, i) => (
                  <QuestionCard key={i} item={q} index={i} />
                ))}
              </div>
            )}

            {activeNav === "behavioral" && (
              <div className="divide-y divide-gray-700 rounded-2xl border border-gray-700 bg-gray-800">
                {behavioral.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="font-semibold text-white">
                      No behavioral questions in this report
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Check the Road Map tab for interview prep tips.
                    </p>
                  </div>
                ) : (
                  behavioral.map((q, i) => (
                    <QuestionCard key={i} item={q} index={i} />
                  ))
                )}
              </div>
            )}

            {activeNav === "roadmap" && (
              <div className="divide-y divide-gray-700 rounded-2xl border border-gray-700 bg-gray-800">
                {roadmap.map((day) => (
                  <RoadMapDay key={day.day} day={day} />
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar (1 column) */}
          <aside className="h-fit space-y-6 rounded-2xl border border-gray-700 bg-gray-800 p-6">
            {/* Match Score */}
            <div className="flex flex-col items-center text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Match Score
              </p>
              <div
                className={`flex h-24 w-24 items-center justify-center rounded-full border-4 text-2xl font-bold ${scoreBorder}`}
              >
                {matchScore}%
              </div>
              <p className="mt-3 text-sm text-gray-400">
                {matchScore >= 80
                  ? "Strong match for this role"
                  : matchScore >= 60
                    ? "Moderate match"
                    : "Needs improvement"}
              </p>
            </div>

            <hr className="border-gray-700" />

            {/* Skill Gaps */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Skill Gaps ({skillGaps.length})
              </p>
              <ul className="space-y-3 text-sm">
                {skillGaps.map((gap, i) => (
                  <li
                    key={i}
                    className="flex items-start justify-between gap-2 border-b border-gray-700 pb-2 last:border-0"
                  >
                    <span className="text-gray-200">{gap.skill}</span>
                    <span
                      className={`text-xs font-semibold capitalize ${gap.severity === "high"
                        ? "text-red-400"
                        : gap.severity === "medium"
                          ? "text-amber-400"
                          : "text-gray-400"
                        }`}
                    >
                      {gap.severity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Interview;