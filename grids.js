// Grounded technical notes for each project from Karan Bhatt's resume.
const notebook = {
  campus: {
    label: 'System notes',
    notes: [
      [
        'Client',
        'Responsive Flutter interface for daily campus use.',
        'Framework',
        'Built with Flutter and Dart to deliver one cohesive mobile experience across core social flows.',
        'Experience',
        'Includes secure authentication, profile management, social posts, friend requests, chat, voice calling, and mini-games.',
      ],
      [
        'Backend',
        'Structured RESTful APIs backed by MySQL.',
        'Transport',
        'Node.js and Express.js expose clean endpoints for accounts, posts, and relational friend-request state.',
        'Persistence',
        'MySQL stores structured campus data with reliable relational queries and integrity.',
      ],
      [
        'Real-Time',
        'Firebase powering live auth and messaging.',
        'Communication',
        'Firebase services integrate directly with the Flutter app for authentication and real-time communication.',
        'Deployment',
        'Developed and deployed end-to-end as a complete full-stack mobile application in 2025.',
      ],
    ],
  },
  diarization: {
    label: 'Model notes',
    wide: true,
    notes: [
      [
        'Objective',
        'Separate two-speaker dialogue into isolated tracks.',
        'Input',
        'Takes single mixed audio conversations where two people speak sequentially or overlap.',
        'Output',
        'Produces individual audio streams corresponding to each identified speaker.',
      ],
      [
        'Architecture',
        'Built with Python and PyTorch.',
        'Technique',
        'Applies deep learning speaker diarization techniques to differentiate vocal characteristics across time.',
        'Focus',
        'Balances accurate speaker identification with clean speech separation.',
      ],
      [
        'Use Cases',
        'Foundation for clearer conversational audio.',
        'Analysis',
        'Individual streams simplify downstream tasks like transcription, indexing, and dialogue review.',
        'Iteration',
        'PyTorch tensor workflows allow modular experimentation with separation stages.',
      ],
    ],
  },
  exoplanet: {
    label: 'Pipeline notes',
    notes: [
      [
        'Dataset',
        'Built on NASA TESS light-curve data.',
        'Signal',
        'Tracks stellar brightness variations over time to detect faint periodic dips from transiting planets.',
        'Tooling',
        'Astropy and Lightkurve handle astronomical data formats and time-series manipulation cleanly.',
      ],
      [
        'Features',
        'Preprocessing before classification.',
        'Preparation',
        'NumPy and Pandas clean observations and structure numerical inputs for modeling.',
        'Extraction',
        'Derives informative features highlighting transit-like dips in noisy flux series.',
      ],
      [
        'Modeling',
        'Trained Scikit-learn classification models.',
        'Detection',
        'Scores candidate light curves to surface potential exoplanet transit signals.',
        'Goal',
        'Brings reproducible machine learning workflows to open space-telescope observations.',
      ],
    ],
  },
  signify: {
    label: 'Pipeline notes',
    notes: [
      [
        'Problem',
        'Improving accessibility for hearing-impaired users.',
        'Motivation',
        'Bridges everyday spoken language with visual sign language representations.',
        'Design',
        'Prioritizes clarity and direct visual feedback so translated output is easy to follow.',
      ],
      [
        'Recognition',
        'Speech input mapped via deep learning.',
        'Processing',
        'Uses speech recognition paired with TensorFlow deep learning techniques for translation.',
        'Timing',
        'Structured for real-time translation rather than offline batch processing.',
      ],
      [
        'Rendering',
        'Visual sign output powered by OpenCV.',
        'Integration',
        'Python ties together audio handling, model inference, and OpenCV visual display.',
        'Extensibility',
        'Modular stages make it straightforward to expand phrase coverage over time.',
      ],
    ],
  },
}

function designNotes(p, metadata) {
  const { notes, label, wide } = notebook[p.id]
  if (p.id === 'campus') {
    return metadata
  }
  return `<section class="notebook ${wide ? 'panorama' : 'rail'}" data-notes aria-label="${p.fullTitle} technical notes">
   ${metadata}
   <div class="note-layout">
    <div class="note-margin">
     <h2 class="folio">${label}</h2>
     <div class="note-tabs" role="tablist" aria-label="${label}" aria-orientation="${compactNotes.matches ? 'horizontal' : 'vertical'}">
     ${notes
       .map(
         (
           [name],
           i,
         ) => `<button type="button" id="tab-${i}" role="tab" data-note="${i}" aria-selected="${!i}" aria-controls="note-${i}" tabindex="${i ? -1 : 0}">
       <span>${name}</span>${arr}
      </button>`,
       )
       .join('')}
     </div>
    </div>
    <div class="note-pages">
     ${notes
       .map(
         (
           [, line, title, body, sub, detail],
           i,
         ) => `<div class="note-page" role="tabpanel" id="note-${i}" aria-labelledby="tab-${i}" tabindex="0" ${i ? 'inert' : ''}>
      <h3>${line}</h3>
      <div class="note-copy">
       <div><h4 class="folio">${title}</h4><p>${body}</p></div>
       <div><h4 class="folio">${sub}</h4><p>${detail}</p></div>
      </div>
     </div>`,
       )
       .join('')}
    </div>
   </div>
  </section>`
}

