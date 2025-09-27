"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-theme-gradient transition-all duration-500">
      {/* Header */}
      <header className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent animate-gradient">
              Modern Study & Quiz Platform
            </h1>
            <p className="text-center text-gray-600 dark:text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
              Master your studies with interactive quizzes, AI assistance, and comprehensive learning materials
            </p>
          </div>
          <div className="ml-4">
            <ThemeToggle size="lg" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pb-16">
        <div className="w-full max-w-4xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Exam Button */}
            <Link href="/exam" className="group block">
              <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300">
                <div className="text-6xl mb-4 animate-float">📝</div>
                <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">Take Exam</h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  Test your knowledge with comprehensive practice exams and track your progress
                </p>
                <div className="mt-4 btn btn-primary btn-sm">
                  Start Exam →
                </div>
              </div>
            </Link>

            {/* Study Button */}
            <Link href="/study" className="group block">
              <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300">
                <div className="text-6xl mb-4 animate-float" style={{ animationDelay: '0.5s' }}>📚</div>
                <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">Study Materials</h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  Access comprehensive learning resources and interactive study guides
                </p>
                <div className="mt-4 btn btn-success btn-sm">
                  Start Learning →
                </div>
              </div>
            </Link>

            {/* PDF Viewer Button */}
            <Link href="/pdf" className="group block md:col-span-2 lg:col-span-1">
              <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300">
                <div className="text-6xl mb-4 animate-float" style={{ animationDelay: '1s' }}>📄</div>
                <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">PDF Viewer</h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  Professional PDF viewer with advanced features and AI assistance
                </p>
                <div className="mt-4 btn btn-secondary btn-sm">
                  Open Viewer →
                </div>
              </div>
            </Link>
          </div>
          
          {/* Features Grid */}
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-3">🧠</div>
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">AI Powered</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Get intelligent assistance while studying</p>
            </div>
            
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-3">📱</div>
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">PWA Ready</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Install and use offline on any device</p>
            </div>
            
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-3">🌙</div>
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Dark Mode</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Beautiful themes for day and night</p>
            </div>
            
            <div className="glass-card p-6 text-center">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-semibent mb-2 text-gray-900 dark:text-white">Fast & Modern</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Lightning fast performance</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 py-8 text-center text-gray-500 dark:text-gray-400 text-sm">
        <div className="glass-card p-4 inline-block">
          <p className="flex items-center justify-center gap-2">
            <span>📱</span>
            Install this app on your device for the best experience
          </p>
        </div>
      </footer>
    </div>
  );
}
