"use client";

import Image from "next/image"
import Arr from  "@/../public/left-arrow.png"
import Link from "next/link"
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useEffect } from "react";
import SubjectQuizPage from "@/components/SubjectQuizPage";

// Subject data for exam selection
const EXAM_SUBJECTS = [
  {
    key: "bangla",
    label: "বাংলা",
    englishLabel: "Bangla",
    description: "বাংলা ভাষা ও সাহিত্য",
    icon: "📚",
    color: "from-green-500 to-emerald-600"
  },
  {
    key: "english",
    label: "ইংরেজি",
    englishLabel: "English",
    description: "English Language & Literature",
    icon: "📖",
    color: "from-blue-500 to-cyan-600"
  },
  {
    key: "math",
    label: "গণিত",
    englishLabel: "Mathematics",
    description: "সাধারণ গণিত",
    icon: "🔢",
    color: "from-purple-500 to-violet-600"
  },
  {
    key: "baobi",
    label: "বাংলাদেশ ও বিশ্বপরিচয়",
    englishLabel: "BGS",
    description: "Bangladesh & Global Studies",
    icon: "🌍",
    color: "from-teal-500 to-green-600"
  },
  {
    key: "ict",
    label: "তথ্য ও যোগাযোগ প্রযুক্তি",
    englishLabel: "ICT",
    description: "Information & Communication Technology",
    icon: "💻",
    color: "from-cyan-500 to-blue-600"
  },
  {
    key: "dhormo",
    label: "ধর্ম",
    englishLabel: "Religion",
    description: "ধর্মীয় শিক্ষা",
    icon: "🕌",
    color: "from-indigo-500 to-purple-600"
  }
];

export default function ExamPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [examStarted, setExamStarted] = useState(false);

  // Reset exam state when subject changes
  useEffect(() => {
    if (selectedSubject) {
      setExamStarted(false);
    }
  }, [selectedSubject]);

  // If exam has started, show the quiz component
  if (examStarted && selectedSubject) {
    return (
      <div className="min-h-screen bg-theme-gradient transition-colors duration-300">
        {/* Exam Header */}
        <header className="bg-theme-card border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <button 
                onClick={() => {
                  setExamStarted(false);
                  setSelectedSubject(null);
                }}
                className="btn btn-ghost btn-sm"
              >
                ← Back to Subject Selection
              </button>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    {EXAM_SUBJECTS.find(s => s.key === selectedSubject)?.label} Exam
                  </h1>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Class Nine Practice Test</p>
                </div>
                <ThemeToggle size="md" />
              </div>
            </div>
          </div>
        </header>
        
        {/* Quiz Component */}
        <SubjectQuizPage classNameValue="nine" />
      </div>
    );
  }
  // Main exam selection interface
  return (
    <div className="min-h-screen bg-theme-gradient transition-colors duration-300">
      {/* Header with Navigation */}
      <header className="flex items-center justify-between p-4 sm:p-6">
        <Link href="/" className="btn btn-ghost btn-sm">
          <Image src={Arr} alt="back" width={20} height={20} className="rotate-0"/>
          <span className="text-sm">Back to Home</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="text-2xl">📝</div>
          <ThemeToggle size="md" />
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              {selectedSubject ? 'Start Your Exam' : 'Practice Exams'}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
              {selectedSubject 
                ? `Ready to take the ${EXAM_SUBJECTS.find(s => s.key === selectedSubject)?.englishLabel} exam? Choose your question type below.`
                : 'Select a subject to start your practice exam. Test your knowledge with MCQ, short, and long questions.'
              }
            </p>
          </div>

          {!selectedSubject ? (
            /* Subject Selection */
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
                {EXAM_SUBJECTS.map((subject, index) => (
                  <button
                    key={subject.key}
                    onClick={() => setSelectedSubject(subject.key)}
                    className="group block w-full"
                  >
                    <div className="glass-card p-6 text-center hover:scale-105 transition-all duration-300 h-full">
                      <div 
                        className={`w-16 h-16 bg-gradient-to-r ${subject.color} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300`}
                      >
                        <span>{subject.icon}</span>
                      </div>
                      
                      <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white leading-tight">
                        {subject.label}
                      </h3>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                        {subject.description}
                      </p>
                      
                      <div className="btn btn-primary btn-sm w-full">
                        <span className="text-xs">Take Exam →</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quick Access to Other Sections */}
              <div className="grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto">
                <Link href="/vocational" className="group block">
                  <div className="glass-card p-6 sm:p-8 text-center hover:scale-105 transition-all duration-300">
                    <div className="text-5xl mb-4 animate-float">🔧</div>
                    <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-900 dark:text-white">Vocational Studies</h2>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                      Technical and vocational skill assessments
                    </p>
                    <div className="mt-4 btn btn-secondary">
                      Browse Vocational →
                    </div>
                  </div>
                </Link>
                
                <Link href="/study" className="group block">
                  <div className="glass-card p-6 sm:p-8 text-center hover:scale-105 transition-all duration-300">
                    <div className="text-5xl mb-4 animate-float" style={{ animationDelay: '0.5s' }}>📚</div>
                    <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-900 dark:text-white">Study Materials</h2>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                      Review study materials before taking exams
                    </p>
                    <div className="mt-4 btn btn-success">
                      Study Materials →
                    </div>
                  </div>
                </Link>
              </div>
            </>
          ) : (
            /* Exam Start Interface */
            <div className="max-w-2xl mx-auto">
              <div className="glass-card p-8 text-center mb-8">
                <div className={`w-20 h-20 bg-gradient-to-r ${EXAM_SUBJECTS.find(s => s.key === selectedSubject)?.color} rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6`}>
                  <span>{EXAM_SUBJECTS.find(s => s.key === selectedSubject)?.icon}</span>
                </div>
                
                <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {EXAM_SUBJECTS.find(s => s.key === selectedSubject)?.label}
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
                  {EXAM_SUBJECTS.find(s => s.key === selectedSubject)?.description}
                </p>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">📝 Exam Instructions</h3>
                  <div className="text-sm text-blue-700 dark:text-blue-200 space-y-1">
                    <p>• You can choose between MCQ, Short, and Long questions</p>
                    <p>• Answer all questions to the best of your ability</p>
                    <p>• You can review your answers before submitting</p>
                    <p>• Take your time - there's no time limit</p>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setSelectedSubject(null)}
                    className="btn btn-secondary"
                  >
                    ← Change Subject
                  </button>
                  <button
                    onClick={() => setExamStarted(true)}
                    className="btn btn-primary"
                  >
                    Start Exam 🚀
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tips Section */}
          <div className="mt-12 glass-card p-6">
            <h3 className="text-lg font-semibold mb-4 text-center text-gray-900 dark:text-white">💡 Exam Tips</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400">✓</span>
                <span className="text-gray-700 dark:text-gray-300">Review materials before starting</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400">✓</span>
                <span className="text-gray-700 dark:text-gray-300">Take your time to read questions carefully</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400">✓</span>
                <span className="text-gray-700 dark:text-gray-300">Use the process of elimination</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400">✓</span>
                <span className="text-gray-700 dark:text-gray-300">Practice regularly for better results</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400">✓</span>
                <span className="text-gray-700 dark:text-gray-300">Stay calm and focused during exams</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400">✓</span>
                <span className="text-gray-700 dark:text-gray-300">Review your answers before submitting</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
