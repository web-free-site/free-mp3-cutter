import { SITE } from '../site'
import { HOME_GUIDE_FAQ, HOME_GUIDE_H1 } from './homeGuideContent'

export interface SeoPage {
  path: string
  locale: 'en'
  title: string
  description: string
  h1: string
  keywords: string
  paragraphs: string[]
  faq: { q: string; a: string }[]
}

export const SEO_PAGES: SeoPage[] = [
  {
    path: '/',
    locale: 'en',
    title: 'Free MP3 Cutter — Trim audio in your browser | No upload',
    description:
      'Cut, trim, and split MP3, WAV, M4A, FLAC, and OGG files in your browser. Waveform editor, timestamp finder, equal split. No sign-up, no server upload.',
    h1: HOME_GUIDE_H1,
    keywords: 'free mp3 cutter, trim mp3 online, cut audio browser, waveform editor',
    paragraphs: [],
    faq: HOME_GUIDE_FAQ,
  },
  {
    path: '/privacy',
    locale: 'en',
    title: 'Privacy — Free MP3 Cutter',
    description: 'Privacy policy for Free MP3 Cutter on web-free.site.',
    h1: 'Privacy policy',
    keywords: 'privacy, mp3 cutter',
    paragraphs: [],
    faq: [],
  },
  {
    path: '/terms',
    locale: 'en',
    title: 'Terms of use — Free MP3 Cutter',
    description: 'Terms for using Free MP3 Cutter.',
    h1: 'Terms of use',
    keywords: 'terms',
    paragraphs: [],
    faq: [],
  },
  {
    path: '/about',
    locale: 'en',
    title: 'About — Free MP3 Cutter',
    description: 'Credits for AudioSlice, wavesurfer.js, JSZip, FFmpeg, and ffmpeg.wasm.',
    h1: 'About Free MP3 Cutter',
    keywords: 'about',
    paragraphs: [],
    faq: [],
  },
  {
    path: '/contact',
    locale: 'en',
    title: 'Contact — Free MP3 Cutter',
    description: 'Contact web-free.site about Free MP3 Cutter.',
    h1: 'Contact',
    keywords: 'contact',
    paragraphs: [],
    faq: [],
  },
]

export function canonicalFor(path: string): string {
  if (path === '/') return `${SITE.canonicalHost}/`
  return `${SITE.canonicalHost}${path}`
}