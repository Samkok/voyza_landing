import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // The app's "Lines" look, colour B (tripflow-flutter lib/core/lines.dart):
      // white ground, navy ink, VoyZa blue for actions, cyan for small
      // highlights, and one colour per day. Day 1's red is the route line.
      fontFamily: {
        display: ['var(--font-display)', '"Arial Narrow"', 'sans-serif'],
        label: ['var(--font-display)', '"Arial Narrow"', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: '#0F1F33', soft: '#526075', mute: '#5F6C80' },
        line: '#D3DDE8',
        grid: '#EEF3F9',
        pale: { DEFAULT: '#EAF4FD', strong: '#D5E7FA' },
        action: { DEFAULT: '#1A6FDC', ink: '#1662C4' },
        sky: '#00B8E6',
        route: '#D7263D',
        closing: { DEFAULT: '#FFE08A', ink: '#5A3B00' },
        day: {
          1: '#D7263D',
          2: '#0057B8',
          3: '#007A53',
          4: '#F2A900',
          't1': '#FBE9EB',
          't2': '#E5EEF8',
          't3': '#E4F2EB',
          't4': '#FEF5DE',
        },
        // Dark mode, as the app draws it.
        night: {
          DEFAULT: '#0D1622',
          ink: '#E6EDF6',
          quiet: '#9AA9BD',
          rule: '#26344A',
          grid: '#152233',
          pale: '#14243A',
          bezel: '#2A3B52',
          action: '#6FAEFF',
          1: '#FF5C70',
          2: '#4C9AFF',
          3: '#2EBD86',
          4: '#F2B21F',
          't1': '#2E1419',
          't2': '#12233B',
          't3': '#0F2A22',
          't4': '#2E2708',
        },
      },
      borderRadius: {
        // The app's corners: 4 px on buttons, cards and chips.
        key: '4px',
      },
    },
  },
  plugins: [],
}
export default config
