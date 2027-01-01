// Shared editorial layout components tailored to Karan Bhatt's CS & AI case studies.
function legend(p) {
  return designNotes(
    p,
    `<dl class="legend folio">
    <div><dt>Built in</dt><dd>${p.year}</dd></div>
    <div><dt>Category</dt><dd>${p.role}</dd></div>
    <div><dt>${p.liveUrl ? 'Live app' : 'Institution'}</dt><dd>${p.liveUrl ? `<button type="button" class="live-meta-link" data-jump-device><span class="live-beacon" aria-hidden="true"></span><span>Preview on device ↓</span></button>` : profile.institution}</dd></div>
    <div><dt>Technologies</dt><dd>${p.media}</dd></div>
  </dl>`,
  )
}

function decisions(p, s) {
  if (p.id === 'campus') {
    return `<div class="scroll-runway vibeu-layers-runway" data-scroll-runway="layers">
     <div class="sticky-stage">
      <section class="decisions chapter vibeu-scroll-layers" data-active-step="0">
       <div class="layers-head">
        <div>
         <span class="folio">Scroll-driven breakdown</span>
         <h2>${s.trial}</h2>
        </div>
        <div class="layers-meter">
         <span class="scroll-step-readout"><span data-layer-num>01</span> / 0${s.options.length}</span>
         <div class="layers-track" aria-hidden="true"><i></i></div>
        </div>
       </div>
       <div class="tests vibeu-layers-grid">${s.options
         .map(
           ([title, note], i) => `<div class="test layer-card${i === 0 ? ' is-revealed is-active-layer' : ''}" data-layer="${i}" style="--li:${i}">
         <div class="layer-chip-row"><span class="layer-badge">LAYER 0${i + 1}</span><span class="layer-dot" aria-hidden="true"></span></div>
         <div class="proposal" aria-hidden="true">${proposal(p.id, i)}</div>
         <div class="layer-text"><h3>${title}</h3><p>${note}</p></div>
       </div>`,
         )
         .join('')}</div>
      </section>
     </div>
    </div>`
  }
  return `<section class="decisions chapter">
   <h2 data-enter>${s.trial}</h2>
   <div class="tests">${s.options
     .map(
       ([title, note], i) => `<div class="test" data-enter>
     <div class="proposal" aria-hidden="true">${proposal(p.id, i)}</div>
     <div><h3>${title}</h3><p>${note}</p></div>
   </div>`,
     )
     .join('')}</div>
 </section>`
}

function proofSection(p, s) {
  return `<section class="lab bleed chapter">
  <div class="lab-note"><span>Interactive diagram</span><h2>${s.lab}</h2><p>${s.instruction}</p>${proofControls(p.id)}</div>
  <div class="stage" role="img" aria-label="${p.fullTitle} interactive architecture diagram">${proof(p.id)}</div>
 </section>`
}

function bulletList(items) {
  return `<ul class="resume-bullets">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`
}

function deviceShowcase(p) {
  if (!p.liveUrl) return ''
  const slices = [-7.5, -5, -2.5, 0, 2.5, 5, 7.5]
    .map((z) => `<span class="device-slice" style="--slice-z:${z}px" aria-hidden="true"></span>`)
    .join('')
  return `<section class="device-showcase" id="vibeu-device" data-device-showcase aria-label="Interactive ${p.title} mobile app preview">
    <div class="device-inner">
      <div class="device-copy" data-device-copy>
        <div class="device-anim-item">
          <span class="device-eyebrow"><i class="live-beacon" aria-hidden="true"></i>MEET ${p.title}</span>
        </div>
        <h2 class="device-anim-item">“Your campus,<br>your people,<br>your vibe.”</h2>
        <p class="device-lead device-anim-item">Discover ${p.title} and experience a more connected campus life. Explore its features, connect with friends, and experience the application yourself.</p>
        <div class="device-actions device-anim-item">
          <a href="${p.liveUrl}" target="_blank" rel="noopener" class="explore-vibeu-btn explore-vibeu-btn--native" aria-label="Explore ${p.title} live application in a new tab">
            <span class="explore-sheen" aria-hidden="true"></span>
            <span class="live-beacon" aria-hidden="true"></span>
            <span class="explore-label">Explore ${p.title}</span>
            <span class="explore-arrow" aria-hidden="true"><span class="up"></span></span>
          </a>
          <button type="button" class="device-view-toggle" data-phone-straighten aria-pressed="false">
            <span data-toggle-label>Straighten view</span>
          </button>
        </div>
        <span class="device-hint device-anim-item">Interactive screen · Tap inside the frame or open live app</span>
      </div>

      <div class="device-stage" data-phone-stage>
        <div class="device-shadow" data-phone-shadow aria-hidden="true"></div>
        <div class="device-rig" data-phone-rig>
          <div class="device-tilt" data-phone-tilt>
            <!-- Watertight rounded mid-frame slices for solid curved corners in 3D -->
            <div class="device-core" aria-hidden="true">${slices}</div>

            <!-- Extruded 3D machined titanium side walls -->
            <span class="device-edge device-edge--left" aria-hidden="true">
              <i class="edge-band edge-band--top"></i>
              <i class="rail-btn rail-btn--action"></i>
              <i class="rail-btn rail-btn--vol-up"></i>
              <i class="rail-btn rail-btn--vol-down"></i>
              <i class="edge-band edge-band--bot"></i>
            </span>
            <span class="device-edge device-edge--right" aria-hidden="true">
              <i class="edge-band edge-band--top"></i>
              <i class="rail-btn rail-btn--power"></i>
              <i class="edge-mmwave"></i>
              <i class="edge-band edge-band--bot"></i>
            </span>
            <span class="device-edge device-edge--top" aria-hidden="true">
              <i class="edge-band edge-band--side-l"></i>
              <i class="edge-mic"></i>
              <i class="edge-band edge-band--side-r"></i>
            </span>
            <span class="device-edge device-edge--bottom" aria-hidden="true">
              <i class="edge-speaker edge-speaker--l"></i>
              <i class="edge-screw"></i>
              <i class="edge-usbc"></i>
              <i class="edge-screw"></i>
              <i class="edge-speaker edge-speaker--r"></i>
            </span>

            <!-- Front Face: Titanium frame + glass bezel + live 390×844 VibeU screen -->
            <div class="device-face device-body">
              <div class="device-bezel">
                <div class="device-island" aria-hidden="true"><span class="device-lens"></span></div>
                <div class="device-screen" data-phone-screen>
                  <div class="device-boot" data-phone-boot aria-hidden="true">
                    <span class="device-boot-mark">${p.title}</span>
                    <span class="device-boot-bar"><i></i></span>
                    <small>Loading live app…</small>
                  </div>
                  <iframe
                    src="${p.liveUrl}"
                    title="${p.title} live mobile application"
                    loading="lazy"
                    allow="microphone; camera; autoplay; clipboard-read; clipboard-write"
                    referrerpolicy="no-referrer-when-downgrade"
                    data-phone-iframe
                  ></iframe>
                  <div class="device-glass-sheen" aria-hidden="true"></div>
                  <div class="device-glare" aria-hidden="true"></div>
                </div>
                <div class="device-home-bar" aria-hidden="true"></div>
              </div>
            </div>

            <!-- Back Face: Frosted titanium rear glass visible during 3D flip -->
            <div class="device-face device-back" aria-hidden="true">
              <div class="device-cam-bump">
                <span class="cam-ring cam-ring--1"></span>
                <span class="cam-ring cam-ring--2"></span>
                <span class="cam-ring cam-ring--3"></span>
                <span class="cam-flash"></span>
                <span class="cam-lidar"></span>
              </div>
              <span class="device-back-mark">${p.title}</span>
              <div class="device-back-sheen"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`
}

