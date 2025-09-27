"use client";

import Link from "next/link"
import Image from "next/image"
import Arr from  "@/../public/left-arrow.png"
import { ThemeToggle } from "@/components/ThemeToggle";

// Subject data with colors and descriptions
const subjects = [
  {
    key: "bangla",
    label: "বাংলা",
    englishLabel: "Bangla",
    description: "বাংলা ভাষা ও সাহিত্য",
    icon: "📚",
    buttonType: "btn-primary",
    href: "/pdf?subject=bangla"
  },
  {
    key: "english",
    label: "ইংরেজি",
    englishLabel: "English",
    description: "English Language & Literature",
    icon: "📖",
    buttonType: "btn-success",
    href: "/pdf?subject=english"
  },
  {
    key: "math",
    label: "গণিত",
    englishLabel: "Mathematics",
    description: "সাধারণ গণিত",
    icon: "🔢",
    buttonType: "btn-warning",
    href: "/pdf?subject=math"
  },
  {
    key: "baobi",
    label: "বাংলাদেশ ও বিশ্বপরিচয়",
    englishLabel: "BGS",
    description: "Bangladesh & Global Studies",
    icon: "🌍",
    buttonType: "btn-secondary",
    href: "/pdf?subject=baobi"
  },
  {
    key: "dhormo",
    label: "ধর্ম",
    englishLabel: "Religion",
    description: "ধর্মীয় শিক্ষা",
    icon: "🕌",
    buttonType: "btn-ghost",
    href: "/pdf?subject=dhormo"
  },
  {
    key: "ict",
    label: "তথ্য ও যোগাযোগ প্রযুক্তি",
    englishLabel: "ICT",
    description: "Information & Communication Technology",
    icon: "💻",
    buttonType: "btn-primary",
    href: "/pdf?subject=ict"
  },
  {
    key: "physics",
    label: "পদার্থবিজ্ঞান",
    englishLabel: "Physics",
    description: "পদার্থবিদ্যা",
    icon: "⚡",
    buttonType: "btn-danger",
    href: "/vocational/nine/physics"
  },
  {
    key: "chemistry",
    label: "রসায়ন",
    englishLabel: "Chemistry",
    description: "রাসায়নিক বিজ্ঞান",
    icon: "🧪",
    buttonType: "btn-success",
    href: "/vocational/nine/chemistry"
  },
  {
    key: "biology",
    label: "জীববিজ্ঞান",
    englishLabel: "Biology",
    description: "জীব বিজ্ঞান",
    icon: "🧬",
    buttonType: "btn-warning",
    href: "/vocational/nine/biology"
  },
  {
    key: "computer",
    label: "Computer & Information Technology",
    englishLabel: "Computer Tech",
    description: "কম্পিউটার প্রযুক্তি",
    icon: "🖥️",
    buttonType: "btn-secondary",
    href: "/vocational/nine/computer"
  },
  {
    key: "electrical",
    label: "Electronics Technology",
    englishLabel: "Electronics",
    description: "ইলেকট্রনিক্স প্রযুক্তি",
    icon: "⚡",
    buttonType: "btn-primary",
    href: "/vocational/nine/electrical"
  },
  {
    key: "rac",
    label: "Refrigeration and Air Conditioning",
    englishLabel: "RAC",
    description: "রেফ্রিজারেশন ও এয়ার কন্ডিশনিং",
    icon: "❄️",
    buttonType: "btn-danger",
    href: "/vocational/nine/rac"
  },
  {
    key: "automobile",
    label: "Automobile Technology",
    englishLabel: "Automobile",
    description: "মোটরযান প্রযুক্তি",
    icon: "🚗",
    buttonType: "btn-success",
    href: "/vocational/nine/automobile"
  }
];

export default function VocationalNinePage() {
  return (
    <div className="min-h-screen bg-theme-gradient transition-colors duration-300">
      {/* Header */}
      <header className="bg-theme-card border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/vocational" className="btn btn-ghost btn-sm">
              <Image src={Arr} alt="back" width={20} height={20} className="rotate-0"/>
              <span className="text-sm">Back to Vocational</span>
            </Link>
            
            <div className="flex items-center gap-4">
              <div className="text-center">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Class Nine</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">Vocational Subjects</p>
              </div>
              <ThemeToggle size="md" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent animate-gradient">
              Class Nine Vocational Subjects
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Choose a subject to access study materials, practice questions, and exam preparation
            </p>
          </div>

          {/* Subject Cards Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {subjects.map((subject, index) => (
              <Link key={subject.key} href={subject.href} className="group block">
                <div className="glass-card p-6 text-center hover:scale-105 transition-all duration-300 h-full">
                  <div 
                    className="text-4xl mb-4 animate-float" 
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {subject.icon}
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white leading-tight">
                    {subject.label}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {subject.description}
                  </p>
                  
                  <div className={`btn ${subject.buttonType} btn-sm w-full`}>
                    <span className="text-xs">Read PDF →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-2">📚</div>
              <h4 className="font-semibold text-gray-900 dark:text-white">13 Subjects</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">Complete curriculum</p>
            </div>
            
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-2">❓</div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Practice Tests</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">MCQ, Short & Long</p>
            </div>
            
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-2">🤖</div>
              <h4 className="font-semibold text-gray-900 dark:text-white">AI Support</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">Smart assistance</p>
            </div>
            
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-2">🏆</div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Progress Tracking</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">Monitor your learning</p>
            </div>
          </div>

          {/* Study Tips */}
          <div className="mt-16 glass-card p-8">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-white">
              💡 Study Tips for Success
            </h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="text-center">
                <div className="text-2xl mb-3">📖</div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Read Regularly</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Consistent daily reading builds strong foundation
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl mb-3">✍️</div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Practice Questions</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Regular practice improves problem-solving skills
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl mb-3">🎯</div>
                <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Set Goals</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Clear objectives help maintain focus and motivation
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
