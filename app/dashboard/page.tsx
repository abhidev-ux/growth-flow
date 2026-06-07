'use client'

import Link from 'next/link'
import { mockDashboardStats, mockRoadmaps } from '@/constants/mock-data'
import { BarChart3, BookOpen, Calendar, Settings, Zap } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0a0c10]">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 w-64 h-screen bg-[#111318] border-r border-[#1e2430] p-6 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#f5d06a] mb-2">Roadmap</h1>
          <p className="text-sm text-[#7a8099]">Tracker</p>
        </div>

        <nav className="space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#1e2430] text-[#e8eaf0]">
            <BarChart3 size={20} />
            Dashboard
          </Link>
          <Link href="/roadmaps" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            <BookOpen size={20} />
            Roadmaps
          </Link>
          <Link href="/progress" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            <Zap size={20} />
            Progress
          </Link>
          <Link href="/calendar" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            <Calendar size={20} />
            Calendar
          </Link>
          <Link href="/settings" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            <Settings size={20} />
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        <div className="max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#e8eaf0] mb-2">Welcome back, Learner</h2>
            <p className="text-[#b0b8cc]">June 7, 2026 • Week 12 of 52</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-[#111318] border border-[#1e2430] rounded-lg p-4">
              <p className="text-[#7a8099] text-sm mb-2">Overall Progress</p>
              <p className="text-2xl font-bold text-[#e8eaf0]">{mockDashboardStats.overallProgress}%</p>
            </div>
            <div className="bg-[#111318] border border-[#1e2430] rounded-lg p-4">
              <p className="text-[#7a8099] text-sm mb-2">DSA Solved</p>
              <p className="text-2xl font-bold text-[#7c6aff]">{mockDashboardStats.dsaSolved}</p>
            </div>
            <div className="bg-[#111318] border border-[#1e2430] rounded-lg p-4">
              <p className="text-[#7a8099] text-sm mb-2">Current Streak</p>
              <p className="text-2xl font-bold text-[#00d9a6]">{mockDashboardStats.currentStreak} days</p>
            </div>
            <div className="bg-[#111318] border border-[#1e2430] rounded-lg p-4">
              <p className="text-[#7a8099] text-sm mb-2">Need Revision</p>
              <p className="text-2xl font-bold text-[#f5d06a]">{mockDashboardStats.revisionCount}</p>
            </div>
          </div>

          {/* Roadmaps Section */}
          <div className="bg-[#111318] border border-[#1e2430] rounded-lg p-6">
            <h3 className="text-lg font-bold text-[#e8eaf0] mb-4">Your Roadmaps</h3>
            <div className="space-y-3">
              {mockRoadmaps.map((roadmap) => (
                <Link
                  key={roadmap.id}
                  href={`/roadmaps/${roadmap.id}`}
                  className="block p-4 bg-[#181c24] rounded-lg border border-[#1e2430] hover:border-[#7c6aff] transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-[#e8eaf0]">{roadmap.name}</h4>
                      <p className="text-sm text-[#b0b8cc]">{roadmap.description}</p>
                    </div>
                    <span
                      className="px-2 py-1 rounded text-xs font-medium"
                      style={{
                        backgroundColor:
                          roadmap.track === 'DSA' ? '#3a3070' : roadmap.track === 'SD' ? '#004d3a' : '#6b2d18',
                        color:
                          roadmap.track === 'DSA' ? '#7c6aff' : roadmap.track === 'SD' ? '#00d9a6' : '#ff7c52',
                      }}
                    >
                      {roadmap.track}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="h-2 bg-[#0a0c10] rounded-full overflow-hidden mr-4">
                        <div
                          className="h-full bg-gradient-to-r from-[#7c6aff] to-[#00d9a6]"
                          style={{ width: `${roadmap.progress}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-sm text-[#7a8099]">{roadmap.progress}%</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
