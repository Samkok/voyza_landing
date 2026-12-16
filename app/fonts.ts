import { Barlow, Barlow_Condensed } from 'next/font/google'

// The type of the app's "Lines" look (tripflow-flutter lib/core/lines.dart):
// Barlow Condensed for headings, labels and buttons, Barlow for reading.
// The store screenshots use the same two families and weights.
export const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
})
export const body = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

export const fontVariables = [display, body].map((f) => f.variable).join(' ')
