// Bespoke editorial SVG artwork & interactive technical labs for Karan Bhatt's portfolio.
const drawing = (w, h, content, role = '') =>
  `<svg viewBox="0 0 ${w} ${h}" ${role ? `role="img" aria-label="${role}"` : 'aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg">${content}</svg>`
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const rect = (x, y, w, h, c, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${rx ? `rx="${rx}"` : ''} fill="${c}"/>`
const svgUri = (w, h, content) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${content}</svg>`,
  )

const mono = `font-family="'Space Mono', monospace"`
const sans = `font-family="'Bricolage Grotesque', Arial, sans-serif"`
const disp = `font-family="'Big Shoulders Display', Impact, sans-serif"`

function projectPosterMarkup(id, w = 800, h = 600) {
  switch (id) {
    case 'campus': {
      const nodes = [
        [150, 140], [330, 100], [520, 155], [670, 120],
        [220, 290], [420, 270], [600, 320],
        [140, 445], [340, 470], [530, 455], [685, 430],
      ]
      const edges = [
        [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 6],
        [4, 5], [5, 6], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10], [7, 8], [8, 9], [9, 10],
      ]
      const edgeSvg = edges
        .map(
          ([a, b]) =>
            `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="#14110f" stroke-opacity=".28" stroke-width="2.5"/>`,
        )
        .join('')
      const nodeSvg = nodes
        .map(([x, y], i) => {
          const big = i === 5 || i === 1 || i === 6
          return `<circle cx="${x}" cy="${y}" r="${big ? 20 : 11}" fill="${i === 5 ? '#14110f' : '#fff2a9'}" stroke="#14110f" stroke-width="3.5"/>${i === 5 ? `<circle cx="${x}" cy="${y}" r="7" fill="#ff542f"/>` : ''}`
        })
        .join('')
      const grid = repeat(11, (i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="600" stroke="#14110f" stroke-opacity=".08"/>`)
      return (
        rect(0, 0, w, h, '#ff542f') +
        grid +
        `<circle cx="420" cy="270" r="190" fill="none" stroke="#14110f" stroke-opacity=".18" stroke-width="2" stroke-dasharray="8 8"/>` +
        `<circle cx="420" cy="270" r="280" fill="none" stroke="#14110f" stroke-opacity=".1" stroke-width="2"/>` +
        edgeSvg +
        nodeSvg +
        rect(48, 44, 242, 34, '#14110f', 4) +
        `<text x="64" y="67" ${mono} font-size="14" font-weight="700" fill="#ff542f">VIBEU · FLUTTER · NODE</text>` +
        rect(544, 520, 208, 34, '#14110f', 4) +
        `<text x="562" y="543" ${mono} font-size="14" font-weight="700" fill="#fff2a9">REST + FIREBASE LIVE</text>` +
        `<g transform="translate(52 465)">${rect(0, 0, 178, 86, '#14110f', 8)}${repeat(24, (i) => {
          const bh = 8 + Math.abs(Math.sin(i * 0.65)) * 28
          return rect(18 + i * 6, 43 - bh / 2, 3.5, bh, i % 3 === 0 ? '#fff2a9' : '#ff542f', 1.5)
        })}<text x="18" y="75" ${mono} font-size="11" fill="#fff2a9" opacity=".8">VOICE · CHAT · GAMES</text></g>` +
        `<g transform="translate(566 56)">${rect(0, 0, 186, 56, '#fff2a9', 12)}<circle cx="28" cy="28" r="10" fill="#14110f"/>${rect(50, 17, 108, 7, '#14110f', 3)}${rect(50, 32, 72, 6, '#14110f', 3)}</g>`
      )
    }
    case 'diarization': {
      const barsA = repeat(64, (i) => {
        const amp = Math.abs(Math.sin(i * 0.28) * Math.cos(i * 0.09)) * 78 + (i % 5 === 0 ? 12 : 4)
        const active = (i > 4 && i < 24) || (i > 31 && i < 46) || (i > 52 && i < 61)
        return rect(56 + i * 10.8, 200 - amp / 2, 6.5, amp, active ? '#ddff65' : '#ddff6538', 2)
      })
      const barsB = repeat(64, (i) => {
        const amp = Math.abs(Math.cos(i * 0.24) * Math.sin(i * 0.13 + 1)) * 78 + (i % 4 === 0 ? 10 : 4)
        const active = (i > 16 && i < 36) || (i > 42 && i < 58)
        return rect(56 + i * 10.8, 412 - amp / 2, 6.5, amp, active ? '#b2ffa8' : '#ffffff26', 2)
      })
      const lines = repeat(7, (i) => `<line x1="0" y1="${i * 95}" x2="800" y2="${i * 95}" stroke="#ffffff" stroke-opacity=".08"/>`)
      return (
        rect(0, 0, w, h, '#1039a5') +
        lines +
        `<line x1="48" y1="306" x2="752" y2="306" stroke="#ddff65" stroke-width="2" stroke-dasharray="10 8"/>` +
        rect(48, 42, 168, 32, '#ddff65', 4) +
        `<text x="62" y="63" ${mono} font-size="14" font-weight="700" fill="#1039a5">PYTHON · PYTORCH</text>` +
        `<text x="56" y="128" ${mono} font-size="15" font-weight="700" fill="#ddff65">SPEAKER_A // STREAM 01</text>` +
        barsA +
        `<text x="56" y="344" ${mono} font-size="15" font-weight="700" fill="#b2ffa8">SPEAKER_B // STREAM 02</text>` +
        barsB +
        `<text x="56" y="544" ${mono} font-size="13" fill="#ffffff" opacity=".8">DIARIZATION · SPEECH SEPARATION · DUAL CHANNEL</text>` +
        rect(592, 520, 160, 32, '#14110f', 4) +
        `<text x="610" y="541" ${mono} font-size="13" font-weight="700" fill="#ddff65">2 STREAMS OUT</text>`
      )
    }
    case 'exoplanet': {
      const curvePts = Array.from({ length: 120 }, (_, i) => {
        const x = 52 + i * 5.8
        const dist = Math.abs(i - 60)
        const dip = dist < 14 ? Math.cos((dist / 14) * (Math.PI / 2)) ** 0.7 * 130 : 0
        const noise = Math.sin(i * 1.9) * 6 + Math.cos(i * 3.7) * 4
        const y = 376 + dip + noise
        return `${x.toFixed(1)},${y.toFixed(1)}`
      }).join(' ')
      const dots = Array.from({ length: 36 }, (_, i) => {
        const x = 58 + i * 19.2
        const dist = Math.abs(x - 400)
        const dip = dist < 80 ? Math.cos((dist / 80) * (Math.PI / 2)) ** 0.7 * 130 : 0
        const y = 376 + dip + Math.sin(i * 2.4) * 9
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#14110f"/>`
      }).join('')
      return (
        rect(0, 0, w, h, '#ffda36') +
        repeat(8, (i) => `<line x1="52" y1="${340 + i * 32}" x2="748" y2="${340 + i * 32}" stroke="#14110f" stroke-opacity=".1"/>`) +
        `<circle cx="400" cy="186" r="106" fill="#14110f"/>` +
        `<circle cx="400" cy="186" r="142" fill="none" stroke="#14110f" stroke-width="2" stroke-dasharray="6 7"/>` +
        `<ellipse cx="400" cy="186" rx="285" ry="44" fill="none" stroke="#14110f" stroke-width="3" transform="rotate(-8 400 186)"/>` +
        `<circle cx="458" cy="182" r="24" fill="#ffda36" stroke="#14110f" stroke-width="5"/>` +
        `<circle cx="195" cy="95" r="4" fill="#14110f"/>` +
        `<circle cx="635" cy="118" r="5" fill="#14110f"/>` +
        `<circle cx="678" cy="240" r="3.5" fill="#14110f"/>` +
        `<circle cx="122" cy="252" r="4" fill="#14110f"/>` +
        `<polyline points="${curvePts}" fill="none" stroke="#e52e20" stroke-width="5" stroke-linejoin="round"/>` +
        dots +
        rect(48, 42, 224, 32, '#14110f', 4) +
        `<text x="62" y="63" ${mono} font-size="14" font-weight="700" fill="#ffda36">NASA TESS · LIGHTKURVE</text>` +
        `<line x1="400" y1="305" x2="400" y2="545" stroke="#14110f" stroke-opacity=".35" stroke-dasharray="5 5"/>` +
        `<text x="52" y="556" ${mono} font-size="13" font-weight="700" fill="#14110f">REL. FLUX vs TIME</text>` +
        `<text x="556" y="556" ${mono} font-size="13" font-weight="700" fill="#14110f">TRANSIT CANDIDATE</text>`
      )
    }
    case 'signify': {
      const waveBars = repeat(22, (i) => {
        const bh = 20 + Math.abs(Math.sin(i * 0.55)) * 110
        return rect(74 + i * 11.5, 300 - bh / 2, 6, bh, '#151515', 2)
      })
      return (
        rect(0, 0, w, h, '#f7f5ee') +
        repeat(10, (i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="600" stroke="#151515" stroke-opacity=".07"/>`) +
        repeat(8, (i) => `<line x1="0" y1="${i * 80}" x2="800" y2="${i * 80}" stroke="#151515" stroke-opacity=".07"/>`) +
        rect(48, 42, 232, 32, '#151515', 4) +
        `<text x="64" y="63" ${mono} font-size="14" font-weight="700" fill="#f7f5ee">TENSORFLOW · OPENCV</text>` +
        waveBars +
        `<g transform="translate(360 278)"><line x1="0" y1="22" x2="90" y2="22" stroke="#ff492c" stroke-width="6"/><path d="M74 6L94 22L74 38" fill="none" stroke="#ff492c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>` +
        `<g transform="translate(495 148)">` +
        rect(0, 0, 235, 305, '#151515', 14) +
        rect(14, 14, 207, 235, '#ff492c', 8) +
        `<g fill="#f7f5ee">
          <rect x="78" y="128" width="78" height="82" rx="20"/>
          <rect x="72" y="60" width="20" height="80" rx="10"/>
          <rect x="97" y="42" width="20" height="96" rx="10"/>
          <rect x="122" y="50" width="20" height="90" rx="10"/>
          <rect x="147" y="72" width="18" height="72" rx="9"/>
          <rect x="52" y="126" width="20" height="58" rx="10" transform="rotate(-32 62 155)"/>
        </g>` +
        `<circle cx="117" cy="166" r="10" fill="#ff492c"/>` +
        `<text x="20" y="280" ${mono} font-size="13" font-weight="700" fill="#f7f5ee">SIGN OUTPUT · LIVE</text>` +
        `</g>` +
        `<text x="74" y="544" ${mono} font-size="13" font-weight="700" fill="#151515">SPEECH → TOKENS → VISUAL SIGN</text>`
      )
    }
  }
}

const posterUri = (id) => svgUri(800, 600, projectPosterMarkup(id))
const thumbUri = (id) => {
  const palette = {
    campus: ['#ff542f', '#14110f', '01'],
    diarization: ['#1039a5', '#ddff65', '02'],
    exoplanet: ['#ffda36', '#14110f', '03'],
    signify: ['#f7f5ee', '#151515', '04'],
  }[id]
  return svgUri(
    180,
    130,
    rect(0, 0, 180, 130, palette[0], 6) +
      rect(6, 6, 168, 118, 'none') +
      `<rect x="4" y="4" width="172" height="122" rx="4" fill="none" stroke="${palette[1]}" stroke-width="4" stroke-opacity=".28"/>` +
      `<text x="16" y="34" ${mono} font-size="14" font-weight="700" fill="${palette[1]}">${palette[2]}</text>` +
      `<text x="16" y="108" ${disp} font-size="34" fill="${palette[1]}">${id === 'signify' ? 'SIGN' : id === 'campus' ? 'VIBEU' : id.slice(0, 6).toUpperCase()}</text>`,
  )
}

const introPosterUri = () =>
  svgUri(
    640,
    800,
    rect(0, 0, 640, 800, '#fff2a9') +
      repeat(10, (i) => `<line x1="0" y1="${i * 88}" x2="640" y2="${i * 88}" stroke="#14110f" stroke-opacity=".08"/>`) +
      rect(44, 44, 230, 36, '#14110f', 4) +
      `<text x="62" y="68" ${mono} font-size="15" font-weight="700" fill="#fff2a9">NIT JALANDHAR · CSE</text>` +
      `<text x="44" y="230" ${disp} font-size="146" fill="#14110f">700+</text>` +
      `<text x="48" y="272" ${mono} font-size="22" font-weight="700" fill="#14110f">LEETCODE PROBLEMS SOLVED</text>` +
      `<line x1="44" y1="316" x2="596" y2="316" stroke="#14110f" stroke-width="3"/>` +
      `<g transform="translate(44 378)">
        <text x="0" y="70" ${disp} font-size="92" fill="#14110f">1610</text>
        <text x="0" y="104" ${mono} font-size="16" font-weight="700" fill="#14110f">LEETCODE RATING</text>
        <text x="300" y="70" ${disp} font-size="92" fill="#14110f">1391</text>
        <text x="300" y="104" ${mono} font-size="16" font-weight="700" fill="#14110f">CODEFORCES RATING</text>
      </g>` +
      `<line x1="44" y1="530" x2="596" y2="530" stroke="#14110f" stroke-width="3"/>` +
      `<g transform="translate(44 590)">
        <text x="0" y="74" ${disp} font-size="98" fill="#14110f">8.76</text>
        <text x="0" y="110" ${mono} font-size="18" font-weight="700" fill="#14110f">B.TECH CGPA / 10 (2025–2029)</text>
      </g>` +
      rect(44, 730, 552, 26, '#14110f', 4) +
      `<text x="60" y="748" ${mono} font-size="13" font-weight="700" fill="#fff2a9">C++ · JAVA · PYTHON · JS · NODE · FLUTTER · RUST</text>`,
  )

const portraitPosterUri = () =>
  svgUri(
    640,
    800,
    rect(0, 0, 640, 800, '#10100f') +
      repeat(14, (i) => `<circle cx="320" cy="360" r="${36 + i * 24}" fill="none" stroke="#fff2a9" stroke-opacity="${i % 3 === 0 ? '.28' : '.09'}" stroke-width="2"/>`) +
      rect(44, 44, 198, 34, '#fff2a9', 4) +
      `<text x="60" y="67" ${mono} font-size="14" font-weight="700" fill="#10100f">CLASS OF 2029</text>` +
      `<text x="320" y="425" text-anchor="middle" ${disp} font-size="250" fill="#fff2a9">KB</text>` +
      `<line x1="44" y1="628" x2="596" y2="628" stroke="#fff2a9" stroke-opacity=".3" stroke-width="2"/>` +
      `<text x="44" y="676" ${mono} font-size="18" font-weight="700" fill="#b2f4ae">KARAN BHATT</text>` +
      `<text x="44" y="708" ${sans} font-size="19" fill="#fff2a9">B.Tech Computer Science &amp; Engineering</text>` +
      `<text x="44" y="738" ${sans} font-size="19" fill="#fff2a9" opacity=".8">NIT Jalandhar · Haldwani, Uttarakhand</text>`,
  )

function achievementPosterUri(i) {
  const styles = [
    ['#ff542f', '#14110f', 'WINNER', 'CODING COMP', 'NIT JALANDHAR', 'RS. 1,000 PRIZE'],
    ['#1039a5', '#ddff65', '2ND PLACE', '6-HR HACKATHON', 'NIT JALANDHAR', 'RS. 2,000 PRIZE'],
    ['#ffda36', '#14110f', '700+', 'LEETCODE DSA', 'CONTEST RATING', '1610'],
    ['#f7f5ee', '#151515', '1391', 'CODEFORCES', 'ACTIVE COMPETITIVE', 'PROGRAMMER'],
  ][i]
  const [bg, fg, big, line1, line2, foot] = styles
  return svgUri(
    520,
    520,
    rect(0, 0, 520, 520, bg) +
      rect(36, 36, 78, 32, fg, 4) +
      `<text x="54" y="58" ${mono} font-size="15" font-weight="700" fill="${bg}">0${i + 1}</text>` +
      `<text x="36" y="275" ${disp} font-size="${big.length > 6 ? 94 : 138}" fill="${fg}">${big}</text>` +
      `<line x1="36" y1="322" x2="484" y2="322" stroke="${fg}" stroke-width="3"/>` +
      `<text x="36" y="376" ${disp} font-size="48" fill="${fg}">${line1}</text>` +
      `<text x="36" y="422" ${mono} font-size="19" font-weight="700" fill="${fg}" opacity=".85">${line2}</text>` +
      `<text x="36" y="472" ${mono} font-size="20" font-weight="700" fill="${fg}">${foot}</text>`,
  )
}

function stampSvgUri(i) {
  const specs = [
    ['#1039a5', '#fff2a9', 'NIT J', 'IN'],
    ['#ff542f', '#14110f', 'UK-04', 'HOME'],
    ['#14110f', '#b2f4ae', 'DSA', '700+'],
    ['#82102a', '#ffd1e4', 'AI/ML', 'LAB'],
  ][i]
  const [bg, fg, top, bot] = specs
  return svgUri(
    140,
    140,
    rect(6, 6, 128, 128, bg, 10) +
      `<rect x="14" y="14" width="112" height="112" rx="6" fill="none" stroke="${fg}" stroke-width="3" stroke-dasharray="6 4"/>` +
      `<text x="70" y="64" text-anchor="middle" ${disp} font-size="34" fill="${fg}">${top}</text>` +
      `<text x="70" y="102" text-anchor="middle" ${mono} font-size="20" font-weight="700" fill="${fg}">${bot}</text>`,
  )
}

function moduleTileSvg(id, idx, alt) {
  const palette = {
    campus: ['#14110f', '#ff542f', '#fff2a9'],
    diarization: ['#ddff65', '#1039a5', '#14110f'],
    exoplanet: ['#14110f', '#ffda36', '#ff542f'],
    signify: ['#151515', '#f7f5ee', '#ff492c'],
  }[id]
  const [fg, bg, ac] = palette
  let art = ''
  if (id === 'campus') {
    if (idx === 0)
      art =
        rect(45, 75, 190, 56, ac, 10) +
        rect(65, 155, 190, 56, fg, 10) +
        repeat(18, (k) => rect(62 + k * 9, 255 - Math.abs(Math.sin(k * 0.7)) * 28, 5, 18 + Math.abs(Math.sin(k * 0.7)) * 32, fg, 2))
    else if (idx === 1)
      art =
        rect(48, 66, 204, 46, fg, 6) +
        rect(48, 134, 204, 46, ac, 6) +
        rect(48, 202, 204, 46, fg, 6) +
        `<text x="64" y="95" ${mono} font-size="14" font-weight="700" fill="${bg}">GET /posts</text>` +
        `<text x="64" y="163" ${mono} font-size="14" font-weight="700" fill="${fg}">POST /friends</text>` +
        `<text x="64" y="231" ${mono} font-size="14" font-weight="700" fill="${bg}">MYSQL ROWS</text>`
    else
      art =
        rect(74, 42, 152, 290, fg, 16) +
        rect(86, 62, 128, 90, ac, 8) +
        rect(86, 168, 58, 70, bg, 8) +
        rect(156, 168, 58, 70, bg, 8) +
        rect(86, 254, 128, 52, bg, 8)
  } else if (id === 'diarization') {
    if (idx === 0)
      art = repeat(24, (k) => rect(34 + k * 9.8, 188 - (20 + Math.abs(Math.sin(k * 0.6)) * 90) / 2, 6, 20 + Math.abs(Math.sin(k * 0.6)) * 90, fg, 2))
    else if (idx === 1)
      art =
        repeat(8, (k) => `<circle cx="${86 + (k % 3) * 28}" cy="${128 + Math.floor(k / 3) * 26}" r="10" fill="${fg}"/>`) +
        repeat(8, (k) => `<circle cx="${165 + (k % 3) * 26}" cy="${212 + Math.floor(k / 3) * 26}" r="10" fill="#b2ffa8"/>`) +
        `<line x1="40" y1="240" x2="260" y2="110" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>`
    else
      art =
        repeat(24, (k) => rect(34 + k * 9.8, 122 - (10 + Math.abs(Math.sin(k * 0.5)) * 42) / 2, 6, 10 + Math.abs(Math.sin(k * 0.5)) * 42, fg, 2)) +
        repeat(24, (k) => rect(34 + k * 9.8, 252 - (10 + Math.abs(Math.cos(k * 0.55)) * 42) / 2, 6, 10 + Math.abs(Math.cos(k * 0.55)) * 42, '#b2ffa8', 2))
  } else if (id === 'exoplanet') {
    if (idx === 0)
      art =
        `<polyline points="${Array.from({ length: 30 }, (_, k) => `${28 + k * 8.4},${186 + Math.sin(k * 1.4) * 14 + (Math.abs(k - 15) < 4 ? 72 : 0)}`).join(' ')}" fill="none" stroke="${fg}" stroke-width="5"/>`
    else if (idx === 1)
      art =
        rect(112, 54, 76, 266, '#e52e2030') +
        `<polyline points="${Array.from({ length: 30 }, (_, k) => `${28 + k * 8.4},${148 + (Math.abs(k - 15) < 4 ? 105 : 0)}`).join(' ')}" fill="none" stroke="${ac}" stroke-width="5"/>`
    else
      art =
        `<circle cx="150" cy="188" r="88" fill="none" stroke="${fg}" stroke-width="4" stroke-dasharray="8 6"/>` +
        `<circle cx="150" cy="188" r="56" fill="${fg}"/>` +
        `<circle cx="182" cy="176" r="16" fill="${bg}"/>`
  } else {
    if (idx === 0)
      art = repeat(16, (k) => rect(46 + k * 13, 188 - (18 + Math.abs(Math.sin(k * 0.7)) * 78) / 2, 7, 18 + Math.abs(Math.sin(k * 0.7)) * 78, fg, 2))
    else if (idx === 1)
      art =
        [92, 188, 284].map((y) => [85, 150, 215].map((x) => `<circle cx="${x}" cy="${y}" r="14" fill="${y === 188 ? ac : fg}"/>`).join('')).join('') +
        `<line x1="85" y1="92" x2="150" y2="188" stroke="${fg}" stroke-width="3"/><line x1="215" y1="92" x2="150" y2="188" stroke="${fg}" stroke-width="3"/><line x1="150" y1="188" x2="85" y2="284" stroke="${fg}" stroke-width="3"/><line x1="150" y1="188" x2="215" y2="284" stroke="${fg}" stroke-width="3"/>`
    else
      art =
        rect(58, 70, 184, 236, fg, 12) +
        rect(74, 86, 152, 160, ac, 8) +
        `<rect x="122" y="138" width="56" height="60" rx="14" fill="#f7f5ee"/><rect x="118" y="96" width="14" height="54" rx="7" fill="#f7f5ee"/><rect x="136" y="88" width="14" height="62" rx="7" fill="#f7f5ee"/><rect x="154" y="94" width="14" height="56" rx="7" fill="#f7f5ee"/>`
  }
  return drawing(300, 375, rect(0, 0, 300, 375, bg) + art + `<text x="24" y="346" ${mono} font-size="14" font-weight="700" fill="${fg}">0${idx + 1}</text>`, alt)
}

function proposal(id, i) {
  return `<div class="proposal-card">${moduleTileSvg(id, i, '')}</div>`
}

const defaults = {
  campus: { view: 0, nodes: 6 },
  diarization: { mode: 1, split: 62 },
  exoplanet: { mode: 1, radius: 42 },
  signify: { phrase: 0, stage: 2 },
}

const signPhrases = [
  ['HELLO WORLD', ['HELLO', 'WORLD']],
  ['THANK YOU', ['THANK', 'YOU']],
  ['OPEN ACCESS', ['OPEN', 'ACCESS']],
  ['NIT JALANDHAR', ['NIT', 'JALANDHAR']],
]

const signStages = ['01 Audio In', '02 Speech Recognition', '03 TensorFlow Map', '04 OpenCV Sign Out']

function proof(id, settings = defaults[id]) {
  const v = settings
  switch (id) {
    case 'campus': {
      const mode = v.view ?? 0
      const count = v.nodes ?? 6
      const labels = ['FULL TOPOLOGY', 'REST API FLOW', 'FIREBASE REAL-TIME']
      const nodeCoords = Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 - Math.PI / 2
        return [140 + Math.cos(angle) * 86, 200 + Math.sin(angle) * 124]
      })
      const links = nodeCoords
        .map(([x, y]) => {
          const restCol = mode === 2 ? '#ffffff22' : '#fff2a9'
          const fbCol = mode === 1 ? '#ffffff22' : '#ff542f'
          return (
            `<line x1="${x}" y1="${y}" x2="365" y2="128" stroke="${restCol}" stroke-width="${mode === 1 ? 3.5 : 2}"/>` +
            `<line x1="${x}" y1="${y}" x2="365" y2="274" stroke="${fbCol}" stroke-width="${mode === 2 ? 3.5 : 2}" stroke-dasharray="6 5"/>`
          )
        })
        .join('')
      const clients = nodeCoords
        .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="18" fill="#14110f" stroke="#fff2a9" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" ${mono} font-size="11" font-weight="700" fill="#fff2a9">U${i + 1}</text>`)
        .join('')
      return drawing(
        640,
        400,
        rect(0, 0, 640, 400, '#14110f', 8) +
          `<text x="28" y="38" ${mono} font-size="13" font-weight="700" fill="#ff542f">VIBEU · ${labels[mode]} · ${count} CLIENTS</text>` +
          links +
          clients +
          rect(365, 86, 150, 82, mode === 2 ? '#292522' : '#fff2a9', 8) +
          `<text x="440" y="122" text-anchor="middle" ${disp} font-size="22" fill="${mode === 2 ? '#fff2a966' : '#14110f'}">EXPRESS API</text>` +
          `<text x="440" y="148" text-anchor="middle" ${mono} font-size="12" fill="${mode === 2 ? '#fff2a955' : '#14110f'}">NODE.JS REST</text>` +
          rect(365, 234, 150, 82, mode === 1 ? '#292522' : '#ff542f', 8) +
          `<text x="440" y="270" text-anchor="middle" ${disp} font-size="22" fill="${mode === 1 ? '#fff2a955' : '#14110f'}">FIREBASE</text>` +
          `<text x="440" y="296" text-anchor="middle" ${mono} font-size="12" fill="${mode === 1 ? '#fff2a944' : '#14110f'}">AUTH + LIVE</text>` +
          `<line x1="515" y1="127" x2="544" y2="127" stroke="#fff2a9" stroke-width="3"/>` +
          rect(544, 86, 72, 82, '#fff2a9', 8) +
          `<text x="580" y="132" text-anchor="middle" ${mono} font-size="12" font-weight="700" fill="#14110f">MySQL</text>`,
      )
    }
    case 'diarization': {
      const mode = v.mode ?? 1
      const split = v.split ?? 62
      const sep = mode === 0 ? 0 : mode === 2 ? 96 : split * 1.1
      const mid = 200
      const yA = mid - sep
      const yB = mid + sep
      const waveA = repeat(48, (i) => {
        const amp = Math.abs(Math.sin(i * 0.34) * Math.cos(i * 0.11)) * 68 + 8
        const on = (i > 2 && i < 20) || (i > 26 && i < 38) || i > 42
        return rect(56 + i * 11, yA - amp / 2, 6, amp, on ? '#ddff65' : '#ddff6530', 2)
      })
      const waveB = repeat(48, (i) => {
        const amp = Math.abs(Math.cos(i * 0.29) * Math.sin(i * 0.15 + 0.7)) * 64 + 8
        const on = (i > 12 && i < 30) || (i > 34 && i < 46)
        return rect(56 + i * 11, yB - amp / 2, 6, amp, on ? '#b2ffa8' : '#b2ffa830', 2)
      })
      const timeline =
        mode === 2
          ? rect(56, 336, 198, 22, '#ddff65', 3) +
            rect(188, 366, 198, 22, '#b2ffa8', 3) +
            rect(342, 336, 132, 22, '#ddff65', 3) +
            rect(430, 366, 132, 22, '#b2ffa8', 3)
          : ''
      return drawing(
        640,
        400,
        rect(0, 0, 640, 400, '#0a2673', 8) +
          `<text x="56" y="42" ${mono} font-size="13" font-weight="700" fill="#ddff65">${mode === 0 ? 'MIXED INPUT SIGNAL' : mode === 2 ? 'SPEAKER TIMELINE VIEW' : 'SEPARATED STREAMS · ' + Math.round(split) + '% SPLIT'}</text>` +
          waveB +
          waveA +
          `<text x="56" y="${Math.max(76, yA - 44)}" ${mono} font-size="11" fill="#ddff65">SPEAKER A</text>` +
          `<text x="56" y="${Math.min(326, yB + 54)}" ${mono} font-size="11" fill="#b2ffa8">SPEAKER B</text>` +
          timeline,
      )
    }
    case 'exoplanet': {
      const mode = v.mode ?? 1
      const radius = v.radius ?? 42
      const dipDepth = (radius / 100) * 145
      const pts = Array.from({ length: 100 }, (_, i) => {
        const x = 48 + i * 5.44
        const d1 = Math.abs(i - 50)
        const d2 = Math.abs(i - 22)
        const d3 = Math.abs(i - 78)
        let dip = 0
        if (mode === 1) {
          dip = d1 < 12 ? Math.cos((d1 / 12) * (Math.PI / 2)) ** 0.6 * dipDepth : 0
        } else {
          dip =
            (d2 < 6 ? Math.cos((d2 / 6) * (Math.PI / 2)) * dipDepth * 0.8 : 0) +
            (d3 < 6 ? Math.cos((d3 / 6) * (Math.PI / 2)) * dipDepth * 0.8 : 0)
        }
        const y = 200 + dip + Math.sin(i * 2.1) * 5
        return `${x.toFixed(1)},${y.toFixed(1)}`
      }).join(' ')
      const planetR = 8 + (radius / 100) * 26
      return drawing(
        640,
        400,
        rect(0, 0, 640, 400, '#14110f', 8) +
          repeat(6, (i) => `<line x1="48" y1="${150 + i * 40}" x2="592" y2="${150 + i * 40}" stroke="#ffda36" stroke-opacity=".14"/>`) +
          `<text x="48" y="40" ${mono} font-size="13" font-weight="700" fill="#ffda36">${mode === 1 ? 'FOLDED TRANSIT PROFILE' : 'RAW TESS TIME SERIES'} · ILLUSTRATIVE</text>` +
          `<circle cx="520" cy="100" r="46" fill="#ffda36"/>` +
          `<circle cx="${505 + (radius - 50) * 0.2}" cy="100" r="${planetR.toFixed(1)}" fill="#14110f"/>` +
          `<polyline points="${pts}" fill="none" stroke="#ff542f" stroke-width="4.5" stroke-linejoin="round"/>` +
          `<text x="48" y="376" ${mono} font-size="12" fill="#ffda36">FLUX DROP INDEX: ${(dipDepth / 14.5).toFixed(1)}%</text>`,
      )
    }
    case 'signify': {
      const phrase = signPhrases[v.phrase ?? 0]
      const stage = v.stage ?? 2
      return drawing(
        640,
        400,
        rect(0, 0, 640, 400, '#151515', 8) +
          `<text x="40" y="42" ${mono} font-size="13" font-weight="700" fill="#ff492c">${signStages[stage]}</text>` +
          `<text x="40" y="88" ${disp} font-size="44" fill="#f7f5ee">“${phrase[0]}”</text>` +
          repeat(4, (i) => {
            const active = i <= stage
            const x = 40 + i * 144
            return (
              rect(x, 128, 128, 84, active ? '#ff492c' : '#2a2a28', 8) +
              `<text x="${x + 14}" y="158" ${mono} font-size="12" font-weight="700" fill="${active ? '#151515' : '#888'}">STEP 0${i + 1}</text>` +
              `<text x="${x + 14}" y="186" ${sans} font-size="13" font-weight="700" fill="${active ? '#f7f5ee' : '#888'}">${['Audio In', 'ASR Text', 'TF Model', 'OpenCV'][i]}</text>`
            )
          }) +
          rect(40, 246, 560, 118, '#f7f5ee', 8) +
          `<text x="64" y="280" ${mono} font-size="12" font-weight="700" fill="#151515">ACTIVE REPRESENTATION:</text>` +
          phrase[1]
            .map(
              (tok, idx) =>
                rect(64 + idx * 176, 296, 156, 48, stage >= 2 ? '#151515' : '#dedad0', 6) +
                `<text x="${142 + idx * 176}" y="326" text-anchor="middle" ${mono} font-size="16" font-weight="700" fill="${stage >= 2 ? '#ffda36' : '#151515'}">${stage === 0 ? '~~~ WAVE ~~~' : stage === 1 ? tok : stage === 2 ? '[' + tok + ']' : 'SIGN: ' + tok}</text>`,
            )
            .join(''),
      )
    }
  }
}

