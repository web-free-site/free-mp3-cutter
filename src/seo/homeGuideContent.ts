export interface HomeGuideSubsection {
  h3?: string
  paragraphs: string[]
}

export interface HomeGuideSection {
  h2: string
  subsections: HomeGuideSubsection[]
}

export interface HomeFaqItem {
  q: string
  a: string
}

export const HOME_GUIDE_H1 = 'Free MP3 Cutter — Cut and Trim Audio Online, No Upload'

export const HOME_GUIDE_SECTIONS: HomeGuideSection[] = [
  {
    h2: 'What this browser audio cutter does',
    subsections: [
      {
        paragraphs: [
          'Free MP3 Cutter is a free online trimmer that runs entirely in your browser. Pick a local audio file, preview it on a waveform, set start and end points, and download the result. Decoding and encoding stay on your device using wavesurfer.js and FFmpeg WebAssembly—we do not receive your files.',
          'You can also split long recordings into equal chunks (ZIP download), jump via timestamp lists, adjust per-clip gain, join clips, or optionally degrade audio before sharing. No sign-up, no cloud upload, and no URL import.',
        ],
      },
    ],
  },
  {
    h2: 'How to cut an MP3 online in five steps',
    subsections: [
      {
        h3: '1. Open the tool and load a file',
        paragraphs: [
          'Open the page and drag an MP3 onto the upload area, or tap to choose a file. The first export may download the FFmpeg engine (~6 MB) once; it is cached for later visits.',
        ],
      },
      {
        h3: '2. Wait for the waveform',
        paragraphs: [
          'The file loads into browser memory. You will see duration and a scrollable, zoomable waveform with playback controls.',
        ],
      },
      {
        h3: '3. Choose a working mode',
        paragraphs: [
          'Use Manual Editor for custom trims, Timestamp Finder for pasted time ranges, or Equal Split for fixed-length segments bundled in a ZIP.',
        ],
      },
      {
        h3: '4. Set your start and end points',
        paragraphs: [
          'Drag waveform handles or type exact times. Zoom in for tight edits, preview, build a clip list, then export.',
        ],
      },
      {
        h3: '5. Download the cut audio',
        paragraphs: [
          'Clips render locally and download as files. Manual Editor defaults to MP3. Split mode may stream-copy or re-encode when needed. Your original file is never modified.',
        ],
      },
    ],
  },
  {
    h2: 'Popular use cases',
    subsections: [
      {
        h3: 'Custom ringtones and notification sounds',
        paragraphs: [
          'Trim a chorus or hook from a song you own, keep it under thirty seconds, and save the MP3 for your phone’s ringtone or message tone.',
        ],
      },
      {
        h3: 'Podcast and interview clips',
        paragraphs: [
          'Pull a quotable moment for social media, remove a long intro, or split an episode into chapter-sized MP3 files without opening desktop editing software.',
        ],
      },
      {
        h3: 'Removing silence, intros, or mistakes',
        paragraphs: [
          'Zoom into the waveform to find dead air or a false start, delete the unwanted span, and export a tighter version for publishing.',
        ],
      },
      {
        h3: 'Voice memos and phone recordings',
        paragraphs: [
          'M4A and AAC recordings from iOS or Android can be trimmed the same way as MP3. Shorten a memo, cut out background chatter, or split a long call into parts.',
        ],
      },
      {
        h3: 'Music samples for videos and presentations',
        paragraphs: [
          'Isolate a few seconds of licensed or royalty-free music, adjust gain if the level is low, and download an MP3 to drop into a video editor or slideshow.',
        ],
      },
    ],
  },
  {
    h2: 'Tips for clean, accurate cuts',
    subsections: [
      {
        paragraphs: [
          'Zoom the waveform for edits between words or beats, and use keyboard seek steps to nudge the playhead. Preview before export. Per-clip gain helps quiet sections; dedicated fade curves are not included.',
          'Large WAV or FLAC files use more RAM—the tool warns above ~1 GB and blocks above ~2 GB. For smaller downloads, MP3 export is usually best. Build several clips in one session instead of reloading the source each time.',
        ],
      },
    ],
  },
  {
    h2: 'Supported input and output formats',
    subsections: [
      {
        paragraphs: [
          'Open MP3, WAV, M4A, AAC, FLAC, OGG, Opus, AIFF, and other common types. Manual Editor exports MP3 (192 kbps) by default. Equal Split may keep the source format on stream-copy cuts; unsupported codecs fall back to MP3.',
        ],
      },
    ],
  },
  {
    h2: 'Privacy: your files stay on your device',
    subsections: [
      {
        paragraphs: [
          'Audio is processed in browser memory only—we do not receive your files. Analytics and ads on the page load separately and do not need your audio. Closing the tab clears unsaved work unless you already downloaded exports.',
        ],
      },
    ],
  },
  {
    h2: 'Browsers, phones, and tablets',
    subsections: [
      {
        paragraphs: [
          'Works on recent Chrome, Edge, Firefox, Safari, and mobile browsers. Pick files from your gallery or files app; the layout fits narrow phone screens (~390px). WebAssembly is required—update old browsers for long WAV sessions.',
        ],
      },
    ],
  },
]