const fieldbook = {
  campus: {
    label: 'Feature modules',
    title: 'Inside the app',
    frames: [
      [
        'Real-Time Chat & Calls',
        'Firebase',
        'Two-way message stream and voice calling waveform panel.',
        'Supports live messaging, friend requests, and voice calling so students stay connected inside one campus workspace.',
      ],
      [
        'RESTful API & Schema',
        'Node + MySQL',
        'Structured API endpoints connecting client requests to MySQL tables.',
        'Node.js and Express.js handle profile updates, posts, and relational data backed by MySQL.',
      ],
      [
        'Posts & Mini-Games',
        'Flutter UI',
        'Clean mobile interface cards representing campus feed and mini-games.',
        'A responsive Flutter interface brings feeds, profile management, and interactive mini-games together seamlessly.',
      ],
    ],
  },
  diarization: {
    label: 'System stages',
    title: 'From mix to tracks',
    frames: [
      [
        'Mixed Conversation',
        'Input Audio',
        'Combined two-speaker waveform diagram.',
        'Captures both voices overlapped within a single conversational recording before separation.',
      ],
      [
        'Speaker Identification',
        'PyTorch Model',
        'Embedding cluster separation diagram for two speakers.',
        'Diarization techniques group acoustic features to identify speaker identity across the conversation.',
      ],
      [
        'Isolated Streams',
        'Output Audio',
        'Two clean separated waveforms stacked vertically.',
        'Exports distinct audio streams for each speaker for clearer playback and analysis.',
      ],
    ],
  },
  exoplanet: {
    label: 'Detection steps',
    title: 'Inside the ML pipeline',
    frames: [
      [
        'TESS Light Curves',
        'Astropy',
        'Stellar brightness flux time series.',
        'Ingests raw light-curve data collected by NASA TESS to track flux changes over time.',
      ],
      [
        'Feature Extraction',
        'Lightkurve + Pandas',
        'Preprocessed curve highlighting candidate dip window.',
        'Cleans noise and extracts key statistical and transit features using Lightkurve, NumPy, and Pandas.',
      ],
      [
        'Transit Classifier',
        'Scikit-learn',
        'Binary classification decision boundary schematic.',
        'Trains classification models to flag curves that exhibit potential exoplanet transit signals.',
      ],
    ],
  },
  signify: {
    label: 'Translation stages',
    title: 'Speech to visual cue',
    frames: [
      [
        'Speech Recognition',
        'Audio In',
        'Microphone soundwave converting to text tokens.',
        'Captures spoken language and transcribes it into clean word sequences for real-time lookup.',
      ],
      [
        'Deep Learning Layer',
        'TensorFlow',
        'Neural sequence mapping diagram.',
        'Uses deep learning techniques in TensorFlow to map recognized language into sign representations.',
      ],
      [
        'Visual Display',
        'OpenCV',
        'Stylized geometric hand-sign output frame.',
        'Renders accessible visual sign language representations tailored for hearing-impaired users.',
      ],
    ],
  },
}

