import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0c10',
        surface: '#111318',
        'surface-2': '#181c24',
        border: '#1e2430',
        dsa: '#7c6aff',
        'dsa-dim': '#3a3070',
        sd: '#00d9a6',
        'sd-dim': '#004d3a',
        lld: '#ff7c52',
        'lld-dim': '#6b2d18',
        milestone: '#f5d06a',
        'status-new': '#3a4050',
        'status-wip': '#3b6aff',
        'status-rev': '#f5d06a',
        text: '#e8eaf0',
        'text-mid': '#b0b8cc',
        'text-muted': '#7a8099',
      },
    },
  },
  plugins: [],
}
export default config
