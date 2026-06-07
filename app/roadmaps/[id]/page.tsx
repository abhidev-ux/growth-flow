'use client'

import { mockRoadmaps } from '@/constants/mock-data'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function RoadmapDetailPage({ params }: { params: { id: string } }) {
  const roadmap = mockRoadmaps.find((r) => r.id === params.id)
  const [expandedMonth, setExpandedMonth] = useState<string | null>('June')

  if (!roadmap) {
    return <div className="text-white p-8">Roadmap not found</div>
  }

  return (
    <div className="min-h-screen bg-[#0a0c10] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#e8eaf0]">{roadmap.name}</h1>
          <p className="text-[#b0b8cc] mt-2">{roadmap.description}</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-[#111318] border border-[#1e2430] rounded-lg p-6 mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-[#e8eaf0] font-semibold">Overall Progress</span>
            <span className="text-[#e8eaf0] font-bold">{roadmap.progress}%</span>
          </div>
          <div className="h-4 bg-[#0a0c10] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#7c6aff] to-[#00d9a6]" style={{ width: `${roadmap.progress}%` }} />
          </div>
        </div>

        {/* Weeks Accordion */}
        <div className="space-y-2">
          <div className="bg-[#111318] border border-[#1e2430] rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedMonth(expandedMonth === 'June' ? null : 'June')}
              className="w-full px-6 py-4 flex justify-between items-center hover:bg-[#181c24] transition-colors"
            >
              <h2 className="text-lg font-semibold text-[#e8eaf0]">June 2026</h2>
              <ChevronDown
                size={20}
                className={`text-[#7a8099] transition-transform ${expandedMonth === 'June' ? 'rotate-180' : ''}`}
              />
            </button>

            {expandedMonth === 'June' && (
              <div className="border-t border-[#1e2430] px-6 py-4 space-y-3 bg-[#0a0c10]">
                {roadmap.weeks?.map((week) => (
                  <div key={week.id} className="p-4 bg-[#111318] rounded-lg border border-[#1e2430]">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-[#e8eaf0]">Week {week.number}: {week.title}</h3>
                        <p className="text-sm text-[#7a8099] mt-1">{week.daysCompleted}/7 days completed</p>
                      </div>
                      <span
                        className="px-2 py-1 rounded text-xs font-medium"
                        style={{
                          backgroundColor:
                            week.status === 'COMPLETED'
                              ? '#004d3a'
                              : week.status === 'WIP'
                                ? '#1e3a8a'
                                : '#3a4050',
                          color:
                            week.status === 'COMPLETED'
                              ? '#00d9a6'
                              : week.status === 'WIP'
                                ? '#3b6aff'
                                : '#7a8099',
                        }}
                      >
                        {week.status}
                      </span>
                    </div>
                    <div className="h-2 bg-[#0a0c10] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#7c6aff]"
                        style={{ width: `${(week.daysCompleted / 7) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
