export const TRACKS = {
  DSA: { name: 'DSA', color: '#7c6aff', dimColor: '#3a3070' },
  SD: { name: 'System Design', color: '#00d9a6', dimColor: '#004d3a' },
  LLD: { name: 'LLD', color: '#ff7c52', dimColor: '#6b2d18' },
}

export const STATUSES = {
  NEW: { name: 'New', value: 'NEW', color: '#3a4050' },
  WIP: { name: 'In Progress', value: 'WIP', color: '#3b6aff' },
  NEEDS_REVISION: { name: 'Needs Revision', value: 'NEEDS_REVISION', color: '#f5d06a' },
  COMPLETED: { name: 'Completed', value: 'COMPLETED', color: '#00d9a6' },
}

export const mockRoadmaps = [
  {
    id: '1',
    name: '6-Month DSA Bootcamp',
    description: 'Complete DSA mastery in 6 months',
    track: 'DSA',
    progress: 42,
    totalWeeks: 26,
    completedWeeks: 11,
    weeks: [
      {
        id: 'w1',
        number: 1,
        month: 'June',
        title: 'Arrays & Hashing',
        status: 'COMPLETED',
        daysCompleted: 7,
      },
      {
        id: 'w2',
        number: 2,
        month: 'June',
        title: 'Two Pointers',
        status: 'COMPLETED',
        daysCompleted: 7,
      },
      {
        id: 'w3',
        number: 3,
        month: 'June',
        title: 'Sliding Window',
        status: 'WIP',
        daysCompleted: 4,
      },
      {
        id: 'w4',
        number: 4,
        month: 'June',
        title: 'Stack & Queue',
        status: 'NEW',
        daysCompleted: 0,
      },
    ],
  },
  {
    id: '2',
    name: 'System Design Fundamentals',
    description: 'Learn scalable system design patterns',
    track: 'SD',
    progress: 28,
    totalWeeks: 16,
    completedWeeks: 4,
  },
  {
    id: '3',
    name: 'LLD & OOP Mastery',
    description: 'Deep dive into object-oriented design',
    track: 'LLD',
    progress: 15,
    totalWeeks: 12,
    completedWeeks: 2,
  },
]

export const mockDashboardStats = {
  overallProgress: 42,
  dsaSolved: 127,
  currentStreak: 12,
  revisionCount: 8,
}

export const mockResources = [
  {
    id: '1',
    title: 'Arrays 101 - Comprehensive Guide',
    type: 'ARTICLE',
    track: 'DSA',
    url: 'https://example.com/arrays',
  },
  {
    id: '2',
    title: 'System Design Interview Prep',
    type: 'YOUTUBE',
    track: 'SD',
    url: 'https://youtube.com/watch?v=example',
  },
  {
    id: '3',
    title: 'SOLID Principles Explained',
    type: 'DOCUMENTATION',
    track: 'LLD',
    url: 'https://example.com/solid',
  },
]
