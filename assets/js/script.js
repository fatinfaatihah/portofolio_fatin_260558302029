// ====== DATA (edit these to update your content) ======
const skills = [
  { icon: '🧱', name: 'HTML',        note: 'Semantic structure' },
  { icon: '🎀', name: 'CSS',         note: 'Responsive styling' },
  { icon: '⚡', name: 'JavaScript',   note: 'Interactive UI' },
  { icon: '🐘', name: 'PHP',          note: 'Server-side logic' },
  { icon: '🌸', name: 'Laravel',      note: 'MVC framework' },
  { icon: '🗄️', name: 'MySQL',        note: 'Relational databases' },
];

const projects = [
  {
    title: 'Kost Putri Winda',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    desc: 'Aplikasi manajemen kost berbasis web untuk mempermudah pemilik kost dalam mengelola data penghuni, pembayaran, dan laporan keuangan.',
    demo: 'https://kost-putriwinda.vercel.app/',
    code: 'https://github.com/fatinfaatihah/projectKosan.git',
    image: 'assets/img/webKosan1.png'
  },
  {
    title: 'Web Game Edukasi Robo Blaster Quiz Arena',
    tags: ['HTML', 'Mini Project'],
    desc: 'Game edukasi berbasis web yang menguji pengetahuan pemain melalui pertanyaan-pertanyaan seputar pengetahuan umum ataupun pengetahuan agama, dengan tema futuristik dan grafis menarik.',
    demo: 'https://robo-blaster-quiz-arena.vercel.app/',
    code: 'https://github.com/fatinfaatihah/robo-blaster-quiz-arena.git',
    image: 'assets/img/roboGame1.png'
  },
  {
    title: 'Web Game Edukasi Delivery',
    tags: ['JavaScript', 'Tailwind', 'Mini Project'],
    desc: 'Game Delivery edukasi berbasis web yang menguji pengetahuan pemain melalui pertanyaan-pertanyaan seputar pengetahuan umum yang bisa di sesuaikan dengan tingkat sekolah, dengan tema futuristik dan grafis menarik.',
    demo: 'https://portal-game-sd.vercel.app/',
    code: 'https://github.com/fatinfaatihah/gameGemini.git',
    image: 'assets/img/deliveryGame1.png'
  },
  {
    title: 'E-Report — Sistem Pengaduan Warga',
    tags: ['Web App', 'Pengaduan', 'Responsive'],
    desc: 'Platform aspirasi dan pengaduan warga berbasis web untuk melaporkan permasalahan lingkungan secara mudah, cepat, dan transparan lengkap dengan pelacakan status penanganan.',
    demo: 'https://pengaduan.fatin.my.id',
    code: 'https://github.com/fatinfaatihah/e-report.git',
    image: 'assets/img/eReport.png'
  },
  {
    title: 'IDNweb — Company Profile',
    tags: ['Company Profile', 'Web & Mobile', 'UI'],
    desc: 'Website company profile untuk layanan pengembangan web, hosting, dan inovasi aplikasi mobile dengan tampilan modern dan responsif.',
    demo: 'https://companyprofile.fatin.my.id',
    code: 'https://github.com/fatinfaatihah/companyProfile.git',
    image: 'assets/img/companyProfile.png'
  }
];

const certs = [
  { icon: '🎯', title: 'Sertifikat Pemrograman Dart Dasar', issuer: 'ID-Networkers', date: 'Oktober 2026', skill: '', link: '', image: 'assets/img/sertifikat-01.png' },
  { icon: '💻', title: 'Sertifikat Course OOP', issuer: 'ID-Networkers', date: 'Oktober 2026', skill: '', link: '', image: 'assets/img/sertifikat-02.png' },
  { icon: '⚡', title: 'Sertifikat JavaScript-Intermediate', issuer: 'HackerRank', date: 'November 2026', skill: '', link: '', image: 'assets/img/sertifikat-03.png' },
  { icon: '🎨', title: 'Sertifikat CSS-Basic', issuer: 'HackerRank', date: 'November 2026', skill: '', link: '', image: 'assets/img/sertifikat-04.png' },
  { icon: '🤖', title: 'Sertifikat Introduction to Generative AI', issuer: 'IBM SkillsBuild', date: 'November 2026', skill: '', link: '', image: 'assets/img/sertifikat-05.png' },
  { icon: '🌐', title: 'Sertifikat Website Development: Front End', issuer: 'MySkill', date: 'November 2026', skill: '', link: '', image: 'assets/img/sertifikat-06.png' },
];

