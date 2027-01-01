const email = profile.email
const main = document.querySelector('main')
const viewer = document.querySelector('dialog')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const total = projects.length
const num = (n) => String(n).padStart(2, '0')
const arr =
  '<svg class="arr" viewBox="0 0 42 27" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M0 13.5H39M26 1l13 12.5L26 26"/></svg>'
const grid =
  '<svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor" aria-hidden="true"><path d="M0 0h7v7H0zM10 0h7v7h-7zM0 10h7v7H0zM10 10h7v7h-7z"/></svg>'
const footer = `<footer><a href="#index">${grid} See index</a><a href="#contact">Send a note <span class="up"></span></a></footer>`
let current = 0,
  page,
  transition

const pauseIcon =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>'
const playIcon =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.4L13.2 8 4 13.6z"/></svg>'

const AUTO_MS = 4500
let autoEnabled = !reduced.matches
let autoTimer = 0
let autoStart = 0
let autoRemaining = AUTO_MS
let autoHovered = false

function isAutoBlocked() {
  return (
    !autoEnabled ||
    page !== 'work' ||
    reduced.matches ||
    document.hidden ||
    viewer.open ||
    autoHovered ||
    document.body.classList.contains('is-intro-active') ||
    document.body.classList.contains('is-intro-leaving') ||
    scrollY > innerHeight * 0.72
  )
}

function syncAutoUI() {
  const gallery = main.querySelector('.gallery')
  if (!gallery) return
  gallery.dataset.autoOff = autoEnabled && !reduced.matches ? 'false' : 'true'
  gallery.dataset.autoplay = isAutoBlocked() ? 'paused' : 'running'
  const btn = gallery.querySelector('[data-autoplay]')
  if (btn) {
    btn.setAttribute('aria-pressed', String(!autoEnabled))
    btn.setAttribute('aria-label', autoEnabled ? 'Pause automatic slider' : 'Play automatic slider')
    btn.innerHTML = autoEnabled ? pauseIcon : playIcon
  }
}

function stopAutoTimer() {
  if (!autoTimer) return
  clearTimeout(autoTimer)
  autoTimer = 0
}

function restartThumbBar() {
  main.querySelectorAll('.thumb').forEach((el) => el.classList.remove('is-counting'))
  const activeThumb = main.querySelector('.thumb[aria-pressed="true"]')
  if (!activeThumb) return
  void activeThumb.offsetWidth
  activeThumb.classList.add('is-counting')
}

function pauseAuto() {
  if (autoTimer) {
    clearTimeout(autoTimer)
    autoTimer = 0
    autoRemaining = Math.max(250, autoRemaining - (performance.now() - autoStart))
  }
  syncAutoUI()
}

function startAuto(reset = false) {
  stopAutoTimer()
  if (reset) {
    autoRemaining = AUTO_MS
    restartThumbBar()
  }
  syncAutoUI()
  if (isAutoBlocked()) return
  autoStart = performance.now()
  autoTimer = setTimeout(() => {
    autoTimer = 0
    if (isAutoBlocked()) {
      syncAutoUI()
      return
    }
    select(current + 1, 1)
  }, autoRemaining)
}

function work() {
  return `<section class="gallery" aria-label="Featured projects" aria-roledescription="carousel" data-autoplay="paused" data-auto-off="${autoEnabled ? 'false' : 'true'}">
    <a class="slide"></a>
    <div class="controls">
      <div class="left-controls"><a class="index-link" href="#index">${grid} Archive</a><button data-more>Explore ↓</button></div>
      <div class="film">
        <button aria-label="Prior project" data-dir="-1">${arr}</button>
        ${projects.map((p, i) => `<button class="thumb" aria-label="Open ${p.title}" data-pos="${i}"><img src="${thumbUri(p.id)}" alt=""></button>`).join('')}
        <button aria-label="Following project" data-dir="1">${arr}</button>
      </div>
      <div class="count"><button type="button" class="auto-toggle" data-autoplay aria-label="${autoEnabled ? 'Pause automatic slider' : 'Play automatic slider'}" aria-pressed="${!autoEnabled}">${autoEnabled ? pauseIcon : playIcon}</button><span></span><i></i>${num(total)}</div>
    </div>
    <span class="sr" role="status"></span>
  </section>${homeSpreads()}`
}

function select(pos, dir = 1) {
  current = (pos + total) % total
  const p = projects[current]
  const slide = main.querySelector('.slide')
  history.replaceState({ ...history.state, current }, '')
  const previous = slide.querySelector('.cover')
  slide.href = '#case/' + p.id
  slide.classList.toggle('reverse', dir < 0)
  slide.innerHTML = `<div class="frame"><img class="cover" src="${posterUri(p.id)}" alt="${p.alt}" fetchpriority="high"></div>
    <h1>${lettering(p.title)}</h1>
    <div class="meta"><span>${p.role}<br>${p.year}${p.liveUrl ? ' <span class="hero-live-badge"><i class="live-beacon" aria-hidden="true"></i>Live App</span>' : ''}</span>
    <span class="action">View case study <span class="up"></span></span></div>`
  if (previous && !reduced.matches) {
    previous.removeAttribute('class')
    previous.alt = ''
    const frame = slide.querySelector('.frame')
    frame.prepend(previous)
    frame.classList.add('changing')
    frame
      .querySelector('.cover')
      .addEventListener('animationend', () => previous.remove(), { once: true })
  }
  main.querySelectorAll('.thumb').forEach((el, i) => el.setAttribute('aria-pressed', i === current))
  main.querySelector('.count span').textContent = num(current + 1)
  main.querySelector('.count i').style.setProperty('--fill', (current + 1) / total)
  main.querySelector('.gallery [role=status]').textContent =
    p.fullTitle + ' — ' + (current + 1) + ' of ' + total
  restartThumbBar()
  startAuto(true)
}

