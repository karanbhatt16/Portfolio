// Page spreads for Karan Bhatt's developer & AI portfolio.
const markSvg = (fill, ink) =>
  'data:image/svg+xml,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="48" fill="${fill}"/>
    <g stroke="${ink}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M35 33L18 50L35 67"/>
      <path d="M65 33L82 50L65 67"/>
      <path d="M56 26L44 74"/>
    </g></svg>`)

const badgeMark = `<img class="flower" src="${markSvg('#ffffff', '#11110f')}" alt="">`
const jump = '<span class="up"></span>'
const aboutLink = '<a href="#about" class="action">Profile &amp; resume ' + jump + '</a>'
const resumeLink = (label = 'Download resume (PDF)') =>
  `<a href="${RESUME_URL}" target="_blank" rel="noopener" class="action">${label} ${jump}</a>`

const invitation = (light = false) => `<section class="invite">
  <div class="edge"><span>Open to internships &amp; collaborations</span><span>${profile.cityFull}</span></div>
  <a class="hello" href="#contact" aria-label="Say hello and visit the contact page">${light ? 'Say hello!' : lettering('Say hello!')}</a>
  <div class="edge"><div class="invite-links"><a class="action" href="#contact">Drop a line ${jump}</a>${resumeLink('Resume PDF')}</div><button data-top>Return to top ↑</button></div>