function stackSection(p, s) {
  const liveCta = p.liveUrl
    ? `<div class="live-launch-wrap"><a href="${p.liveUrl}" target="_blank" rel="noopener" class="explore-vibeu-btn explore-vibeu-btn--stack" aria-label="Explore ${p.title} live application in a new tab"><span class="explore-sheen" aria-hidden="true"></span><span class="live-beacon" aria-hidden="true"></span><span class="explore-label">Explore ${p.title}</span><span class="explore-arrow" aria-hidden="true"><span class="up"></span></span></a></div>`
    : ''
  return `<section class="chapter stack-spread${p.id === 'campus' ? ' vibeu-scroll-stack' : ''}">
    <div class="stack-head">
      <span class="folio">${s.object}</span>
      <h2 data-enter>${p.fullTitle}</h2>
      <p>${s.application}</p>
      ${liveCta}
    </div>
    <div class="chip-grid" aria-label="Technologies used">
      ${p.stack.map((tech, i) => `<span class="tech-chip" style="--ti:${i}"><i>0${i + 1}</i>${tech}</span>`).join('')}
    </div>
    <div class="stack-notes">
      <div><h3>Highlights</h3>${bulletList(p.bullets)}</div>
      <div><h3>Key takeaway</h3><p>${s.lesson}</p></div>
    </div>
  </section>`
}

function renderCaseBody(p, s) {
  return `<section class="chapter case-overview">
    <h2 class="ambient" data-enter>${p.lead}</h2>
    <div class="case-lead-grid">
      <span class="folio">${p.role}<br>${p.year}</span>
      <div><p>${p.brief}</p><p>${s.note}</p></div>
      <div><h3>${p.heading}</h3><p>${p.story}</p></div>
    </div>
    ${legend(p)}
  </section>
  ${deviceShowcase(p)}
  ${decisions(p, s)}
  <blockquote class="double-beat" data-enter>${s.challenge}</blockquote>
  ${proofSection(p, s)}
  ${fieldNotes(p)}
  ${stackSection(p, s)}`
}

const storyPages = {
  campus: renderCaseBody,
  diarization: renderCaseBody,
  exoplanet: renderCaseBody,
  signify: renderCaseBody,
}

function skillsSpread() {
  return `<section class="skills-spread spread">
    <div class="running folio"><span>Technical Toolkit</span><span>Karan Bhatt</span><span>NIT Jalandhar</span></div>
    <h2 class="big" data-enter>Skills &amp; Stack</h2>
    <div class="skills-grid">
      ${profile.skills
        .map(
          ([group, items], i) => `<div class="skill-card" data-enter>
        <div class="edge"><span class="folio">0${i + 1}</span><span class="folio">${items.length} items</span></div>
        <h3>${group}</h3>
        <div class="skill-tags">${items.map((x) => `<span>${x}</span>`).join('')}</div>
      </div>`,
        )
        .join('')}
    </div>
  </section>`
}

function achievementsSpread() {
  return `<section class="achievements-spread spread" id="achievements" tabindex="-1">
    <div class="running folio"><span>Recognition</span><span>Competitive Programming</span><span>Hackathons</span></div>
    <h2 class="wide" data-enter>Achievements</h2>
    <div class="ach-grid">
      ${profile.achievements
        .map(
          (item) => `<div class="ach-item" data-enter>
        <span class="folio">${item.tag}</span>
        <h3>${item.title}</h3>
        <p class="ach-sub">${item.subtitle}</p>
        <p class="copy">${item.detail}</p>
      </div>`,
        )
        .join('')}
    </div>
  </section>`
}