function indexPage() {
  return `<section class="archive"><div class="index-top"><h1>Selected projects (${num(total)})</h1><a href="#work">Showcase ${arr}</a></div>
    ${projects
      .map(
        (p, i) => `<a href="#case/${p.id}" style="--i:${i}" class="row">
    <span>${num(i + 1)}</span><img src="${thumbUri(p.id)}" alt=""><h2>${p.title}</h2>
    <span class="role">${p.role}<br><small class="row-tech">${p.media}</small></span><span>${p.year}</span><span class="up"></span></a>`,
      )
      .join('')}
    </section>`
}

let touch
main.addEventListener(
  'touchstart',
  (e) => {
    touch = e.touches.length === 1 && e.target.closest('.slide') ? e.touches[0] : null
  },
  { passive: true },
)
main.addEventListener(
  'touchend',
  (e) => {
    if (!touch || page !== 'work') return
    const dx = touch.clientX - e.changedTouches[0].clientX
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(touch.clientY - e.changedTouches[0].clientY)) {
      if (e.cancelable) e.preventDefault()
      select(current + Math.sign(dx), Math.sign(dx))
    }
    touch = null
  },
  { passive: false },
)

function clock() {
  const time = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  })
  document.querySelector('time').textContent = time + ' IST'
  const [h, m] = time.match(/\d+/g).map(Number)
  const hands = document.querySelector('.clock').style
  hands.setProperty('--h', h * 30 + m / 2 + 'deg')
  hands.setProperty('--m', m * 6 + 'deg')
}
clock()
const clockTimer = setInterval(clock, 10000)
window.addEventListener('pagehide', () => {
  clearInterval(clockTimer)
  stopAutoTimer()
  teardownDeviceShowcase()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseAuto()
  else startAuto(false)
})

if (!reduced.matches) document.documentElement.classList.add('js-reveal')

const progressBar = document.getElementById('scroll-progress')
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const normCenter = (rect) => {
  const vh = innerHeight || 1
  return Math.max(-1.2, Math.min(1.2, (rect.top + rect.height * 0.5 - vh * 0.5) / vh))
}

const entrances = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      entrances.unobserve(target)
      target.classList.add('is-visible')
    }
  },
  { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
)

function assignStagger() {
  const parents = new Map()
  main.querySelectorAll('[data-enter]').forEach((el) => {
    if (reduced.matches) {
      el.classList.add('is-visible')
      return
    }
    const p = el.parentElement
    const idx = parents.get(p) || 0
    parents.set(p, idx + 1)
    el.style.setProperty('--stagger', Math.min(idx * 75, 420) + 'ms')
    el.classList.remove('is-visible')
  })
}

