'use client'

import Link from 'next/link'
import { mockRoadmaps } from '@/constants/mock-data'
import { ArrowRight } from 'lucide-react'

export default function RoadmapsPage() {
  return (
    <div className="min-h-screen bg-[#0a0c10]">
      <aside className="fixed left-0 top-0 w-64 h-screen bg-[#111318] border-r border-[#1e2430] p-6 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#f5d06a] mb-2">Roadmap</h1>
          <p className="text-sm text-[#7a8099]">Tracker</p>
        </div>
        <nav className="space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            Dashboard
          </Link>
          <Link href="/roadmaps" className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#1e2430] text-[#e8eaf0]">
            Roadmaps
          </Link>
          <Link href="/progress" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            Progress
          </Link>
          <Link href="/calendar" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            Calendar
          </Link>
          <Link href="/settings" className="flex items-center gap-3 px-4 py-2 rounded-lg text-[#b0b8cc] hover:bg-[#181c24]">
            Settings
          </Link>
        </nav>
      </aside>

      <main className="ml-64 p-8">
        <div className="max-w-6xl">
          <h2 className="text-3xl font-bold text-[#e8eaf0] mb-8">Your Roadmaps</h2>

          <div className="grid gap-6">
            {mockRoadmaps.map((roadmap) => (
              <Link
                key={roadmap.id}
                href={`/roadmaps/${roadmap.id}`}
                className="group bg-[#111318] border border-[#1e2430] rounded-lg p-6 hover:border-[#7c6aff] hover:shadow-lg transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#e8eaf0] group-hover:text-[#7c6aff] transition-colors">
                      {roadmap.name}
                    </h3>
                    <p className="text-[#b0b8cc] mt-1">{roadmap.description}</p>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-sm font-semibold"
                    style={{
                      backgroundColor:
                        roadmap.track === 'DSA' ? '#3a3070' : roadmap.track === 'SD' ? '#004d3a' : '#6b2d18',
                      color: roadmap.track === 'DSA' ? '#7c6aff' : roadmap.track === 'SD' ? '#00d9a6' : '#ff7c52',
                    }}
                  >
                    {roadmap.track}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[#7a8099]">Progress</span>
                      <span className="text-sm font-semibold text-[#e8eaf0]">{roadmap.progress}%</span>
                    </div>
                    <div className="h-3 bg-[#0a0c10] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#7c6aff] to-[#00d9a6]"
                        style={{ width: `${roadmap.progress}%` }}
                      />
                    </div>
                  </div>
                  <ArrowRight size={20} className="text-[#7a8099] group-hover:text-[#7c6aff] transition-colors" />
                </div>

                <div className="mt-4 flex gap-4 text-sm text-[#7a8099]">
                  <span>{roadmap.completedWeeks} of {roadmap.totalWeeks} weeks</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