// 1. RENDER SKILLS CAROUSEL
let activeSkill = 0;
let slideDirection = 'slide-right';

function renderSkillsCarousel() {
  const container = document.getElementById('skills');
  if (!container) return;

  const total = skills.length;
  const prevIdx = (activeSkill - 1 + total) % total;
  const nextIdx = (activeSkill + 1) % total;

  const slots = [
    { item: skills[prevIdx], type: 'side', dir: -1 },
    { item: skills[activeSkill], type: 'center', dir: 0 },
    { item: skills[nextIdx], type: 'side', dir: 1 }
  ];

  container.innerHTML = slots.map(s => {
    const isCenter = s.type === 'center';
    return `
      <div ${!isCenter ? `onclick="moveSkill(${s.dir})"` : ''}
           class="skill-card text-center border-4 border-navy rounded-3xl transition-all duration-300 select-none ${isCenter ? slideDirection : ''}
                  ${isCenter
                    ? 'w-72 sm:w-80 p-8 bg-white dark:bg-[#363B78] shadow-[8px_8px_0_#1E224A] scale-100 opacity-100 z-10 hover:-translate-y-2 hover:bg-pinky cursor-pointer'
                    : 'hidden sm:block w-48 p-5 bg-white/30 dark:bg-[#363B78]/30 shadow-[3px_3px_0_#1E224A]/30 scale-90 opacity-40 blur-[0.5px] overflow-hidden truncate hover:opacity-75 cursor-pointer'}">
        <span class="skill-icon inline-block ${isCenter ? 'text-5xl mb-3' : 'text-3xl mb-1'}">${s.item.icon}</span>
        <b class="block ${isCenter ? 'text-2xl' : 'text-base'}">${s.item.name}</b>
        <small class="block ${isCenter ? 'text-sm mt-1 opacity-85' : 'text-xs opacity-70'}">${isCenter ? s.item.note : ''}</small>
        ${isCenter ? '<span class="skill-card-extra"></span><span class="skill-card-extra"></span>' : ''}
      </div>
    `;
  }).join('');
}

function moveSkill(step) {
  const total = skills.length;
  slideDirection = step > 0 ? 'slide-left' : 'slide-right';
  activeSkill = (activeSkill - step + total) % total;
  renderSkillsCarousel();
}

renderSkillsCarousel();

// 2. RENDER PROJECTS (MAKS 3 DI AWAL + TOMBOL MUAT LEBIH BANYAK)
const INITIAL_PROJECTS_COUNT = 3;
let showAllProjects = false;

