import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-2': 'var(--color-surface-2)',
        border: 'var(--color-border)',
        dsa: 'var(--color-dsa)',
        'dsa-dim': 'var(--color-dsa-dim)',
        sd: 'var(--color-sd)',
        'sd-dim': 'var(--color-sd-dim)',
        lld: 'var(--color-lld)',
        'lld-dim': 'var(--color-lld-dim)',
        milestone: 'var(--color-milestone)',
        'status-new': 'var(--color-status-new)',
        'status-wip': 'var(--color-status-wip)',
        'status-rev': 'var(--color-status-rev)',
        text: 'var(--color-text)',
        'text-mid': 'var(--color-text-mid)',
        'text-muted': 'var(--color-text-muted)',
      },
    },
  },
  plugins: [],
}
export default config