function updateScrollFX() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight)
  const ratio = clamp01(scrollY / maxScroll)
  if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`
  if (reduced.matches) return

  // Guarantee elements already inside or passed by the viewport always reveal
  main.querySelectorAll('[data-enter]:not(.is-visible)').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight * 0.96) {
      entrances.unobserve(el)
      el.classList.add('is-visible')
    }
  })

  // 1. Hero Carousel 3D tilt-back & lettering parallax on Home
  if (page === 'work') {
    const gallery = main.querySelector('.gallery')
    if (gallery) {
      const gh = gallery.offsetHeight || innerHeight
      const p = clamp01(scrollY / (gh * 0.95))
      const slide = gallery.querySelector('.slide')
      const title = gallery.querySelector('.slide h1')
      const frame = gallery.querySelector('.frame')
      if (slide) {
        slide.style.transform = `translate3d(0, ${(p * 92).toFixed(1)}px, ${(-p * 120).toFixed(1)}px) rotateX(${(p * 9).toFixed(2)}deg) scale(${(1 - p * 0.08).toFixed(3)})`
        slide.style.opacity = (1 - p * 0.58).toFixed(3)
      }
      if (title) {
        title.style.transform = `translate3d(0, ${(-p * 48).toFixed(1)}px, 60px)`
      }
      if (frame) {
        frame.style.transform = `scale(${(1 + p * 0.06).toFixed(3)})`
      }
    }

    // 2. Intro poster 3D float + spinning code emblem
    const snap = main.querySelector('.start .snapshot')
    if (snap && !snap.classList.contains('is-tilting')) {
      const d = normCenter(snap.getBoundingClientRect())
      snap.style.transform = `translate3d(0, ${(d * 42).toFixed(1)}px, 0) rotate(${(4 + d * 5).toFixed(2)}deg) rotateX(${(-d * 10).toFixed(2)}deg) rotateY(${(d * 7).toFixed(2)}deg)`
      const badge = snap.querySelector('.flower')
      if (badge) badge.style.transform = `rotate(${(scrollY * 0.14).toFixed(1)}deg)`
    }

    // 3. Staggered "In Code" subtle depth drift without cropping poster edges
    main.querySelectorAll('.print').forEach((card) => {
      if (card.classList.contains('is-tilting') || !card.classList.contains('is-visible')) return
      const rect = card.getBoundingClientRect()
      if (rect.bottom < -120 || rect.top > innerHeight + 120) return
      const d = normCenter(rect)
      card.style.transform = `translate3d(0, ${(d * 20).toFixed(1)}px, 0) rotateX(${(-d * 3.5).toFixed(2)}deg)`
    })

    // 4. Milestones 3D card deck fan spread
    const stack = main.querySelector('.folder .stack')
    if (stack) {
      const d = normCenter(stack.getBoundingClientRect())
      stack.style.transform = `translate3d(0, ${(d * 34).toFixed(1)}px, 0) rotateX(${(-d * 9).toFixed(2)}deg) rotateY(${(-d * 6).toFixed(2)}deg)`
    }
  }

  // 5. About portrait monogram depth + rotating sticker
  if (page === 'about') {
    const portrait = main.querySelector('.about .portrait')
    if (portrait && !portrait.classList.contains('is-tilting')) {
      const d = normCenter(portrait.getBoundingClientRect())
      portrait.style.transform = `translate3d(0, ${(d * 36).toFixed(1)}px, 0) rotateX(${(-d * 8).toFixed(2)}deg) rotateY(${(d * 6).toFixed(2)}deg)`
      const sticker = portrait.querySelector('.sticker')
      if (sticker) sticker.style.transform = `rotate(${(14 + scrollY * 0.12).toFixed(1)}deg)`
    }
  }

  // 6. Case study hero visual subtle 3D settle + VibeU scroll-controlled stages
  if (page === 'case') {
    const mobile = innerWidth <= 780
    const outcome = main.querySelector('.study .outcome')
    if (outcome) {
      const p = clamp01(scrollY / Math.max(1, innerHeight * 0.85))
      outcome.style.transform = `translate3d(0, ${(p * 38).toFixed(1)}px, ${(-p * 55).toFixed(1)}px) rotateX(${(p * 6).toFixed(2)}deg) scale(${(1 - p * 0.035).toFixed(3)})`
    }
    const quote = main.querySelector('.double-beat')
    if (quote) {
      const rect = quote.getBoundingClientRect()
      if (rect.bottom > -80 && rect.top < innerHeight + 80) {
        const d = normCenter(rect)
        quote.style.transform = `translate3d(${(-d * 26).toFixed(1)}px, 0, 0)`
      }
    }

    // 6a. VibeU System Notes runway (Client -> Backend -> Real-Time)
    const notesRunway = main.querySelector('.vibeu-notes-runway')
    if (notesRunway && !mobile) {
      const notesArea = notesRunway.querySelector('.vibeu-scroll-notes')
      const totalScroll = Math.max(1, notesRunway.offsetHeight - innerHeight)
      const p = clamp01(-notesRunway.getBoundingClientRect().top / totalScroll)
      if (notesArea) {
        notesArea.style.setProperty('--p', p.toFixed(4))
        const panels = notesArea.querySelectorAll('.note-page')
        const count = panels.length || 3
        const idx = Math.min(count - 1, Math.floor(p * count))
        setActiveNoteStep(notesArea, idx, true)
        const local = p * count - idx
        const activePanel = panels[idx]
        if (activePanel) activePanel.style.setProperty('--ny', `${((0.5 - local) * 18).toFixed(1)}px`)
        const readout = notesArea.querySelector('[data-step-num]')
        if (readout) readout.textContent = '0' + (idx + 1)
      }
    }

    // 6b. VibeU Core System Layers runway (one-by-one reveal)
    const layersRunway = main.querySelector('.vibeu-layers-runway')
    if (layersRunway) {
      const layersArea = layersRunway.querySelector('.vibeu-scroll-layers')
      const cards = layersRunway.querySelectorAll('.layer-card')
      if (mobile) {
        cards.forEach((card) => card.classList.add('is-revealed'))
      } else if (layersArea) {
        const totalScroll = Math.max(1, layersRunway.offsetHeight - innerHeight)
        const p = clamp01(-layersRunway.getBoundingClientRect().top / totalScroll)
        layersArea.style.setProperty('--p', p.toFixed(4))
        const count = cards.length || 3
        const idx = Math.min(count - 1, Math.floor(p * count))
        const readout = layersArea.querySelector('[data-layer-num]')
        if (readout) readout.textContent = '0' + (idx + 1)
        cards.forEach((card, i) => {
          card.classList.toggle('is-revealed', i === 0 || p >= i * 0.3)
          card.classList.toggle('is-active-layer', i === idx)
        })
      }
    }

    // 6c. VibeU Feature Modules runway (Inside the app spotlight)
    const modulesRunway = main.querySelector('.vibeu-modules-runway')
    if (modulesRunway && !mobile) {
      const modArea = modulesRunway.querySelector('.vibeu-scroll-modules')
      const totalScroll = Math.max(1, modulesRunway.offsetHeight - innerHeight)
      const p = clamp01(-modulesRunway.getBoundingClientRect().top / totalScroll)
      if (modArea) {
        modArea.style.setProperty('--p', p.toFixed(4))
        const count = modArea.querySelectorAll('.field-caption').length || 3
        const idx = Math.min(count - 1, Math.floor(p * count))
        setActiveNoteStep(modArea, idx, true)
      }
    }

    // 6d. Interactive diagram subtle 3D scroll settle
    const lab = main.querySelector('.study .lab')
    if (lab) {
      if (mobile) {
        lab.style.transform = ''
      } else {
        const rect = lab.getBoundingClientRect()
        if (rect.bottom > -120 && rect.top < innerHeight + 120) {
          const d = normCenter(rect)
          const tilt = Math.max(-4.5, Math.min(4.5, -d * 5.2))
          const scale = 1 - Math.min(0.035, Math.abs(d) * 0.03)
          lab.style.transform = `perspective(1400px) translate3d(0, ${(d * 20).toFixed(1)}px, 0) rotateX(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        }
      }
    }

    // 6e. VibeU stack chips & highlights sequential scroll cascade
    const stackSpread = main.querySelector('.vibeu-scroll-stack')
    if (stackSpread) {
      const chips = stackSpread.querySelectorAll('.tech-chip')
      const bullets = stackSpread.querySelectorAll('.resume-bullets li')
      if (mobile) {
        chips.forEach((chip) => chip.classList.add('is-lit'))
        bullets.forEach((item) => item.classList.add('is-lit'))
      } else {
        const rect = stackSpread.getBoundingClientRect()
        const sp = clamp01((innerHeight * 0.92 - rect.top) / (innerHeight * 0.68 + rect.height * 0.25))
        chips.forEach((chip, i) => {
          chip.classList.toggle('is-lit', sp >= (i / Math.max(1, chips.length + 1)) * 0.72)
        })
        bullets.forEach((item, i) => {
          item.classList.toggle('is-lit', sp >= 0.34 + i * 0.16)
        })
      }
    }
  }

  // 7. Giant footer "Say hello!" kinetic horizontal drift
  const hello = main.querySelector('.invite .hello')
  if (hello) {
    const rect = hello.getBoundingClientRect()
    if (rect.bottom > -80 && rect.top < innerHeight + 80) {
      const d = normCenter(rect)
      hello.style.transform = `translate3d(${(d * -24).toFixed(1)}px, 0, 0) scale(${(1 - Math.abs(d) * 0.04).toFixed(3)})`
    }
  }
}

