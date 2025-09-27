"use client";
import { useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const subjects = [
  { key: "bangla", label: "Bangla" },
  { key: "english", label: "English" },
  { key: "math", label: "Mathematics" },
  { key: "ict", label: "ICT" },
  { key: "physics", label: "Physics" },
  { key: "chemistry", label: "Chemistry" },
  { key: "biology", label: "Biology" },
  { key: "baobi", label: "BGS" },
  { key: "computer", label: "Computer" },
  { key: "electrical", label: "Electrical" },
  { key: "rac", label: "RAC" },
  { key: "automobile", label: "Automobile" },
  { key: "dhormo", label: "Religion" },
];

export default function StudyPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [chapter, setChapter] = useState("");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<Record<string, any> | null>(null);

  const requestPlan = async (subj: string) => {
    if (!chapter.trim()) return;
    setLoading(true);
    setPlan(null);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "study_plan", prompt: `class: nine, subject: ${subj}, chapter: ${chapter}` }),
      });
      const data = await res.json();
      setPlan(data?.plan || null);
    } catch {
      setPlan(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-theme-gradient transition-colors duration-300">
      {/* Header */}
      <header className="bg-theme-card sticky top-0 z-10 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="btn btn-ghost btn-sm">
            <span className="text-sm">← Back to Home</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            📚 Study Hub
          </h1>
          <ThemeToggle size="md" />
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-4">
        {/* Quick Access Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-center text-gray-700 dark:text-gray-300">
            Quick Access to Classes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/vocational/nine" className="group block">
              <div className="glass-card p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">প্রশ্ন অনুশীলন</h2>
                  <span className="text-2xl">🎨</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">MCQ, Short, Long questions practice</p>
                <div className="mt-3 btn btn-primary btn-sm">
                  → Practice questions
                </div>
              </div>
            </Link>
            
            <Link href="/study/nine" className="group block">
              <div className="glass-card p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">পাঠ্যবই পড়ুন</h2>
                  <span className="text-2xl">📚</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">নবম শ্রেণির সকল বিষয়ের PDF বই</p>
                <div className="mt-3 btn btn-success btn-sm">
                  → Read textbooks with AI help
                </div>
              </div>
            </Link>
            <Link href="/vocational/ten" className="group block">
              <div className="glass-card p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">Class Ten</h2>
                  <span className="text-2xl">🎓</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">All subjects: MCQ, Short, Long practice.</p>
                <div className="mt-3 btn btn-warning btn-sm">
                  → Access all study materials
                </div>
              </div>
            </Link>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">Class Nine Subjects</h2>
        <div className="space-y-3">
          {subjects.map((s) => (
            <div key={s.key} className="glass-card">
              <button
                className="w-full text-left p-4 text-gray-900 dark:text-white hover:bg-white/5 dark:hover:bg-gray-700/20 transition-colors duration-200"
                onClick={() => {
                  setExpanded(expanded === s.key ? null : s.key);
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{s.label}</span>
                  <span className="text-lg">{expanded === s.key ? "−" : "+"}</span>
                </div>
              </button>
              {expanded === s.key && (
                <div className="p-4 border-t border-gray-200/20 dark:border-gray-700/20 space-y-3">
                  <div className="grid sm:grid-cols-3 gap-2">
                    <input
                      className="input-modern"
                      placeholder="Chapter or topic"
                      value={chapter}
                      onChange={(e) => setChapter(e.target.value)}
                    />
                    <button 
                      onClick={() => requestPlan(s.key)}
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? 'Creating...' : 'Create Study Plan'}
                    </button>
                    <Link href={`/vocational/nine/${s.key}/chapter`} className="block">
                      <button className="btn btn-success w-full">
                        Browse Chapters
                      </button>
                    </Link>
                  </div>
                  {loading && (
                    <div className="flex items-center gap-2 text-blue-500 dark:text-blue-400">
                      <div className="w-4 h-4 border-2 border-blue-500 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-sm">Generating personalized study plan...</span>
                    </div>
                  )}
                  {plan && (
                    <div className="glass-card p-4">
                      <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">AI Study Plan</h3>
                      {plan?.overview && <p className="text-gray-700 dark:text-gray-300 mb-3">{plan.overview}</p>}
                      {Array.isArray(plan?.roadmap) && (
                        <div className="space-y-2">
                          {plan.roadmap.map((step: { title: string; details?: string }, idx: number) => (
                            <div key={idx} className="p-3 rounded-lg bg-white/5 dark:bg-gray-700/20 border border-gray-200/20 dark:border-gray-600/20">
                              <div className="font-semibold text-gray-900 dark:text-white">Step {idx + 1}: {step.title}</div>
                              {step.details && <div className="text-gray-600 dark:text-gray-300 text-sm mt-1">{step.details}</div>}
                            </div>
                          ))}
                        </div>
                      )}
                      {Array.isArray(plan?.key_points) && (
                        <div className="mt-3">
                          <div className="font-semibold mb-1 text-gray-900 dark:text-white">Main Points</div>
                          <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
                            {plan.key_points.map((p: string, i: number) => <li key={i}>{p}</li>)}
                          </ul>
                        </div>
                      )}
                      {plan?.game && (
                        <div className="mt-3">
                          <div className="font-semibold mb-2 text-gray-900 dark:text-white">🎮 Learning Game</div>
                          <button 
                            onClick={() => alert('Launching learning game...')}
                            className="btn btn-secondary mb-2"
                          >
                            🎮 Play & Read
                          </button>
                          <div className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{plan.game.description}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