export const HOME_SITE_GUIDES = [
  { href: '/how-to-cut-an-mp3-in-the-browser', label: 'How to cut an MP3 in the browser' },
  { href: '/cut-wav', label: 'Cut WAV files online' },
  { href: '/cut-m4a', label: 'Cut M4A files online' },
  { href: '/how-to-make-a-ringtone-from-an-mp3/', label: 'Make a ringtone from an MP3' },
  { href: '/how-to-trim-the-silence-from-an-audio-file/', label: 'Trim silence from an audio file' },
] as const

export const HOME_GUIDE_FAQ: HomeFaqItem[] = [
  {
    q: 'Does Free MP3 Cutter upload my audio to a server?',
    a: 'No. Your file stays in browser memory on your device. Cutting and encoding use FFmpeg WebAssembly locally. We do not provide a backend that receives your recordings.',
  },
  {
    q: 'Which audio formats can I open and export?',
    a: 'Inputs include MP3, WAV, M4A, AAC, FLAC, OGG, Opus, and many other common extensions. Manual Editor exports are MP3 by default. Equal Split may keep the source format when stream copy is possible, otherwise it re-encodes.',
  },
  {
    q: 'Is there a maximum file size?',
    a: 'Yes. Files larger than about two gigabytes are blocked. You will see a warning above about one gigabyte because decoding very large lossless files can use a lot of RAM in a single tab.',
  },
  {
    q: 'Why does the page download something the first time I export?',
    a: 'The FFmpeg encoder ships as a WebAssembly module loaded from a public CDN on first use, then cached in your browser. That keeps the main site small while still offering professional trim and encode tools.',
  },
  {
    q: 'Can I use this on a phone?',
    a: 'Yes. Modern mobile browsers on Android and iOS can load local audio files, show the waveform, and download trimmed MP3s. Performance is best on shorter files and when you are not running many heavy tabs at once.',
  },
]

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function renderHomeGuideHtml(): string {
  const parts: string[] = [`<h1>${escapeHtml(HOME_GUIDE_H1)}</h1>`]
  for (const section of HOME_GUIDE_SECTIONS) {
    parts.push(`<h2>${escapeHtml(section.h2)}</h2>`)
    for (const sub of section.subsections) {
      if (sub.h3) parts.push(`<h3>${escapeHtml(sub.h3)}</h3>`)
      for (const p of sub.paragraphs) {
        parts.push(`<p>${escapeHtml(p)}</p>`)
      }
    }
  }
  parts.push('<h2>Guides</h2>')
  parts.push('<ul>')
  for (const g of HOME_SITE_GUIDES) {
    parts.push(
      `<li><a href="${escapeHtml(g.href)}">${escapeHtml(g.label)}</a></li>`,
    )
  }
  parts.push('</ul>')
  parts.push('<h2>Frequently asked questions</h2>')
  for (const item of HOME_GUIDE_FAQ) {
    parts.push(`<h3>${escapeHtml(item.q)}</h3>`)
    parts.push(`<p>${escapeHtml(item.a)}</p>`)
  }
  return parts.join('\n      ')
}

export function renderHomeFaqJsonLd(): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_GUIDE_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
  return JSON.stringify(data)
}