</section>`

function homeSpreads() {
  return `<section class="start spread"><div data-enter>
    <span>Hello, I’m ${profile.name}</span>
    <h2 class="big">I build full-stack apps, AI pipelines &amp; clean algorithmic systems.</h2>
    <p class="copy">${profile.summary}</p>
    <div class="cta-row">${aboutLink}${resumeLink('View resume (PDF)')}</div>
  </div><a href="#about" class="snapshot" aria-label="View profile and resume for ${profile.name}"><img src="${introPosterUri()}" alt="Summary metrics: 700+ LeetCode solved, 1610 LeetCode rating, 1391 Codeforces rating, 8.76 CGPA at NIT Jalandhar.">${badgeMark}</a></section>
  <section class="shelf spread">
    <h2 class="wide" data-enter>${lettering('In code')}</h2>
    <div class="edge"><span>Four selected engineering &amp; AI projects</span><a href="#index">${grid} Project index</a></div>
    <div class="prints">${projects
      .map(
        (p, i) => `<a href="#case/${p.id}" data-enter class="print">
      <div><img src="${posterUri(p.id)}" alt="${p.alt}" loading="lazy"></div><div class="edge"><span>${num(i + 1)} / ${p.fullTitle}</span><span>${p.media} ${jump}</span></div>
    </a>`,
      )
      .join('')}</div>
  </section>
  <section class="folder spread">
    <div class="stack">
      ${profile.achievements.map((item, i) => `<button aria-label="View next achievement: ${item.title}" data-turn ${i ? 'inert' : ''} style="--card:${i}"><img src="${achievementPosterUri(i)}" alt="${item.detail}"></button>`).join('')}
    </div>
    <div>
      <span>Competitive programming &amp; hackathons</span><h2 class="big">Milestones</h2>
      <p class="copy">Recognized in coding competitions and hackathons at NIT Jalandhar, with 700+ DSA problems solved on LeetCode and active competitive programming participation.</p>
      <div class="flip"><button data-turn aria-label="Show next milestone">${arr}</button><span role="status">01 / ${profile.achievements[0].title}</span></div>
      <a class="action" href="#about" data-jump="achievements">See all achievements ${jump}</a>
    </div>
  </section>${invitation()}`
}

function photo(src, alt, caption, cls = '', top = false) {
  return `<figure class="${cls}" ${top ? '' : 'data-enter'}>
  <button class="zoom" aria-label="Open larger visual, ${caption}" data-photo-name="${caption}"><img src="${src}" alt="${alt}" ${top ? 'fetchpriority="high"' : 'loading="lazy"'}><span aria-hidden="true">+</span></button>
  <figcaption>${caption}</figcaption>
 </figure>`
}

function study(p) {
  const s = stories[p.id],
    next = projects[(current + 1) % total]
  const back = history.state?.origin === 'index' ? 'index' : 'work'
  return `<article class="study ${p.id}" style="--plate:${s.plate};--ink:${s.ink}">
  <div class="case-top"><a href="#${back}" class="back">${arr} Return to ${back}</a><div class="case-top-right">${p.liveUrl ? `<a class="live-top-pill" href="${p.liveUrl}" target="_blank" rel="noopener" aria-label="Explore ${p.title} live application in a new tab"><span class="live-beacon" aria-hidden="true"></span><span class="live-pill-label">Explore ${p.title}</span><span class="up" aria-hidden="true"></span></a>` : ''}<span>${p.role} · ${p.year}</span></div></div>
  <h1>${lettering(p.title)}</h1>
  ${photo(posterUri(p.id), p.alt, p.caption, 'outcome', true)}
  <div class="chapters" aria-label="Jump to project chapters">
    ${['Overview', 'Layers', 'Live lab', 'Stack'].map((n, i) => `<button data-chapter="${i}">${n}</button>`).join('')}
    <button data-top aria-label="Scroll to top">↑</button>
  </div>
  ${storyPages[p.id](p, s)}
  <a class="next" href="#case/${next.id}"><span>Up next ${arr}</span>${lettering(next.title)}</a>
 </article>${footer}`
}

function about() {
  return `<article class="about">
    <h1>${lettering('Karan Bhatt')}</h1>
    <div class="portrait"><img src="${portraitPosterUri()}" alt="Monogram poster for Karan Bhatt, B.Tech Computer Science and Engineering at NIT Jalandhar."><img class="sticker" src="mark.svg" alt=""></div>
    <div class="bio">
      <h2>Computer Science undergraduate at NIT Jalandhar.</h2>
      <p>${profile.summary}</p>
      <div class="cta-row">
        <a class="action" href="#contact">Write to me ${jump}</a>
        ${resumeLink('Download resume (PDF)')}
      </div>
      <div class="stats-strip" aria-label="Key highlights">
        ${profile.stats.map(([val, label]) => `<div><strong>${val}</strong><span>${label}</span></div>`).join('')}
      </div>
    </div>
  </article>
  <section class="life resume spread">
    <div class="running folio"><span>Education</span><span>Academic Record</span><span>2023 – 2029</span></div>
    <h2 class="big">Education</h2>
    <span>Coursework &amp; academic foundation across Jalandhar and Haldwani</span>
    ${profile.education
      .map(
        (ed) => `<div class="career" data-enter>
      <span class="ed-year">${ed.period}</span>
      <div><h3>${ed.school}</h3><p class="ed-loc">${ed.location}</p></div>
      <div><p class="copy ed-degree">${ed.degree}</p><p class="ed-score">${ed.score}</p></div>
    </div>`,
      )
      .join('')}
  </section>
  ${skillsSpread()}
  ${achievementsSpread()}
  <section class="profiles-strip spread">
    <div class="running folio"><span>Listed on resume</span><span>Online profiles</span><span>Reach out for URLs</span></div>
    <h2 class="big" data-enter>Profiles &amp; Links</h2>
    <div class="handle-grid">
      ${profile.handles.map((h, i) => `<div class="handle-tile"><span class="folio">0${i + 1}</span><strong>${h}</strong><span class="folio">${h === 'LeetCode' ? '700+ solved · 1610' : h === 'Codeforces' ? 'Rating 1391' : 'Karan Bhatt'}</span></div>`).join('')}
    </div>
    <p class="copy profiles-note">Direct email: <a class="inline-link" href="mailto:${profile.email}">${profile.email}</a> · Phone: <a class="inline-link" href="tel:${profile.phoneHref}">${profile.phone}</a></p>
  </section>
  ${invitation(true)}`
}

function contact() {
  return `<article class="contact">
  <h1>${lettering('Say hello!')}</h1>
  <div class="mail">
    <div>
      <h2>Let’s build something sharp.</h2>
      <p>Reach out regarding software engineering internships, full-stack or AI/ML collaborations, hackathons, or competitive programming.</p>
      <a class="email" href="mailto:${profile.email}">${profile.email}</a>
      <div class="copy-row"><button data-copy="address" class="action">Copy email</button><span role="status"></span></div>
      <a class="email phone-link" href="tel:${profile.phoneHref}">${profile.phone}</a>
      <div class="copy-row"><button data-copy="phone" class="action">Copy phone</button><span role="status"></span></div>
      <div class="copy-row resume-row">${resumeLink('Download resume (PDF)')}</div>
    </div>
    <form class="postcard">
      <div class="edge"><h2>Note to Karan</h2><button type="button" class="stamp" data-stamp aria-label="Cycle stamp badge"><img src="${stampSvgUri(0)}" alt=""></button></div>
      <label>Name<input required name="sender" maxlength="70" autocomplete="name" placeholder="Your name"></label>
      <label>Topic<select name="subject"><option>Software Internship</option><option>Full-Stack Collaboration</option><option>AI &amp; ML Project</option><option>Hackathon Team</option><option>General Inquiry</option></select></label>
      <label>Message<textarea name="note" rows="4" maxlength="850" required placeholder="Tell me about the role, project, or idea…"></textarea></label>
      <div class="edge"><button type="submit" class="action">Launch email draft ${jump}</button><button type="button" data-copy="draft">Copy message</button></div>
      <span role="status"></span>
    </form>
  </div>
  <div class="questions">
    <h2>Quick answers</h2><div>
    ${[
      [
        'What are you currently studying?',
        'I am pursuing a B.Tech in Computer Science and Engineering at Dr. B.R. Ambedkar National Institute of Technology Jalandhar (2025 – 2029) with a current CGPA of 8.76 / 10.',
      ],
      [
        'What technologies do you work with most?',
        'Languages: C, C++, Java, Python, JavaScript, Dart, and Rust. Full-stack: Node.js, Express.js, REST APIs, Flutter, MySQL, and Firebase Firestore. AI/ML: PyTorch, TensorFlow, Scikit-learn, OpenCV, NumPy, Pandas, Matplotlib, Astropy, and Lightkurve.',
      ],
      [
        'Where can I read the full resume?',
        'You can open or download the original one-page PDF resume directly from any Resume PDF button on this site, including right above this section.',
      ],
    ]
      .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
      .join('')}
    </div>
  </div>
 </article><footer><a href="#index">${grid} Project archive</a>${aboutLink}</footer>`
}