function renderProjects() {
  const projectGrid = document.getElementById('projectGrid');
  const loadMoreWrap = document.getElementById('projectLoadMoreWrap');
  if (!projectGrid) return;

  const visibleProjects = showAllProjects
    ? projects
    : projects.slice(0, INITIAL_PROJECTS_COUNT);

  const tilts = [
    '-rotate-2 md:translate-y-3',
    'rotate-1 md:-translate-y-4',
    '-rotate-1 md:translate-y-1'
  ];
  const tabColors = ['bg-pinky', 'bg-sky2', 'bg-lav', 'bg-pinky', 'bg-sky2'];

  projectGrid.innerHTML = visibleProjects.map((p, i) => {
    const tiltClass = tilts[i % tilts.length];
    const num = String(i + 1).padStart(2, '0');
    const tagBg = tabColors[i % tabColors.length];

    return `
      <article class="paper-card relative w-full md:w-[calc(33.333%-18px)] flex flex-col justify-between
                      bg-white dark:bg-[#363B78] border-4 border-navy rounded-2xl p-5 pt-7
                      shadow-[8px_8px_0_#1E224A] dark:shadow-[8px_8px_0_#0F1230]
                      ${tiltClass} hover:rotate-0 hover:-translate-y-2 hover:shadow-[12px_12px_0_#1E224A]">
        <div class="binder-clip"></div>
        <div>
          <div class="h-40 flex items-center justify-center text-5xl bg-gradient-to-br from-sky2 to-pinky border-[3px] border-navy rounded-xl overflow-hidden mb-4 text-navy">
            ${p.image ? `<img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover">` : '🖼️'}
          </div>
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="font-serif italic font-black text-2xl text-navy dark:text-pinky">${num}</span>
            <div class="flex flex-wrap justify-end">${p.tags.map(t => `<span class="tag ${tagBg} !mb-0 text-[10px] px-2 py-0.5">${t}</span>`).join('')}</div>
          </div>
          <h3 class="font-serif font-bold text-xl my-1.5 leading-snug">${p.title}</h3>
          <p class="text-xs sm:text-sm mb-5 opacity-90">${p.desc}</p>
        </div>
        <div class="flex flex-wrap gap-2 pt-2 border-t-2 border-dashed border-navy/25 dark:border-white/25">
          <a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-sm flex-1 text-center py-1.5 text-xs">Live Demo</a>
          <a href="${p.code}" target="_blank" rel="noopener" class="btn btn-sm !bg-sky2 flex-1 text-center py-1.5 text-xs">Source Code</a>
        </div>
      </article>
    `;
  }).join('');

  if (loadMoreWrap) {
    if (projects.length > INITIAL_PROJECTS_COUNT) {
      const remaining = projects.length - INITIAL_PROJECTS_COUNT;
      loadMoreWrap.innerHTML = `
        <button type="button" onclick="toggleAllProjects(event)" class="btn btn-sm !bg-white dark:!bg-sky2">
          ${showAllProjects ? 'Tampilkan Lebih Sedikit ↑' : `Muat Lebih Banyak ↓`}
        </button>
      `;
    } else {
      loadMoreWrap.innerHTML = '';
    }
  }
}

function toggleAllProjects(event) {
  if (event) event.stopPropagation();
  showAllProjects = !showAllProjects;
  renderProjects();
}

renderProjects();

// 3. RENDER CERTIFICATES (MAKS 5 DI AWAL + TOMBOL MUAT LEBIH BANYAK)
const INITIAL_CERTS_COUNT = 5;
let showAllCerts = false;

function renderCertificates() {
  const certGrid = document.getElementById('certGrid');
  const loadMoreWrap = document.getElementById('certLoadMoreWrap');
  if (!certGrid) return;

  const visibleCerts = showAllCerts
    ? certs
    : certs.slice(0, INITIAL_CERTS_COUNT);

  const fanAngles = ['-rotate-3 translate-y-3', '-rotate-1 translate-y-1', 'rotate-0 -translate-y-1', 'rotate-1 translate-y-1', 'rotate-3 translate-y-3'];
  const tabColors = ['bg-pinky', 'bg-sky2', 'bg-lav', 'bg-pinky', 'bg-sky2'];

  certGrid.innerHTML = visibleCerts.map((c, i) => {
    const angle = fanAngles[i % fanAngles.length];
    const tabBg = tabColors[i % tabColors.length];

    return `
      <article class="cert-deck-card relative w-full text-center flex flex-col justify-between
                      bg-white dark:bg-[#363B78] border-4 border-navy rounded-2xl overflow-hidden
                      shadow-[6px_6px_0_#1E224A] dark:shadow-[6px_6px_0_#0F1230]
                      ${angle} hover:!rotate-0 hover:!-translate-y-6 hover:scale-105 hover:z-30 hover:shadow-[12px_12px_0_#1E224A] cursor-pointer"
               data-cert="${i}">
        <div class="${tabBg} border-b-4 border-navy px-3 py-2 flex items-center justify-between text-navy font-extrabold text-xs">
          <span>CERT_0${i + 1}</span>
        </div>
        <div class="p-3.5 flex flex-col justify-between flex-grow gap-3">
          <div class="flex flex-col items-center gap-1.5 mt-1">
            <span class="text-4xl mb-1">${c.icon}</span>
            <h3 class="font-serif font-bold text-sm xl:text-base leading-snug line-clamp-2">${c.title}</h3>
            <small class="opacity-80 text-[11px] font-semibold">${c.issuer}</small>
            <span class="px-2.5 py-0.5 bg-navy/10 dark:bg-white/10 rounded-full text-[10px] font-bold">${c.date}</span>
          </div>
          <button class="btn btn-sm w-full py-1.5 text-xs mt-2" data-cert="${i}">Open File</button>
        </div>
      </article>
    `;
  }).join('');

  if (loadMoreWrap) {
    if (certs.length > INITIAL_CERTS_COUNT) {
      const remaining = certs.length - INITIAL_CERTS_COUNT;
      loadMoreWrap.innerHTML = `
        <button type="button" onclick="toggleAllCerts(event)" class="btn btn-sm !bg-white dark:!bg-sky2">
          ${showAllCerts ? 'Tampilkan Lebih Sedikit ↑' : `Muat Lebih Banyak ↓`}
        </button>
      `;
    } else {
      loadMoreWrap.innerHTML = '';
    }
  }
}

function toggleAllCerts(event) {
  if (event) event.stopPropagation();
  showAllCerts = !showAllCerts;
  renderCertificates();
}

renderCertificates();

// ====== CREDENTIAL MODAL ======
const modal = document.getElementById('modal');
const openModal = (i) => {
  const c = certs[i];
  document.getElementById('modalTitle').textContent = `cert_0${i + 1}.png`;
  document.getElementById('modalText').textContent = `${c.title} — ${c.issuer}, ${c.date}`;
  document.getElementById('modalLink').href = c.image;

  document.getElementById('modalPreview').innerHTML = c.image
    ? `<img src="${c.image}" alt="${c.title}" title="Klik untuk memperbesar"
            onclick="window.open('${c.image}', '_blank')"
            class="w-full h-full object-contain cursor-zoom-in transition hover:scale-105">`
    : c.icon;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

const closeModal = () => {
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
};

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cert]');
  if (b) openModal(+b.dataset.cert);
  if (e.target === modal) closeModal();
});

const modalClose = document.getElementById('modalClose');
if (modalClose) modalClose.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => e.key === 'Escape' && closeModal());

// ====== DARK MODE TOGGLE (SEJAJAR DI NAVBAR ATAS) ======
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const syncIcon = () => {
  if (themeBtn) themeBtn.textContent = root.classList.contains('dark') ? '☀️' : '🌙';
};

if (themeBtn) {
  themeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    root.classList.toggle('dark');
    localStorage.theme = root.classList.contains('dark') ? 'dark' : 'light';
    syncIcon();
  });
}
syncIcon();

const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ====== FITUR INTERAKTIF STIKER (AUTO HILANG 10 DETIK) ======
let activeStickerEmoji = '⭐';
const STICKER_STORAGE_KEY = 'fatin_cursor_stickers';
const STICKER_LIFETIME_MS = 10 * 1000;

function setSticker(emoji, event) {
  if (event) event.stopPropagation();
  activeStickerEmoji = emoji;
}

let stickerLayer = document.getElementById('stickerLayer');
if (!stickerLayer) {
  stickerLayer = document.createElement('div');
  stickerLayer.id = 'stickerLayer';
  stickerLayer.style.position = 'absolute';
  stickerLayer.style.top = '0';
  stickerLayer.style.left = '0';
  stickerLayer.style.width = '100%';
  stickerLayer.style.height = '100%';
  stickerLayer.style.pointerEvents = 'none';
  stickerLayer.style.zIndex = '10';
  document.body.style.position = 'relative';
  document.body.appendChild(stickerLayer);
}

let userStickers = JSON.parse(localStorage.getItem(STICKER_STORAGE_KEY)) || [];

function saveStickers() {
  try {
    localStorage.setItem(STICKER_STORAGE_KEY, JSON.stringify(userStickers));
  } catch (_) {}
}

function drawStickers() {
  stickerLayer.innerHTML = userStickers.map((stk, idx) => `
    <div class="placed-sticker absolute select-none text-2xl sm:text-3xl cursor-pointer hover:scale-125 transition"
         style="left: ${stk.x}px; top: ${stk.y}px; transform: translate(-50%, -50%) rotate(${stk.rot}deg); pointer-events: auto;"
         title="Klik untuk hapus stiker ini" onclick="removeOneSticker(${idx}, event)">
      ${stk.emoji}
    </div>
  `).join('');
}

document.addEventListener('click', (e) => {
  if (
    e.target.closest('button') ||
    e.target.closest('a') ||
    e.target.closest('input') ||
    e.target.closest('textarea') ||
    e.target.closest('#stickerToolbar') ||
    e.target.closest('#noteModal') ||
    e.target.closest('#cvModal') ||
    e.target.closest('#modal')
  ) {
    return;
  }

  const x = e.pageX;
  const y = e.pageY;
  const rot = Math.floor(Math.random() * 50) - 25;

  userStickers.push({ emoji: activeStickerEmoji, x, y, rot, createdAt: Date.now() });
  saveStickers();
  drawStickers();
});

function removeOneSticker(index, event) {
  if (event) event.stopPropagation();
  userStickers.splice(index, 1);
  saveStickers();
  drawStickers();
}

function undoSticker(event) {
  if (event) event.stopPropagation();
  if (userStickers.length > 0) {
    userStickers.pop();
    saveStickers();
    drawStickers();
  }
}

function setCustomEmoji(inputElement, event) {
  if (event) event.stopPropagation();
  const val = inputElement.value.trim();
  if (val !== '') {
    activeStickerEmoji = val;
  }
}

setInterval(() => {
  const now = Date.now();
  const beforeLen = userStickers.length;
  userStickers = userStickers.filter((stk) => {
    if (!stk) return false;
    if (typeof stk.createdAt !== 'number') {
      stk.createdAt = now;
      return true;
    }
    return now - stk.createdAt < STICKER_LIFETIME_MS;
  });

  if (userStickers.length !== beforeLen) {
    saveStickers();
    drawStickers();
  }
}, 1000);

drawStickers();

// ====== POP-UP PILIHAN LIHAT CV ======
const cvModal = document.getElementById('cvModal');
const closeCvModalBtn = document.getElementById('closeCvModal');

function openCvModal() {
  if (!cvModal) return;
  cvModal.classList.remove('hidden');
  cvModal.classList.add('flex');
}

function closeCvModal() {
  if (!cvModal) return;
  cvModal.classList.add('hidden');
  cvModal.classList.remove('flex');
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-cv-trigger]');
  if (trigger) {
    e.preventDefault();
    e.stopPropagation();
    openCvModal();
    return;
  }

  if (e.target === cvModal) {
    closeCvModal();
  }
});

if (closeCvModalBtn) {
  closeCvModalBtn.addEventListener('click', closeCvModal);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCvModal();
});

// ====== FITUR LEAVE A NOTE & CORET-CORET (2 TAB) ======
const noteModal = document.getElementById('noteModal');
const noteList = document.getElementById('noteList');
let visitorNotes = JSON.parse(localStorage.getItem('fatin_mini_notes')) || [
  { author: 'Visitor', message: 'Keren banget portofolionya, stikernya seru!' }
];

function switchNoteTab(tab, event) {
  if (event) event.stopPropagation();
  const notePanel = document.getElementById('noteTabPanel');
  const sketchPanel = document.getElementById('sketchTabPanel');
  const tabNoteBtn = document.getElementById('tabNoteBtn');
  const tabSketchBtn = document.getElementById('tabSketchBtn');
  if (!notePanel || !sketchPanel) return;

  const isSketch = tab === 'sketch';
  notePanel.classList.toggle('hidden', isSketch);
  sketchPanel.classList.toggle('hidden', !isSketch);

  if (tabNoteBtn && tabSketchBtn) {
    tabNoteBtn.classList.toggle('!bg-white', isSketch);
    tabSketchBtn.classList.toggle('!bg-white', !isSketch);
  }

  if (isSketch && typeof window.fitSketchCanvas === 'function') {
    requestAnimationFrame(() => window.fitSketchCanvas());
  }
}

function renderVisitorNotes() {
  if (!noteList) return;
  if (visitorNotes.length === 0) {
    noteList.innerHTML = '<p class="opacity-60 text-center py-2">Belum ada catatan. Jadilah yang pertama nulis!</p>';
    return;
  }

  noteList.innerHTML = visitorNotes.map((n, idx) => `
    <div class="p-2.5 rounded-xl bg-lav/25 dark:bg-[#2A2E63] border-2 border-navy flex items-start justify-between gap-2">
      <div>
        <span class="font-extrabold block">${n.author}</span>
        <span class="opacity-90 break-words">${n.message}</span>
      </div>
      <button type="button" onclick="deleteVisitorNote(${idx}, event)" title="Hapus catatan"
              class="text-[11px] font-black px-1.5 py-0.5 bg-white text-navy border-2 border-navy rounded-md hover:bg-pinky shrink-0 cursor-pointer">×</button>
    </div>
  `).join('');
}

function toggleNoteModal(event) {
  if (event) event.stopPropagation();
  if (!noteModal) return;
  noteModal.classList.remove('hidden');
  noteModal.classList.add('flex');
  switchNoteTab('note');
  renderVisitorNotes();
}

function closeNoteModal(event) {
  if (event) event.stopPropagation();
  if (!noteModal) return;
  noteModal.classList.add('hidden');
  noteModal.classList.remove('flex');
}

function addVisitorNote(event) {
  event.preventDefault();
  event.stopPropagation();

  const authorInput = document.getElementById('noteAuthor');
  const msgInput = document.getElementById('noteMessage');
  if (!msgInput) return;

  const message = msgInput.value.trim();
  const author = (authorInput && authorInput.value.trim()) ? authorInput.value.trim() : 'Anonymous';
  if (!message) return;

  visitorNotes.unshift({ author, message });
  localStorage.setItem('fatin_mini_notes', JSON.stringify(visitorNotes));

  if (authorInput) authorInput.value = '';
  msgInput.value = '';
  renderVisitorNotes();
}

function deleteVisitorNote(index, event) {
  if (event) event.stopPropagation();
  visitorNotes.splice(index, 1);
  localStorage.setItem('fatin_mini_notes', JSON.stringify(visitorNotes));
  renderVisitorNotes();
}

if (noteModal) {
  noteModal.addEventListener('click', (e) => {
    if (e.target === noteModal) closeNoteModal(e);
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeNoteModal();
});

// ====== CURSOR & SENTUHAN LAYAR (HP + LAPTOP TOUCHSCREEN + MOUSE) ======
(function initRetroCursorTrail() {
  const icons = ['✦', '★', '✿', '⋆', '✨'];
  const colors = ['#FF8FB1', '#7CC6FE', '#B892FF', '#FFD166', '#6EE7B7'];
  let lastTrail = 0;
  let activeTrails = 0;
  const MAX_TRAILS = 28;

  function spawnTrail(clientX, clientY, isTouch) {
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return;
    const now = performance.now();
    const minGap = isTouch ? 45 : 48;
    if (now - lastTrail < minGap || activeTrails >= MAX_TRAILS) return;
    lastTrail = now;

    activeTrails++;
    const el = document.createElement('span');
    el.className = 'cursor-trail';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.fontSize = isTouch ? '18px' : '15px';

    el.style.setProperty('--tx', `${clientX}px`);
    el.style.setProperty('--ty', `${clientY}px`);
    el.style.setProperty('--tdx', `${Math.floor(Math.random() * 24 - 12)}px`);
    el.style.setProperty('--tdy', `${Math.floor(Math.random() * -24 - 6)}px`);
    el.style.setProperty('--trot', `${Math.floor(Math.random() * 70 - 35)}deg`);

    document.body.appendChild(el);
    el.addEventListener(
      'animationend',
      () => {
        el.remove();
        activeTrails = Math.max(0, activeTrails - 1);
      },
      { once: true }
    );
  }

  document.addEventListener(
    'pointermove',
    (e) => {
      spawnTrail(e.clientX, e.clientY, e.pointerType === 'touch');
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerdown',
    (e) => {
      spawnTrail(e.clientX, e.clientY, e.pointerType === 'touch');
    },
    { passive: true }
  );

  document.addEventListener(
    'touchstart',
    (e) => {
      const touch = e.touches && e.touches[0];
      if (touch) spawnTrail(touch.clientX, touch.clientY, true);
    },
    { passive: true }
  );

  document.addEventListener(
    'touchmove',
    (e) => {
      const touch = e.touches && e.touches[0];
      if (touch) spawnTrail(touch.clientX, touch.clientY, true);
    },
    { passive: true }
  );
})();

// ====== KOLOM CORET-CORETAN DI DALAM LEAVE A NOTE (1 GORESAN = 1 WARNA) ======
(function initRetroSketchPad() {
  const canvas = document.getElementById('retroSketchCanvas');
  const clearBtn = document.getElementById('sketchClearBtn');
  const saveBtn = document.getElementById('sketchSaveBtn');
  if (!canvas) return;

  const strokeColors = ['#FF7AA2', '#6BB8FF', '#9B7BFF', '#F5B942', '#2E8B6E', '#FF9E64', '#4ECDC4'];
  let colorIndex = 0;

  const ctx = canvas.getContext('2d');
  let drawing = false;

  function fitCanvas() {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const snapshot = canvas.width > 0 && canvas.height > 0 ? canvas.toDataURL() : null;
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;

    if (snapshot) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
      img.src = snapshot;
    }
  }

  window.fitSketchCanvas = fitCanvas;

  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      fitCanvas();
    }).observe(canvas);
  } else {
    window.addEventListener('resize', fitCanvas);
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    drawing = true;
    const p = getPos(e);
    ctx.strokeStyle = strokeColors[colorIndex % strokeColors.length];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + 0.1, p.y + 0.1);
    ctx.stroke();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {}
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    e.stopPropagation();
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });

  function stopDrawing(e) {
    if (e) e.stopPropagation();
    if (!drawing) return;
    drawing = false;
    ctx.closePath();
    colorIndex++;
  }

  canvas.addEventListener('pointerup', stopDrawing);
  canvas.addEventListener('pointercancel', stopDrawing);

  clearBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
  });

  saveBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = canvas.getBoundingClientRect();
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ectx = exportCanvas.getContext('2d');
    const ratio = window.devicePixelRatio || 1;
    ectx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ectx.fillStyle = '#FFFDF9';
    ectx.fillRect(0, 0, rect.width, rect.height);
    ectx.drawImage(canvas, 0, 0, rect.width, rect.height);

    const link = document.createElement('a');
    link.download = 'fatin-guest-sketch.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  });
})();
// ====== BATASI CARD STIKER AGAR BERHENTI TEPAT DI ATAS FOOTER ======
(function initStickerToolbarFooterStop() {
  const toolbar = document.getElementById('stickerToolbar');
  const footer = document.querySelector('footer');
  if (!toolbar || !footer) return;

  function getDefaultBottom() {
    return window.innerWidth <= 640 ? 8 : 16;
  }

  function updateToolbarPosition() {
    const baseBottom = getDefaultBottom();
    const toolbarHeight = toolbar.offsetHeight || 56;
    const footerRect = footer.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Jarak dari bawah layar ke tepi atas footer
    const spaceAboveFooter = viewportHeight - footerRect.top;

    // Jika bagian atas footer sudah masuk ke layar dan menyentuh batas bawah toolbar,
    // dorong toolbar ke atas supaya berhenti tepat di atas footer (dengan jarak 8px)
    if (spaceAboveFooter > 0) {
      const minBottom = spaceAboveFooter + 8;
      toolbar.style.bottom = `${Math.max(baseBottom, minBottom)}px`;
    } else {
      toolbar.style.bottom = `${baseBottom}px`;
    }
  }

  window.addEventListener('scroll', updateToolbarPosition, { passive: true });
  window.addEventListener('resize', updateToolbarPosition, { passive: true });

  if ('ResizeObserver' in window) {
    new ResizeObserver(updateToolbarPosition).observe(toolbar);
  }

  requestAnimationFrame(updateToolbarPosition);
  setTimeout(updateToolbarPosition, 200);
})();