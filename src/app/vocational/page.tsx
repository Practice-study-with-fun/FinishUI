"use client";

import Link from "next/link"
import Image from "next/image"
import Arr from  "@/../public/left-arrow.png"
import { ThemeToggle } from "@/components/ThemeToggle";

export default function VocationalPage() {
  return (
    <div className="min-h-screen bg-theme-gradient transition-colors duration-300">
      {/* Header */}
      <header className="flex items-center justify-between p-4 sm:p-6">
        <Link href="/exam" className="btn btn-ghost btn-sm">
          <Image src={Arr} alt="back" width={20} height={20} className="rotate-0"/>
          <span className="text-sm">Back to Exams</span>
        </Link>
        <ThemeToggle size="md" />
      </header>
      
      {/* Main Content */}
      <main className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            Vocational Studies
          </h1>
          
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            Choose your class to access vocational study materials and practice exams
          </p>
          
          {/* Class Selection */}
          <div className="grid gap-8 sm:grid-cols-2 max-w-2xl mx-auto">
            <Link href="/vocational/nine" className="group block">
              <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300">
                <div className="text-6xl mb-4 animate-float">🎓</div>
                <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">Class Nine</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Vocational subjects and skill-based learning for 9th grade
                </p>
                <div className="btn btn-primary">
                  Enter Class Nine →
                </div>
              </div>
            </Link>
            
            {/* <Link href="/vocational/ten" className="group block">
              <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300">
                <div className="text-6xl mb-4 animate-float" style={{ animationDelay: '0.5s' }}>🎆</div>
                <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">Class Ten</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Advanced vocational training and certification preparation
                </p>
                <div className="btn btn-success">
                  Enter Class Ten →
                </div>
              </div>
            </Link> */}
          </div>
          
          {/* Info Section */}
          <div className="mt-16 glass-card p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">💼 What You'll Find</h3>
            <div className="grid gap-4 sm:grid-cols-3 text-sm">
              <div className="text-center">
                <div className="text-2xl mb-2">📝</div>
                <h4 className="font-medium text-gray-900 dark:text-white">Practice Tests</h4>
                <p className="text-gray-600 dark:text-gray-300">MCQ, Short & Long questions</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">📚</div>
                <h4 className="font-medium text-gray-900 dark:text-white">Study Materials</h4>
                <p className="text-gray-600 dark:text-gray-300">Comprehensive learning resources</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🧠</div>
                <h4 className="font-medium text-gray-900 dark:text-white">AI Assistance</h4>
                <p className="text-gray-600 dark:text-gray-300">Smart learning support</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