function fieldNotes(p) {
  const { title, label, frames } = fieldbook[p.id]
  if (p.id === 'campus') {
    return `<div class="scroll-runway vibeu-modules-runway" data-scroll-runway="modules">
     <div class="sticky-stage">
      <section class="fieldbook vibeu-scroll-modules" data-notes data-active-step="0" aria-label="${title}">
       <span class="field-label folio">${label} · <em data-step-num>01</em> / 0${frames.length}</span>
       <h2>${title}</h2>
       <div class="field-shots" role="group" aria-label="Select a module">
       ${frames.map(([name, , alt], i) => `<button type="button" data-note="${i}" aria-label="Inspect ${name.toLowerCase()}" aria-pressed="${!i}" aria-controls="field-details" class="${i === 0 ? 'is-active-panel' : ''}">${moduleTileSvg(p.id, i, alt)}</button>`).join('')}
       </div>
       <div class="field-rows" role="group" aria-label="Select a detail">
       ${frames
         .map(
           ([name, place], i) => `<button type="button" data-note="${i}" aria-pressed="${!i}" aria-controls="field-details">
        <span>${name}</span><span>${place}</span>${arr}
        </button>`,
         )
         .join('')}
       </div>
       <div class="field-details" id="field-details" aria-live="polite" aria-atomic="true">
         ${frames.map(([name, , , note], i) => `<div class="field-caption${i === 0 ? ' is-active-panel' : ''}" ${i ? 'inert' : ''}><h3>${name}</h3><p>${note}</p></div>`).join('')}
       </div>
       <div class="modules-progress" aria-hidden="true"><i></i></div>
      </section>
     </div>
    </div>`
  }
  return `<section class="fieldbook" data-notes aria-label="${title}">
   <span class="field-label folio">${label}</span>
   <h2>${title}</h2>
   <div class="field-shots" role="group" aria-label="Select a module">
   ${frames.map(([name, , alt], i) => `<button type="button" data-note="${i}" aria-label="Inspect ${name.toLowerCase()}" aria-pressed="${!i}" aria-controls="field-details">${moduleTileSvg(p.id, i, alt)}</button>`).join('')}
   </div>
   <div class="field-rows" role="group" aria-label="Select a detail">
   ${frames
     .map(
       (
         [name, place],
         i,
       ) => `<button type="button" data-note="${i}" aria-pressed="${!i}" aria-controls="field-details">
    <span>${name}</span><span>${place}</span>${arr}
    </button>`,
     )
     .join('')}
   </div>
   <div class="field-details" id="field-details" aria-live="polite" aria-atomic="true">
     ${frames.map(([name, , , note], i) => `<div class="field-caption" ${i ? 'inert' : ''}><h3>${name}</h3><p>${note}</p></div>`).join('')}
   </div>
 </section>`
}

function setActiveNoteStep(area, index, animate = true) {
  if (!area) return
  if (Number(area.dataset.activeStep) === index && area.querySelector('.is-active-panel')) return
  area.dataset.activeStep = String(index)
  const stepReadout = area.querySelector('[data-step-num]')
  if (stepReadout) stepReadout.textContent = '0' + (index + 1)
  for (const control of area.querySelectorAll('[data-note]')) {
    const active = Number(control.dataset.note) === index
    const tab = control.getAttribute('role') === 'tab'
    control.setAttribute(tab ? 'aria-selected' : 'aria-pressed', active)
    if (tab) control.tabIndex = active ? 0 : -1
    if (control.closest('.field-shots')) control.classList.toggle('is-active-panel', active)
  }
  const pages = area.querySelectorAll('.note-page,.field-caption')
  pages.forEach((p, i) => {
    const active = i === index
    p.inert = !active
    p.classList.toggle('is-active-panel', active)
  })
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const active = pages[index]
    if (active) {
      active.getAnimations().forEach((anim) => anim.cancel())
      active.animate(
        [
          { opacity: 0.15, transform: 'translate3d(0, 26px, -24px) rotateX(6deg)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) rotateX(0deg)' },
        ],
        { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' },
      )
    }
  }
}

function chooseNote(button) {
  const area = button.closest('[data-notes]')
  const index = Number(button.dataset.note)
  const runway = button.closest('[data-scroll-runway]')
  if (runway && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const count = area.querySelectorAll('.note-page, .field-caption').length || 3
    const rect = runway.getBoundingClientRect()
    const totalScroll = Math.max(0, runway.offsetHeight - innerHeight)
    if (totalScroll > 40) {
      const targetProgress = (index + 0.35) / count
      const targetY = scrollY + rect.top + totalScroll * targetProgress
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }
  if (button.matches('[aria-pressed="true"],[aria-selected="true"]')) return
  setActiveNoteStep(area, index, true)
}
document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-note]')
  if (button) chooseNote(button)
})
document.addEventListener('keydown', (event) => {
  const button = event.target.closest('button[data-note]')
  if (!button || event.altKey || event.metaKey || event.ctrlKey) return
  const group = button.parentElement
  const buttons = Array.from(group.querySelectorAll('button'))
  const current = buttons.indexOf(button)
  const keys = {
    Home: 0,
    End: buttons.length - 1,
    ArrowRight: current + 1,
    ArrowLeft: current - 1,
    ArrowUp: current - 1,
    ArrowDown: current + 1,
  }
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  const next = buttons[(keys[event.key] + buttons.length) % buttons.length]
  next.focus({ preventScroll: true })
  chooseNote(next)
  const bounds = next.getBoundingClientRect()
  if (bounds.top < 70 || bounds.bottom > innerHeight - 4) next.scrollIntoView({ block: 'nearest' })
})

const compactNotes = matchMedia('(max-width:700px)')
compactNotes.addEventListener('change', (e) =>
  document
    .querySelector('.note-tabs')
    ?.setAttribute('aria-orientation', e.matches ? 'horizontal' : 'vertical'),
)