function proofControls(id) {
  const settings = defaults[id]
  const options = (name, values) =>
    `<div class="choices">${values.map((label, i) => `<button data-setting="${name}" value="${i}" aria-pressed="${settings[name] === i}">${label}</button>`).join('')}</div>`
  const slide = (name, label, min, max) =>
    `<label class="fader">${label}<input type="range" data-setting="${name}" min="${min}" max="${max}" value="${settings[name]}"></label>`
  switch (id) {
    case 'campus':
      return options('view', ['Full', 'REST API', 'Real-Time']) + slide('nodes', 'Active Clients', 2, 10)
    case 'diarization':
      return options('mode', ['Mixed', 'Separated', 'Timeline']) + slide('split', 'Separation', 0, 100)
    case 'exoplanet':
      return options('mode', ['Time Series', 'Folded Dip']) + slide('radius', 'Planet Size', 10, 95)
    case 'signify':
      return (
        options(
          'phrase',
          signPhrases.map((p) => p[0]),
        ) +
        `<div class="turns" data-stage="${settings.stage}"><button data-leaf="-1" aria-label="Previous stage">${arr}</button><span role="status">${signStages[settings.stage]}</span><button data-leaf="1" aria-label="Next stage">${arr}</button></div>`
      )
  }
}

function refreshProof(el) {
  const lab = el.closest('.lab'),
    stage = lab.querySelector('.stage')
  if (el.matches('[data-setting][value]:is(button)')) {
    for (const b of el.parentElement.children) b.setAttribute('aria-pressed', b === el)
  }
  const values = {}
  lab
    .querySelectorAll('input,button[aria-pressed=true]')
    .forEach((item) => (values[item.dataset.setting] = Number(item.value)))
  const turns = lab.querySelector('.turns')
  if (turns) {
    let st = Number(turns.dataset.stage || 0)
    if (el.dataset.leaf) {
      st = (st + Number(el.dataset.leaf) + signStages.length) % signStages.length
      turns.dataset.stage = st
      turns.querySelector('span').textContent = signStages[st]
    }
    values.stage = st
  }
  stage.innerHTML = proof(projects[current].id, values)
}
