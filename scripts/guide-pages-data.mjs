/** English-only how-to / format guides for free-mp3-cutter (public static HTML). */

export const GUIDE_PAGES = [
  {
    slug: 'how-to-cut-an-mp3-in-the-browser',
    title: 'How to cut an MP3 in the browser',
    description:
      'Trim an MP3 file in your browser with Free MP3 Cutter: no upload, waveform preview, and MP3 download.',
    canonicalTrailingSlash: false,
    steps: [
      ['Open Free MP3 Cutter', 'Go to the home page and wait for the page to load. The first cut may download the FFmpeg engine once (~6 MB).'],
      ['Drop your MP3', 'Drag and drop a local MP3 or choose a file. The duration and waveform appear in memory only.'],
      ['Select the range', 'In Manual Editor mode, drag handles on the waveform or type start/end times. Preview playback before exporting.'],
      ['Export', 'Download the trimmed MP3. The file is rendered in your browser; nothing is uploaded.'],
    ],
    sections: [
      {
        h2: 'No URL imports',
        paragraphs: [
          'Free MP3 Cutter only works with files on your device. It does not download audio from YouTube or other links.',
        ],
      },
    ],
    faq: [],
  },
  {
    slug: 'cut-wav',
    title: 'Cut WAV files online (browser only)',
    description: 'Trim WAV audio locally in the browser and export MP3 or WAV with Free MP3 Cutter.',
    canonicalTrailingSlash: false,
    steps: [
      ['Load a WAV file', 'Use drag-and-drop on the Free MP3 Cutter home page.'],
      ['Trim on the waveform', 'Set start and end points in the manual editor. WAV is large; allow extra time for processing.'],
      ['Download', 'Export defaults to MP3 for compatibility. Re-encode may take longer than stream-copy cuts.'],
    ],
    sections: [
      {
        h2: 'Large files',
        paragraphs: [
          'WAV files can be hundreds of megabytes. The tool warns above 1 GB and blocks above 2 GB to protect your browser.',
        ],
      },
    ],
    faq: [],
  },
  {
    slug: 'cut-m4a',
    title: 'Cut M4A and AAC files in your browser',
    description: 'Trim M4A/AAC recordings without uploading them. Preview, cut, and download with Free MP3 Cutter.',
    canonicalTrailingSlash: false,
    steps: [
      ['Add an M4A', 'Pick a local .m4a or .aac file from your phone or computer.'],
      ['Choose a mode', 'Use Manual Editor for one cut, Timestamp Finder for time-coded marks, or Equal Split for chunks.'],
      ['Export MP3', 'Most exports become MP3 unless stream copy keeps the original container in split mode.'],
    ],
    sections: [
      {
        h2: 'Phone recordings',
        paragraphs: [
          'Voice memos and screen recordings often arrive as M4A. You can trim silence or split long calls locally.',
        ],
      },
    ],
    faq: [],
  },
  {
    slug: 'how-to-make-a-ringtone-from-an-mp3',
    title: 'How to Make a Ringtone from an MP3 (30 Seconds for iPhone & Android)',
    description:
      'Cut a 30-second clip from an MP3 in your browser and use it as a custom ringtone on iPhone or Android—no upload, private processing.',
    canonicalTrailingSlash: true,
    intro: [
      'A custom ringtone is usually a short slice of a song you already own—not the full track. Most phones play ringtones between 20 and 40 seconds, and Apple’s ringtone format caps at about 30 seconds for the default tone slot. You do not need desktop iTunes or paid apps: you can trim the hook or chorus from an MP3 right in your browser with Free MP3 Cutter, then move the exported file to your phone.',
      'Everything happens on your device. The waveform helps you pick a clean start on a beat or vocal, preview before export, and download a new MP3 without sending your music to a server.',
    ],
    steps: [
      [
        'Open Free MP3 Cutter',
        'On your computer or phone, open the Free MP3 Cutter homepage and wait for it to finish loading. The first export may download a small FFmpeg engine (~6 MB) once; later visits reuse the cache.',
      ],
      [
        'Load your source MP3',
        'Drag and drop the MP3 onto the upload area, or tap to choose a file from storage. Only local files work—there is no paste-a-YouTube-link option. The full song loads into memory and the waveform appears.',
      ],
      [
        'Switch to Manual Editor',
        'If you landed in another mode, choose Manual Editor so you can set exact start and end times for one clip.',
      ],
      [
        'Select a 30-second (or shorter) segment',
        'Zoom into the waveform and drag the trim handles so the highlighted region is at most 30 seconds for iPhone-friendly length (Android often allows longer, but 30 seconds is a safe default). Use playback to hear that the cut starts cleanly—not in the middle of a word—and ends before the next section. You can type precise times in the editor if you know them.',
      ],
      [
        'Preview and export',
        'Play the selection once more, then export. The tool encodes an MP3 in the browser (192 kbps by default) and downloads it. Rename the file if you like (for example chorus-ringtone.mp3).',
      ],
      [
        'Install on your phone',
        'Transfer the MP3 to your phone (AirDrop, email, cloud drive, or USB). On Android, open the file in Settings → Sound → Ringtone, or use a “set as ringtone” option in your files app. On iPhone, Apple requires M4R for built-in ringtones in Settings; convert the trimmed MP3 with a trusted converter on your computer, or use GarageBand / Shortcuts to import the clip, then sync via Finder or the Files app as Apple documents.',
      ],
    ],
    sections: [
      {
        h2: 'Why 30 seconds?',
        paragraphs: [
          'Apple’s ringtone import pipeline expects short clips; staying at or under 30 seconds avoids surprises when you convert to M4R. Android manufacturers vary, but notification tones and ringtones still sound best when you keep the highlight tight—one chorus, a riff, or a spoken phrase—rather than fading through an entire verse.',
        ],
      },
      {
        h2: 'Pick the right moment on the waveform',
        paragraphs: [
          'Zoom in so you can see transients: drum hits and vocal onsets show as taller peaks. Place the start handle just before the energy rises, not on a long fade-in from the original master. End after the memorable line or loop point; abrupt cuts on a zero-crossing often sound cleaner than ending mid-reverb.',
          'If the section you want is longer than 30 seconds, choose the catchiest eight bars rather than fading out slowly. You can always make a second clip for an alarm or text tone.',
        ],
      },
      {
        h2: 'Copyright and personal use',
        paragraphs: [
          'Use music you have the right to use—purchased downloads, royalty-free libraries, or your own recordings. Free MP3 Cutter does not grant licensing; it only helps you edit files already on your device.',
        ],
      },
      {
        h2: 'Troubleshooting quiet or clipped exports',
        paragraphs: [
          'If the snippet sounds too quiet, check whether the source MP3 is normalized; the cutter can adjust per-clip gain in the editor before export. If encoding fails on an old phone browser, try the same steps on a desktop browser with fewer tabs open, then transfer the finished MP3 back to the phone.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I make a ringtone without uploading my song?',
        a: 'Yes. Free MP3 Cutter processes audio in your browser with WebAssembly. Your MP3 is not sent to our servers.',
      },
      {
        q: 'Does this create an M4R file for iPhone automatically?',
        a: 'The browser export is MP3. iPhone still needs M4R (or GarageBand) for system ringtones in Settings. Trim here first, then convert or import with Apple’s tools.',
      },
      {
        q: 'What length should I aim for?',
        a: 'Aim for 20–30 seconds for iPhone compatibility. Android often accepts longer clips, but shorter hooks feel more like a real ringtone.',
      },
      {
        q: 'Can I use a voice memo instead of an MP3?',
        a: 'Yes. Open M4A or AAC voice memos in the same tool, trim them, and export MP3 the same way.',
      },
      {
        q: 'Will the full song stay on my phone?',
        a: 'The original file is untouched. You download a new, shorter file alongside it.',
      },
    ],
  },
  {
    slug: 'how-to-trim-the-silence-from-an-audio-file',
    title: 'How to Trim the Silence from an Audio File (Start & End)',
    description:
      'Remove long silence at the beginning or end of a song, podcast, or voice memo using a browser waveform editor—no upload required.',
    canonicalTrailingSlash: true,
    intro: [
      'Recordings often include seconds of silence before the first word, or a long quiet tail after the last note. That dead air makes podcasts feel sluggish, hides the real duration on music players, and wastes space in edit timelines. Trimming silence is not the same as noise reduction: you are simply cutting away empty regions at the edges of the file while keeping the performance intact.',
      'With Free MP3 Cutter you load the file locally, zoom the waveform until the flat “floor” of silence is visible, and set new start and end points. No automatic silence detector is required—your eyes and ears are enough for most songs and voice tracks.',
    ],
    steps: [
      [
        'Open the cutter and add your file',
        'Visit Free MP3 Cutter and load MP3, WAV, M4A, FLAC, or another supported format from your device. Wait for the waveform to render; long lossless files may take a minute.',
      ],
      [
        'Open Manual Editor',
        'Use Manual Editor mode so one continuous range can be trimmed and exported as a single file.',
      ],
      [
        'Zoom to the beginning',
        'Scroll to the start of the waveform and zoom in. Silence looks like a low, flat line; speech and music show taller, denser peaks. Drag the left handle to the first clear onset—right before the first syllable or downbeat.',
      ],
      [
        'Zoom to the ending',
        'Move to the end of the track and repeat. Place the right handle where sound actually stops, before room tone or file padding. Preview playback; you should not hear truncated reverb you still want—if you do, nudge the handle slightly outward.',
      ],
      [
        'Fine-tune with keyboard nudges',
        'Use the editor’s seek step controls or typed timestamps for frame-accurate tweaks. A difference of 50–200 ms is often audible on voice intros.',
      ],
      [
        'Export the tightened file',
        'Export as MP3 (default) or keep your workflow on WAV if you re-import elsewhere. Download saves a new file; your original recording stays unchanged on disk.',
      ],
    ],
    sections: [
      {
        h2: 'Silence at the start vs. the end',
        paragraphs: [
          'Intro silence usually comes from hitting record early or from export padding in a DAW. Tail silence may be automatic fade tails, applause dying out, or Bluetooth recording delay. Trim each side independently: a tight start hook listeners immediately, while trimming only the tail preserves a natural breath before the first word.',
        ],
      },
      {
        h2: 'Voice memos and interviews',
        paragraphs: [
          'Phone memos combine both problems: half a second before you speak and several seconds after you tap stop. Zoom until you see the talker waveform separate from the baseline, cut close without clipping consonants, and export a smaller MP3 that is easier to email or transcribe.',
        ],
      },
      {
        h2: 'Music tracks with fade-ins',
        paragraphs: [
          'Do not confuse a written fade-in with silence. If the artist ramps up slowly, keep that artistic fade—only remove truly empty digital silence. Listen once at low volume; if you still hear room noise, trim closer to the first note.',
        ],
      },
      {
        h2: 'When to use split mode instead',
        paragraphs: [
          'If silence appears between multiple chapters in one long file, Manual Editor exports one continuous piece. For many internal sections, Timestamp Finder or Equal Split may be faster. For simple “chop dead air on both ends,” Manual Editor is the right choice.',
        ],
      },
      {
        h2: 'Privacy for sensitive recordings',
        paragraphs: [
          'Medical dictation, legal notes, and classroom recordings stay on your machine because decoding never leaves the tab. Close the browser when finished if you are on a shared computer.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does Free MP3 Cutter remove silence automatically?',
        a: 'No automatic silence stripper is built in. You choose exact boundaries on the waveform, which gives you control over breaths, fades, and applause.',
      },
      {
        q: 'Can I trim silence from WAV or FLAC?',
        a: 'Yes. Open large lossless files if your device has enough RAM; exports often go to MP3 for a smaller shareable file.',
      },
      {
        q: 'Will trimming affect loudness?',
        a: 'Only the length changes unless you adjust per-clip gain. Normalize in your DAW if you need broadcast loudness after trimming.',
      },
      {
        q: 'Can I remove silence in the middle of a file?',
        a: 'This workflow targets leading and trailing silence. For a gap in the middle, cut two clips and join them in a multi-track editor, or split the file into segments with Timestamp Finder.',
      },
      {
        q: 'Is my audio uploaded?',
        a: 'No. Processing uses FFmpeg WebAssembly locally in your browser.',
      },
    ],
  },
]

/** Short labels for nav / hub lists */
export const GUIDE_LINKS = [
  { href: '/how-to-cut-an-mp3-in-the-browser', label: 'How to cut an MP3 in the browser' },
  { href: '/cut-wav', label: 'Cut WAV files online' },
  { href: '/cut-m4a', label: 'Cut M4A files online' },
  { href: '/how-to-make-a-ringtone-from-an-mp3/', label: 'Make a ringtone from an MP3' },
  { href: '/how-to-trim-the-silence-from-an-audio-file/', label: 'Trim silence from an audio file' },
]