// Smooth interactive 3D tilt for fine-pointer devices
const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
const tiltSelector = '.print, .skill-card, .ach-item, .handle-tile, .snapshot, .portrait, .postcard'
if (finePointer.matches && !reduced.matches) {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest(tiltSelector)
    if (!card) return
    const rect = card.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 9
    const ry = (px - 0.5) * 11
    card.classList.add('tilt-card', 'is-tilting')
    card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
    card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
    card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(10px)`
  })
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest(tiltSelector)
    if (!card || card.contains(e.relatedTarget)) return
    card.classList.remove('is-tilting')
    card.style.transform = ''
    requestAnimationFrame(updateScrollFX)
  })
}

let unsent
let photos = [],
  position = 0,
  sign = 0,
  stampIdx = 0,
  chapters = []
function showPhoto(i) {
  position = (i + photos.length) % photos.length
  const source = photos[position]
  const image = viewer.querySelector('img')
  image.src = source.querySelector('img').src
  image.alt = source.querySelector('img').alt
  viewer.querySelector('[role=status]').textContent = source.dataset.photoName
  viewer.querySelector('.zoom-count').textContent =
    page === 'case' ? projects[current].fullTitle : num(position + 1) + ' / ' + num(photos.length)
  if (!viewer.open) viewer.showModal()
  else if (!reduced.matches) image.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 240 })
}
function moveTo(target) {
  target?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' })
}
function updateChapters() {
  if (!chapters.length) return
  const active = Math.max(
    0,
    chapters.findLastIndex((el) => el.getBoundingClientRect().top <= innerHeight * 0.31),
  )
  main
    .querySelectorAll('[data-chapter]')
    .forEach((btn, i) => btn.setAttribute('aria-pressed', i === active))
}
let lastHash,
  saving,
  lastSaved = 0
window.addEventListener(
  'scroll',
  () => {
    if (saving || lastHash !== location.hash) return
    saving = requestAnimationFrame(() => {
      saving = 0
      if (lastHash !== location.hash) return
      updateChapters()
      updateScrollFX()
      if (page === 'work') {
        if (scrollY > innerHeight * 0.72) pauseAuto()
        else if (!autoTimer && !isAutoBlocked()) startAuto(false)
      }
      if (history.state?.y !== scrollY && performance.now() - lastSaved > 500) {
        lastSaved = performance.now()
        history.replaceState({ ...history.state, y: scrollY }, '')
      }
    })
  },
  { passive: true },
)
window.addEventListener('resize', () => requestAnimationFrame(updateScrollFX), { passive: true })

function setPageColors(project) {
  const surface = project?.surface ?? (page === 'work' || page === 'index' ? '#000000' : '#10100f')
  const color = project?.color ?? (page === 'work' ? '#ffffff' : '#fff2a9')
  const root = document.documentElement
  root.style.setProperty('--surface', surface)
  root.style.setProperty('--color', color)
  document.querySelector('meta[name="theme-color"]').content = surface
  const icon = document.querySelector('.brand img')
  if (!project && page !== 'work') {
    icon.src = 'mark.svg'
    return
  }
  icon.src = markSvg(color, surface)
}

const sectionAliases = new Set(['skills', 'education', 'achievements', 'profiles'])
function normalizeRoute(hash) {
  const clean = (hash || '').replace(/^#\/?/, '').replace(/\/+$/, '').trim().toLowerCase()
  if (!clean || clean === 'home' || clean === 'top' || clean === 'showcase') {
    return { route: 'work', jumpSection: undefined, canonical: '#work' }
  }
  if (clean === 'projects' || clean === 'archive') {
    return { route: 'index', jumpSection: undefined, canonical: '#index' }
  }
  if (clean === 'profile' || clean === 'resume') {
    return { route: 'about', jumpSection: undefined, canonical: '#about' }
  }
  if (clean === 'case/vibeu' || clean === 'vibeu') {
    return { route: 'case/campus', jumpSection: undefined, canonical: '#case/campus' }
  }
  if (sectionAliases.has(clean)) {
    return { route: 'about', jumpSection: clean, canonical: '#about' }
  }
  return { route: clean, jumpSection: undefined, canonical: '#' + clean }
}

function render(initial = false) {
  entrances.disconnect()
  teardownDeviceShowcase()
  viewer.close()
  lastHash = location.hash
  const parsed = normalizeRoute(lastHash)
  let route = parsed.route
  let idx = projects.findIndex((p) => route === 'case/' + p.id)
  let forcedJump = parsed.jumpSection
  const known = idx >= 0 || ['work', 'index', 'about', 'contact'].includes(route)
  if (!known) {
    route = 'work'
    idx = -1
    forcedJump = undefined
    history.replaceState({ ...history.state, current }, '', '#work')
    lastHash = '#work'
  }
  if (page === 'contact') unsent = Object.fromEntries(new FormData(main.querySelector('form')))
  const from = page
  page = idx >= 0 ? 'case' : route
  current = idx >= 0 ? idx : (history.state?.current ?? current)
  sign = 0
  stampIdx = 0
  if (page === 'case' && !history.state?.origin)
    history.replaceState({ ...history.state, origin: from === 'index' ? 'index' : 'work' }, '')
  const p = projects[current]
  document.body.dataset.page = page
  setPageColors(page === 'case' ? p : null)
  document.querySelectorAll('nav a').forEach((el) => {
    if (el.hash === '#' + (['about', 'contact'].includes(page) ? page : 'work'))
      el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  })
  let name
  switch (page) {
    case 'work':
      main.innerHTML = work()
      select(current)
      name = 'CS & AI Developer'
      break
    case 'index':
      main.innerHTML = indexPage()
      name = 'Project Archive'
      break
    case 'case':
      main.innerHTML = study(p)
      name = p.fullTitle
      break
    case 'about':
      main.innerHTML = about()
      name = 'Profile & Resume'
      break
    case 'contact':
      main.innerHTML = contact()
      for (const [key, value] of Object.entries(unsent ?? {}))
        main.querySelector('form').elements.namedItem(key).value = value
      name = 'Contact'
      break
    default:
      main.innerHTML =
        '<div class="lost"><h1>Page not found</h1><a href="#work">Return to work →</a></div>'
      name = 'Page not found'
  }
  document.title = name + ' — ' + profile.name
  photos = [...main.querySelectorAll('.zoom')]
  chapters = [...main.querySelectorAll('.chapter')]
  const { y, focus, jump } = history.state ?? {}
  const targetJump = forcedJump || jump
  const link = focus && main.querySelectorAll('a')[focus - 1]
  window.scrollTo({ top: y ?? 0, behavior: 'instant' })
  if (targetJump && y == null) document.getElementById(targetJump)?.scrollIntoView()
  if (!initial) {
    const target =
      link ||
      (from === 'case' && page === 'index'
        ? main.querySelectorAll('.row')[current]
        : from === 'case' && page === 'work'
          ? main.querySelector('.slide')
          : targetJump
            ? document.getElementById(targetJump)
            : main)
    target?.focus({ preventScroll: true })
    if (target?.matches('.row')) target.scrollIntoView({ block: 'nearest' })
  }
  assignStagger()
  main.querySelectorAll('[data-enter]').forEach((el) => entrances.observe(el))
  updateChapters()
  requestAnimationFrame(updateScrollFX)
  if (page === 'work') {
    autoHovered = false
    const g = main.querySelector('.gallery')
    if (g && finePointer.matches) {
      g.addEventListener('pointerenter', () => {
        autoHovered = true
        pauseAuto()
      })
      g.addEventListener('pointerleave', () => {
        autoHovered = false
        startAuto(false)
      })
    }
    startAuto(true)
  } else {
    stopAutoTimer()
  }
  setupDeviceShowcase()
}

let deviceContext = null
let deviceCleanup = null
const deviceDesktopTablet = matchMedia('(min-width: 768px)')

function teardownDeviceShowcase() {
  if (deviceContext) {
    deviceContext.revert()
    deviceContext = null
  }
  if (deviceCleanup) {
    deviceCleanup()
    deviceCleanup = null
  }
}

function setupDeviceShowcase() {
  teardownDeviceShowcase()
  const showcase = main.querySelector('[data-device-showcase]')
  if (!showcase) return
  const stage = showcase.querySelector('[data-phone-stage]')
  const rig = showcase.querySelector('[data-phone-rig]')
  const tilt = showcase.querySelector('[data-phone-tilt]')
  const shadow = showcase.querySelector('[data-phone-shadow]')
  const screenEl = showcase.querySelector('[data-phone-screen]')
  const iframe = showcase.querySelector('[data-phone-iframe]')
  const boot = showcase.querySelector('[data-phone-boot]')
  const animItems = [...showcase.querySelectorAll('.device-anim-item')]

  const cleanups = []
  const on = (target, type, handler, opts) => {
    target.addEventListener(type, handler, opts)
    cleanups.push(() => target.removeEventListener(type, handler, opts))
  }

  // Exact logical 390×844 Flutter viewport scaled to fit the rounded screen sharply
  const updateScreenScale = () => {
    if (!screenEl) return
    const w = screenEl.clientWidth
    if (w > 0) {
      screenEl.style.setProperty('--screen-scale', (w / 390).toFixed(5))
    }
  }
  updateScreenScale()
  if (screenEl && typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(updateScreenScale)
    ro.observe(screenEl)
    cleanups.push(() => ro.disconnect())
  } else {
    on(window, 'resize', updateScreenScale)
  }

  if (iframe && boot) {
    const finishBoot = () => boot.classList.add('is-ready')
    on(iframe, 'load', finishBoot, { once: true })
    const bootTimer = setTimeout(finishBoot, 6500)
    cleanups.push(() => clearTimeout(bootTimer))
  }

  // Re-initialize cleanly if viewport crosses the 768px mobile/tablet boundary
  const handleBreakpoint = () => setupDeviceShowcase()
  if (typeof deviceDesktopTablet.addEventListener === 'function') {
    deviceDesktopTablet.addEventListener('change', handleBreakpoint)
    cleanups.push(() => deviceDesktopTablet.removeEventListener('change', handleBreakpoint))
  } else if (typeof deviceDesktopTablet.addListener === 'function') {
    deviceDesktopTablet.addListener(handleBreakpoint)
    cleanups.push(() => deviceDesktopTablet.removeListener(handleBreakpoint))
  }

  deviceCleanup = () => {
    while (cleanups.length) cleanups.pop()()
  }

  const isMobile = !deviceDesktopTablet.matches
  showcase.classList.remove('is-mobile-static', 'is-static-ready')

  // Mobile (< 768px): completely disable GSAP ScrollTrigger, pinning, 3D transforms & tilt
  if (isMobile) {
    showcase.classList.add('is-mobile-static')
    stage?.classList.remove('is-straight', 'is-tilting')
    if (rig) rig.style.transform = ''
    if (tilt) {
      tilt.style.removeProperty('--tilt-x')
      tilt.style.removeProperty('--tilt-y')
    }
    return
  }

  // Interactive pointer tilt on .device-tilt (desktop & tablet fine pointers only)
  if (finePointer.matches && !reduced.matches && stage && tilt) {
    on(stage, 'pointermove', (e) => {
      if (stage.classList.contains('is-straight')) return
      const rect = stage.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rx = (0.5 - py) * 11
      const ry = (px - 0.5) * 13
      stage.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`)
      stage.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`)
      tilt.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`)
      tilt.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`)
      stage.classList.add('is-tilting')
    })
    on(stage, 'pointerleave', () => {
      stage.classList.remove('is-tilting')
      tilt.style.removeProperty('--tilt-x')
      tilt.style.removeProperty('--tilt-y')
    })
  }

  if (reduced.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    showcase.classList.add('is-static-ready')
    return
  }

  gsap.registerPlugin(ScrollTrigger)

  deviceContext = gsap.context(() => {
    const getCenterShift = () => {
      if (!deviceDesktopTablet.matches || !stage || !rig) return 0
      const prev = rig.style.transform
      rig.style.transform = 'none'
      const sRect = showcase.getBoundingClientRect()
      const stRect = stage.getBoundingClientRect()
      rig.style.transform = prev
      return sRect.left + sRect.width * 0.5 - (stRect.left + stRect.width * 0.5)
    }

    // Keep opacity at 1 on .device-rig so preserve-3d is never flattened during the flip
    gsap.set(rig, {
      x: getCenterShift,
      y: 44,
      rotateY: -188,
      rotateX: 16,
      scale: 0.78,
      transformPerspective: 1800,
    })
    gsap.set(shadow, {
      x: getCenterShift,
      scaleX: 0.52,
      opacity: 0.35,
    })
    gsap.set(animItems, {
      y: 30,
      opacity: 0,
    })

    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      scrollTrigger: {
        trigger: showcase,
        start: 'top top',
        end: () => (innerWidth >= 1025 ? '+=1650' : '+=1250'),
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    // Phase 1: Genuine 3D flip centered in the viewport exposing thick titanium rails & back plate
    tl.to(
      rig,
      {
        y: 0,
        scale: 1,
        rotateY: -8,
        rotateX: 4,
        duration: 1.45,
        ease: 'power2.inOut',
      },
      0,
    )
      .to(
        shadow,
        {
          scaleX: 1,
          opacity: 1,
          duration: 1.25,
          ease: 'power2.out',
        },
        0.1,
      )
      // Phase 2: Smooth glide toward the right side into its resting showcase angle
      .to(
        rig,
        {
          x: 0,
          rotateY: -12,
          rotateX: 4,
          duration: 1.25,
          ease: 'power3.inOut',
        },
        1.45,
      )
      .to(
        shadow,
        {
          x: 0,
          duration: 1.25,
          ease: 'power3.inOut',
        },
        1.45,
      )
      // Phase 3: Staggered left-side introduction synced smoothly with the glide
      .to(
        animItems,
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.85,
          ease: 'power3.out',
        },
        1.65,
      )
      // Phase 4: Clean hold for interacting with the live VibeU interface
      .to({}, { duration: 0.6 }, 2.85)
  }, showcase)

  ScrollTrigger.refresh()
}
history.scrollRestoration = 'manual'
let navigation = 0
function changePage() {
  const id = ++navigation
  document.querySelector('#intro')?.remove()
  document.querySelector('.campus-portal')?.remove()
  document.body.classList.remove('is-intro-active', 'is-intro-leaving', 'is-intro-settled')
  transition?.skipTransition()
  if (!reduced.matches && document.startViewTransition) {
    transition = document.startViewTransition(() => {
      if (id === navigation) render()
    })
    transition.ready.catch((error) => {
      if (error.name !== 'AbortError') console.error(error)
    })
  } else render()
}
window.addEventListener('hashchange', changePage)
function turnSign() {
  sign = (sign + 1) % profile.achievements.length
  const buttons = [...main.querySelectorAll('.stack button')]
  buttons.forEach((b, i) => {
    const card = (i - sign + buttons.length) % buttons.length
    b.style.setProperty('--card', card)
    b.inert = i !== sign
  })
  main.querySelector('.flip span').textContent =
    num(sign + 1) + ' / ' + profile.achievements[sign].title
}
function draft() {
  const data = new FormData(main.querySelector('form'))
  const name = data.get('sender').trim()
  const body = 'Hello Karan,\n\n' + data.get('note').trim() + (name ? '\n\n' + name : '')
  return { subject: data.get('subject'), body }
}
main.addEventListener('submit', (e) => {
  e.preventDefault()
  const { subject, body } = draft()
  e.target.querySelector('[role=status]').textContent = 'No mail app opening? Copy the draft here.'
  location.href =
    'mailto:' +
    email +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body)
})
async function copyText(button) {
  const mode = button.dataset.copy
  const status = button.closest(mode === 'draft' ? 'form' : 'div').querySelector('[role=status]')
  const text =
    mode === 'address'
      ? email
      : mode === 'phone'
        ? profile.phone
        : draft().subject + '\n\n' + draft().body
  try {
    await navigator.clipboard.writeText(text)
    status.textContent =
      mode === 'address' ? 'Email copied!' : mode === 'phone' ? 'Phone copied!' : 'Note copied!'
  } catch {
    status.textContent = text
  }
}
document.addEventListener('click', (e) => {
  if (e.target === viewer) {
    viewer.close()
    return
  }
  const link = e.target.closest('a[href^="#"]')
  if (link && !e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault()
    const focus = [...main.querySelectorAll('a')].indexOf(link) + 1
    if (link.hash === location.hash || (!location.hash && link.hash === '#work')) {
      if (page === 'work' && current !== 0) select(0, -1)
      moveTo(document.querySelector('header'))
      return
    }
    history.replaceState({ ...history.state, y: scrollY, focus }, '')
    const origin = link.matches('.next') ? history.state?.origin : undefined
    history.pushState({ jump: link.dataset.jump, origin }, '', link.hash)
    changePage()
    return
  }
  const layerCard = e.target.closest('.layer-card[data-layer]')
  if (layerCard && !reduced.matches && innerWidth > 780) {
    const runway = layerCard.closest('.vibeu-layers-runway')
    if (runway) {
      const totalScroll = Math.max(0, runway.offsetHeight - innerHeight)
      const count = runway.querySelectorAll('.layer-card').length || 3
      const idx = Number(layerCard.dataset.layer) || 0
      const targetY = scrollY + runway.getBoundingClientRect().top + totalScroll * ((idx + 0.35) / count)
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      return
    }
  }
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if (d.dir) select(current + Number(d.dir), Number(d.dir))
  if (d.pos !== undefined && +d.pos !== current) select(+d.pos, +d.pos - current)
  if ('autoplay' in d) {
    autoEnabled = !autoEnabled
    if (autoEnabled) startAuto(autoRemaining <= 300)
    else pauseAuto()
  }
  if (b.matches('.zoom')) showPhoto(photos.indexOf(b))
  if (d.photo) showPhoto(position + Number(d.photo))
  if ('close' in d) viewer.close()
  if ('top' in d) {
    moveTo(document.querySelector('header'))
    document.querySelector('.brand').focus({ preventScroll: true })
  }
  if ('chapter' in d) moveTo(chapters[d.chapter])
  if ('turn' in d) {
    turnSign()
    if (b.closest('.stack'))
      main.querySelector('.stack button:not([inert])').focus({ preventScroll: true })
  }
  if ('more' in d) moveTo(main.querySelector('.start'))
  if ('stamp' in d) {
    stampIdx = (stampIdx + 1) % 4
    b.innerHTML = `<img src="${stampSvgUri(stampIdx)}" alt="">`
  }
  if ('copy' in d) copyText(b)
  if ('jumpDevice' in d) moveTo(main.querySelector('#vibeu-device'))
  if ('phoneStraighten' in d) {
    const stage = main.querySelector('[data-phone-stage]')
    if (stage) {
      const straight = stage.classList.toggle('is-straight')
      b.setAttribute('aria-pressed', String(straight))
      const label = b.querySelector('[data-toggle-label]')
      if (label) label.textContent = straight ? '3D perspective' : 'Straighten view'
    }
  }
  if ('setting' in d || 'leaf' in d) refreshProof(b)
})
main.addEventListener('input', (e) => {
  if (e.target.matches('.lab input')) refreshProof(e.target)
})
document.addEventListener('keydown', (e) => {
  if (document.body.classList.contains('is-intro-active')) return
  if (e.altKey || e.metaKey || e.ctrlKey || e.target.matches('input,select,textarea')) return
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (viewer.open) {
    if (dir) showPhoto(position + dir)
    return
  }
  if (dir && page === 'work' && scrollY < innerHeight * 0.75) select(current + dir, dir)
  else if (e.key === 'Escape' && page !== 'work') location.hash = 'work'
})
render(true)

function introduce() {
  const intro = document.querySelector('#intro')
  if (!intro || page !== 'work' || reduced.matches) {
    intro?.remove()
    return
  }
  const timeText = document.querySelector('time')?.textContent || ''
  intro.removeAttribute('aria-hidden')
  intro.setAttribute('role', 'dialog')
  intro.setAttribute('aria-modal', 'true')
  intro.setAttribute('aria-label', 'Welcome to Karan Bhatt portfolio')
  intro.innerHTML = `<div class="intro-top">
    <div class="intro-brand">
      <img src="${markSvg('#fff2a9', '#11110f')}" alt="" width="44" height="44">
      <span>${profile.name}<br>${profile.role}</span>
    </div>
    <span class="intro-meta">${profile.location} · ${timeText}</span>
    <span class="intro-tag">Portfolio · 01—${num(total)}</span>
  </div>
  <div class="intro-stage">
    <div class="intro-fan" aria-hidden="true">
      ${projects.map((p, i) => `<div class="intro-card" data-project="${p.id}" style="--ci:${i}"><img src="${i === 0 ? posterUri(p.id) : thumbUri(p.id)}" alt=""></div>`).join('')}
      <img class="intro-badge" src="${markSvg('#fff2a9', '#11110f')}" alt="" width="84" height="84">
    </div>
    <div class="intro-wordmark">${lettering(profile.name)}</div>
    <p class="intro-tagline">Full-Stack &middot; AI / ML &middot; Competitive Programming</p>
  </div>
  <div class="intro-dock">
    <div class="intro-status-row">
      <span class="intro-status" role="status">Initializing runtime…</span>
      <span class="intro-pct">00%</span>
    </div>
    <div class="intro-progress" aria-hidden="true"><i></i></div>
    <button type="button" class="intro-enter-btn" data-enter-site>
      <span class="intro-dot" aria-hidden="true"></span>
      <span>Loading…</span>
      <kbd>Enter</kbd>
      ${arr}
    </button>
    <span class="intro-hint">Click anywhere or press Enter</span>
  </div>`
  document.body.classList.add('is-intro-active')
  intro.hidden = false

  const statusEl = intro.querySelector('.intro-status')
  const pctEl = intro.querySelector('.intro-pct')
  const barEl = intro.querySelector('.intro-progress i')
  const enterBtn = intro.querySelector('[data-enter-site]')
  const btnLabel = enterBtn.querySelector('span:nth-child(2)')
  const fan = intro.querySelector('.intro-fan')

  let progress = 0
  let fontsReady = false
  let doneLoading = false
  let entering = false
  let rafId = 0

  document.fonts.ready.finally(() => {
    fontsReady = true
  })

  const start = performance.now()
  const minDuration = 1350

  function setProgress(value) {
    progress = clamp01(value)
    const pct = Math.round(progress * 100)
    barEl.style.setProperty('--progress', progress.toFixed(4))
    pctEl.textContent = String(pct).padStart(2, '0') + '%'
    if (pct < 42) statusEl.textContent = 'Initializing runtime…'
    else if (pct < 82) statusEl.textContent = `Loading ${num(total)} case studies…`
    else if (pct < 100) statusEl.textContent = 'Calibrating showcase…'
    else statusEl.textContent = 'Ready to explore'
  }

  function markReady() {
    if (doneLoading || entering) return
    doneLoading = true
    setProgress(1)
    intro.classList.add('is-ready')
    btnLabel.textContent = 'Enter portfolio'
    enterBtn.focus({ preventScroll: true })
  }

  function tick(now) {
    if (entering) return
    const elapsed = now - start
    const timePct = clamp01(elapsed / minDuration)
    const eased = 1 - Math.pow(1 - timePct, 3)
    const cap = fontsReady ? 1 : 0.92
    setProgress(Math.min(cap, eased))
    if (timePct >= 1 && fontsReady) {
      markReady()
      return
    }
    if (elapsed > 2600) {
      markReady()
      return
    }
    rafId = requestAnimationFrame(tick)
  }
  rafId = requestAnimationFrame(tick)

  function onPointerMove(e) {
    if (entering || !finePointer.matches || !fan) return
    const nx = e.clientX / (innerWidth || 1) - 0.5
    const ny = e.clientY / (innerHeight || 1) - 0.5
    fan.style.setProperty('--rx', `${(-ny * 12).toFixed(2)}deg`)
    fan.style.setProperty('--ry', `${(nx * 16).toFixed(2)}deg`)
  }

  function enterSite(e) {
    if (entering) return
    if (e && e.type === 'keydown') {
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Escape') return
      e.preventDefault()
    }
    entering = true
    cancelAnimationFrame(rafId)
    setProgress(1)
    window.removeEventListener('keydown', enterSite, true)
    intro.removeEventListener('click', enterSite)
    intro.removeEventListener('pointermove', onPointerMove)

    window.scrollTo({ top: 0, behavior: 'instant' })
    if (current !== 0) select(0, -1)

    const campusCard = intro.querySelector('.intro-card[data-project="campus"]')
    const heroFrame = main.querySelector('.gallery .frame')
    let portal = null

    if (campusCard && heroFrame) {
      const fromRect = campusCard.getBoundingClientRect()
      const startW = campusCard.offsetWidth || fromRect.width
      const startH = campusCard.offsetHeight || fromRect.height
      const startLeft = fromRect.left + (fromRect.width - startW) * 0.5
      const startTop = fromRect.top + (fromRect.height - startH) * 0.5

      // Measure the hero frame's resting untransformed rect while main is hidden
      const prevTransform = main.style.transform
      const prevTransition = main.style.transition
      main.style.transition = 'none'
      main.style.transform = 'none'
      const toRect = heroFrame.getBoundingClientRect()
      main.style.transform = prevTransform
      main.style.transition = prevTransition

      // Spawn the floating Campus poster portal right over the intro card
      portal = document.createElement('div')
      portal.className = 'campus-portal'
      portal.setAttribute('aria-hidden', 'true')
      portal.innerHTML = `<img src="${posterUri(projects[0].id)}" alt="">`
      portal.style.left = `${startLeft}px`
      portal.style.top = `${startTop}px`
      portal.style.width = `${startW}px`
      portal.style.height = `${startH}px`
      portal.style.borderRadius = '6px'
      portal.style.border = '2px solid rgba(255, 242, 169, 0.72)'
      portal.style.boxShadow = '0 28px 60px rgba(0, 0, 0, 0.72)'
      portal.style.transform = 'rotate(-3deg)'
      document.body.append(portal)

      // Commit starting geometry before triggering the morph
      void portal.offsetWidth

      requestAnimationFrame(() => {
        portal.classList.add('is-zooming')
        portal.style.left = `${toRect.left}px`
        portal.style.top = `${toRect.top}px`
        portal.style.width = `${toRect.width}px`
        portal.style.height = `${toRect.height}px`
        portal.style.borderRadius = '0px'
        portal.style.borderColor = 'rgba(255, 242, 169, 0)'
        portal.style.boxShadow = '0 0 0 rgba(0, 0, 0, 0)'
        portal.style.transform = 'rotate(0deg)'
      })
    }

    intro.classList.add('is-leaving')
    document.body.classList.remove('is-intro-active')
    document.body.classList.add('is-intro-leaving')

    // Hand off seamlessly to the real hero frame once the zoom morph lands,
    // then remove the portal BEFORE the CAMPUS lettering lifts in front of it
    let handoffDone = false
    const handoff = () => {
      if (handoffDone) return
      handoffDone = true
      if (heroFrame) heroFrame.style.opacity = '1'
      if (portal?.isConnected) portal.remove()
      if (intro.isConnected) intro.remove()
      document.body.classList.remove('is-intro-leaving')
      document.body.classList.add('is-intro-settled')
      requestAnimationFrame(() => {
        updateScrollFX()
        startAuto(true)
        main.focus({ preventScroll: true })
      })
      setTimeout(() => {
        if (heroFrame) heroFrame.style.opacity = ''
        document.body.classList.remove('is-intro-settled')
      }, 900)
    }

    setTimeout(handoff, 780)
  }

  intro.addEventListener('click', enterSite)
  intro.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('keydown', enterSite, true)
}
introduce()
