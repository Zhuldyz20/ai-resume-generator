"use client";

import { useState } from "react";

type Result = {
  resume?: string;
  coverLetter?: string;
};

export default function Home() {
  const [jobUrl, setJobUrl] = useState("");
  const [role, setRole] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [skills, setSkills] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      setResumeFileName("");
      return;
    }

    setResumeFileName(file.name);
    if (file.type === "text/plain") {
      const text = await file.text();
      setResumeText(text);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobUrl,
          role,
          linkedin,
          resumeText,
          skills,
          resumeFileName,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate content.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
        <div className="mb-10 space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            AI Resume & Cover Letter Generator
          </p>
          <h1 className="text-3xl font-semibold sm:text-4xl">
            Tailor your application to a job posting URL and your LinkedIn profile.
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600">
            Enter the target role, paste your experience, attach your resume,
            and generate interview-ready content built to pass AI scanners.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Job posting URL
              </span>
              <input
                type="url"
                value={jobUrl}
                onChange={(event) => setJobUrl(event.target.value)}
                placeholder="https://example.com/job-posting"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Target role or title
              </span>
              <input
                type="text"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                placeholder="Senior Product Manager"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">
              LinkedIn profile URL
            </span>
            <input
              type="url"
              value={linkedin}
              onChange={(event) => setLinkedin(event.target.value)}
              placeholder="https://linkedin.com/in/yourname"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
            />
          </label>

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Current resume text
              </span>
              <textarea
                value={resumeText}
                onChange={(event) => setResumeText(event.target.value)}
                rows={6}
                placeholder="Paste your current resume summary or experience here."
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Skills / highlights
              </span>
              <textarea
                value={skills}
                onChange={(event) => setSkills(event.target.value)}
                rows={6}
                placeholder="Add your top skills, achievements, and strengths."
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">
              Upload resume file (optional)
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
            />
            {resumeFileName ? (
              <p className="mt-2 text-sm text-slate-500">
                Selected file: {resumeFileName}
              </p>
            ) : null}
          </label>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              This demo uses a placeholder API response. Connect a real AI backend
              to generate polished copy.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Generating…" : "Generate resume & cover letter"}
            </button>
          </div>
        </form>

        {error ? (
          <div className="mt-8 rounded-3xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {result ? (
          <div className="mt-10 space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Generated Resume Summary
              </h2>
              <pre className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                {result.resume}
              </pre>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Generated Cover Letter
              </h2>
              <pre className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                {result.coverLetter}
              </pre>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
