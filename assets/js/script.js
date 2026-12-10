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
  }
];

const certs = [
  { icon: '🎯', title: 'Sertifikat Pemrograman Dart Dasar', issuer: 'ID-Networkers', date: 'Oktober 2026', skill: '', link: '', image: 'assets/img/sertifikat-01.png' },
  { icon: '💻', title: 'Sertifikat Course OOP', issuer: 'ID-Networkers', date: 'Oktober 2026', skill: '', link: '', image: 'assets/img/sertifikat-02.png' },
  { icon: '⚡', title: 'Sertifikat JavaScript-Intermediate', issuer: 'HackerRank', date: 'November 2026', skill: '', link: '', image: 'assets/img/sertifikat-03.png' },
  { icon: '🎨', title: 'Sertifikat CSS-Basic', issuer: 'HackerRank', date: 'November 2026', skill: '', link: '', image: 'assets/img/sertifikat-04.png' },
  { icon: '🤖', title: 'Sertifikat Introduction to Generative AI', issuer: 'IBM SkillsBuild', date: 'November 2026', skill: '', link: '', image: 'assets/img/sertifikat-05.png' },
];

// ====== RENDER HELPER ======
const winBar = (name) =>
  `<div class="tb"><span>${name}</span><div class="bt"><i>–</i><i>□</i><i>×</i></div></div>`;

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

// 2. RENDER PROJECTS (Scrapbook Layout dengan Penjepit Kertas & Hover Mandiri)
const projectGrid = document.getElementById('projectGrid');
if (projectGrid) {
  projectGrid.innerHTML = projects.map((p, i) => {
    const tilts = [
      '-rotate-2 md:translate-y-3', 
      'rotate-1 md:-translate-y-4', 
      '-rotate-1 md:translate-y-1'
    ];
    const tiltClass = tilts[i % tilts.length];
    const num = String(i + 1).padStart(2, '0');

    return `
      <article class="paper-card relative w-full md:w-[calc(33.333%-18px)] flex flex-col justify-between
                      bg-white dark:bg-[#363B78] border-4 border-navy rounded-2xl p-5 pt-7
                      shadow-[8px_8px_0_#1E224A] dark:shadow-[8px_8px_0_#0F1230]
                      ${tiltClass} hover:rotate-0 hover:-translate-y-2 hover:shadow-[12px_12px_0_#1E224A]">

        <!-- Penjepit Kertas Pink di Atas -->
        <div class="binder-clip"></div>

        <div>
          <!-- Bingkai Foto Preview Proyek -->
          <div class="h-40 flex items-center justify-center text-5xl bg-gradient-to-br from-sky2 to-pinky border-[3px] border-navy rounded-xl overflow-hidden mb-4 text-navy">
            ${p.image ? `<img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover">` : '🖼️'}
          </div>

          <!-- Nomor Urut Besar + Tags -->
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="font-serif italic font-black text-2xl text-navy dark:text-pinky">${num}</span>
            <div class="flex flex-wrap justify-end">${p.tags.map(t => `<span class="tag !mb-0 text-[10px] px-2 py-0.5">${t}</span>`).join('')}</div>
          </div>

          <h3 class="font-serif font-bold text-xl my-1.5 leading-snug">${p.title}</h3>
          <p class="text-xs sm:text-sm mb-5 opacity-90">${p.desc}</p>
        </div>

        <!-- Tombol Live Demo & Source Code -->
        <div class="flex flex-wrap gap-2 pt-2 border-t-2 border-dashed border-navy/25 dark:border-white/25">
          <a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-sm flex-1 text-center py-1.5 text-xs">Live Demo</a>
          <a href="${p.code}" target="_blank" rel="noopener" class="btn btn-sm !bg-sky2 flex-1 text-center py-1.5 text-xs">Source Code</a>
        </div>
      </article>
    `;
  }).join('');
}

// 3. RENDER CERTIFICATES (Interactive Fan / Archive Deck)
const certGrid = document.getElementById('certGrid');
if (certGrid) {
  const fanAngles = ['-rotate-3 translate-y-3', '-rotate-1 translate-y-1', 'rotate-0 -translate-y-1', 'rotate-1 translate-y-1', 'rotate-3 translate-y-3'];
  const tabColors = ['bg-pinky', 'bg-sky2', 'bg-lav', 'bg-pinky', 'bg-sky2'];

  certGrid.innerHTML = certs.map((c, i) => {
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
}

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

// ====== DARK MODE TOGGLE ======
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const syncIcon = () => {
  if (themeBtn) themeBtn.textContent = root.classList.contains('dark') ? '☀️' : '🌙';
};

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    root.classList.toggle('dark');
    localStorage.theme = root.classList.contains('dark') ? 'dark' : 'light';
    syncIcon();
  });
}
syncIcon();

const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ====== FITUR INTERAKTIF STIKER BACKGROUND KURSOR ======
let activeStickerEmoji = '⭐'; // Stiker default yang aktif

function setSticker(emoji, event) {
  event.stopPropagation();
  activeStickerEmoji = emoji;
}

// Buat wadah khusus untuk menampung stiker di background secara otomatis
let stickerLayer = document.getElementById('stickerLayer');
if (!stickerLayer) {
  stickerLayer = document.createElement('div');
  stickerLayer.id = 'stickerLayer';
  stickerLayer.style.position = 'absolute';
  stickerLayer.style.top = '0';
  stickerLayer.style.left = '0';
  stickerLayer.style.width = '100%';
  stickerLayer.style.height = '100%';
  stickerLayer.style.pointerEvents = 'none'; // Supaya tidak menghalangi klik tombol/link portofolio
  stickerLayer.style.zIndex = '10';
  document.body.style.position = 'relative';
  document.body.appendChild(stickerLayer);
}

// Ambil data stiker yang sudah tersimpan sebelumnya dari localStorage
let userStickers = JSON.parse(localStorage.getItem('fatin_cursor_stickers')) || [];

function drawStickers() {
  stickerLayer.innerHTML = userStickers.map((stk, idx) => `
    <div class="absolute select-none text-2xl sm:text-3xl cursor-pointer hover:scale-125 transition"
         style="left: ${stk.x}px; top: ${stk.y}px; transform: translate(-50%, -50%) rotate(${stk.rot}deg); pointer-events: auto;"
         title="Klik untuk hapus stiker ini" onclick="removeOneSticker(${idx}, event)">
      ${stk.emoji}
    </div>
  `).join('');
}

// Tangkap klik di seluruh halaman untuk menempelkan stiker pas di posisi kursor
document.addEventListener('click', (e) => {
  // Abaikan jika yang diklik adalah tombol, link interaktif, atau toolbar stiker itu sendiri
  if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input') || e.target.closest('textarea') || e.target.closest('#stickerToolbar')) {
    return;
  }

  // Ambil koordinat posisi klik kursor pada halaman secara akurat
  const x = e.pageX;
  const y = e.pageY;
  const rot = Math.floor(Math.random() * 50) - 25; // Acak kemiringan stiker supaya terlihat natural

  userStickers.push({ emoji: activeStickerEmoji, x, y, rot });
  localStorage.setItem('fatin_cursor_stickers', JSON.stringify(userStickers));
  drawStickers();
});

function removeOneSticker(index, event) {
  event.stopPropagation();
  userStickers.splice(index, 1);
  localStorage.setItem('fatin_cursor_stickers', JSON.stringify(userStickers));
  drawStickers();
}

function undoSticker(event) {
  event.stopPropagation();
  if (userStickers.length > 0) {
    userStickers.pop();
    localStorage.setItem('fatin_cursor_stickers', JSON.stringify(userStickers));
    drawStickers();
  }
}

// Tampilkan stiker saat halaman selesai dimuat
drawStickers();
// Fungsi untuk menangkap emoji custom yang diketik/dipilih pengunjung
function setCustomEmoji(inputElement, event) {
  event.stopPropagation();
  const val = inputElement.value.trim();
  if (val !== '') {
    activeStickerEmoji = val; // Mengubah stiker aktif sesuai ketikan pengunjung
  }
}
// ====== POP-UP PILIHAN LIHAT / DOWNLOAD CV ======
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
    e.stopPropagation(); // biar tidak memicu tempel stiker juga
    openCvModal();
    return;
  }

  // Tutup modal kalau klik area gelap di luar kotak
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

// ====== FITUR LEAVE A NOTE / MINI GUESTBOOK ======
const noteModal = document.getElementById('noteModal');
const noteList = document.getElementById('noteList');
let visitorNotes = JSON.parse(localStorage.getItem('fatin_mini_notes')) || [
  { author: 'Visitor', message: 'Keren banget portofolionya, stikernya seru!' }
];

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

// ====== CURSOR TRAIL SAAT KURSOR JALAN ======
(function initRetroCursorTrail() {
  const canTrail =
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  if (!canTrail) return;

  const icons = ['✦', '★', '✿', '⋆', '✨'];
  const colors = ['#FF8FB1', '#7CC6FE', '#B892FF', '#FFD166', '#6EE7B7'];
  let lastTrail = 0;
  let activeTrails = 0;
  const MAX_TRAILS = 24;

  document.addEventListener(
    'mousemove',
    (e) => {
      const now = performance.now();
      if (now - lastTrail < 52 || activeTrails >= MAX_TRAILS) return;
      lastTrail = now;

      activeTrails++;
      const el = document.createElement('span');
      el.className = 'cursor-trail';
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      el.style.color = colors[Math.floor(Math.random() * colors.length)];

      el.style.setProperty('--tx', `${e.clientX}px`);
      el.style.setProperty('--ty', `${e.clientY}px`);
      el.style.setProperty('--tdx', `${Math.floor(Math.random() * 20 - 10)}px`);
      el.style.setProperty('--tdy', `${Math.floor(Math.random() * -20 - 6)}px`);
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
    },
    { passive: true }
  );
})();


// ====== STIKER YANG DITEMPEL OTOMATIS HILANG SETELAH 15 detik ======
(function autoExpirePlacedStickers() {
  const STICKER_LIFETIME_MS = 1 * 15 * 1000; // 15 detik
  const FADE_DURATION_MS = 800;

  function scheduleRemoval(node) {
    if (!(node instanceof HTMLElement)) return;
    if (node.dataset.autoExpireScheduled === '1') return;

    if (node.classList.contains('cursor-trail') || node.classList.contains('pop-sticker')) return;

    const looksLikeSticker =
      node.classList.contains('placed-sticker') ||
      node.classList.contains('sticker-item') ||
      node.dataset.sticker !== undefined ||
      (node.tagName === 'SPAN' &&
        node.textContent &&
        ['🐻', '⭐', '🌸', '💖', '✨', '🌷'].some((emoji) => node.textContent.includes(emoji)));

    if (!looksLikeSticker) return;
    node.dataset.autoExpireScheduled = '1';

    setTimeout(() => {
      if (!node.isConnected) return;
      node.style.transition = `opacity ${FADE_DURATION_MS}ms ease, transform ${FADE_DURATION_MS}ms ease`;
      node.style.opacity = '0';
      node.style.transform = `${node.style.transform || ''} scale(0.7)`.trim();

      setTimeout(() => {
        node.remove();
      }, FADE_DURATION_MS);
    }, STICKER_LIFETIME_MS);
  }

  document.querySelectorAll('span, div, img').forEach(scheduleRemoval);

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const added of m.addedNodes) {
        if (added instanceof HTMLElement) {
          scheduleRemoval(added);
          added.querySelectorAll?.('span, div, img').forEach(scheduleRemoval);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();

// ====== STIKER YANG DITEMPEL OTOMATIS HILANG SETELAH 20 DETIK ======
(function autoExpirePlacedStickers() {
  const STICKER_LIFETIME_MS = 20 * 1000; // 20 detik
  const FADE_DURATION_MS = 700;

  function scheduleRemoval(node) {
    if (!(node instanceof HTMLElement)) return;
    if (node.dataset.autoExpireScheduled === '1') return;

    if (node.classList.contains('cursor-trail') || node.classList.contains('pop-sticker')) return;

    const looksLikeSticker =
      node.classList.contains('placed-sticker') ||
      node.classList.contains('sticker-item') ||
      node.dataset.sticker !== undefined ||
      (node.tagName === 'SPAN' &&
        node.textContent &&
        ['🐻', '⭐', '🌸', '💖', '✨', '🌷'].some((emoji) => node.textContent.includes(emoji)));

    if (!looksLikeSticker) return;
    node.dataset.autoExpireScheduled = '1';

    setTimeout(() => {
      if (!node.isConnected) return;
      node.style.transition = `opacity ${FADE_DURATION_MS}ms ease, transform ${FADE_DURATION_MS}ms ease`;
      node.style.opacity = '0';
      node.style.transform = `${node.style.transform || ''} scale(0.7)`.trim();

      setTimeout(() => {
        node.remove();
      }, FADE_DURATION_MS);
    }, STICKER_LIFETIME_MS);
  }

  document.querySelectorAll('span, div, img').forEach(scheduleRemoval);

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const added of m.addedNodes) {
        if (added instanceof HTMLElement) {
          scheduleRemoval(added);
          added.querySelectorAll?.('span, div, img').forEach(scheduleRemoval);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();

// ====== KOLOM CORET-CORETAN (1 GORESAN = 1 WARNA, GANTI WARNA SAAT MULAI NULIS LAGI) ======
(function initRetroSketchPad() {
  document.getElementById('retroSketchSection')?.remove();
  document.getElementById('retroSketchLauncherWrap')?.remove();

  const strokeColors = ['#FF7AA2', '#6BB8FF', '#9B7BFF', '#F5B942', '#2E8B6E', '#FF9E64', '#4ECDC4'];
  let colorIndex = 0;

  // 1. Tombol pemicu di pojok kiri
  const launcherWrap = document.createElement('div');
  launcherWrap.id = 'retroSketchLauncherWrap';
  launcherWrap.className = 'retro-sketch-launcher-wrap';
  launcherWrap.innerHTML = `
    <button type="button" id="toggleSketchBtn" class="retro-sketch-launcher" aria-expanded="false" aria-controls="retroSketchSection">
      <span>✏️</span>
      <span>Buka Kotak Coret-Coret</span>
    </button>
  `;

  // 2. Kotak coret-coret (tersembunyi sampai tombol diklik)
  const section = document.createElement('section');
  section.id = 'retroSketchSection';
  section.className = 'retro-sketch-section';
  section.hidden = true;
  section.setAttribute('aria-label', 'Kolom coret-coretan pengunjung');

  section.innerHTML = `
    <div class="retro-sketch-wrap">
      <div class="retro-win-box">
        <div class="retro-win-bar">
          <span class="retro-win-title">✏️ Guest_Sketch_Pad.exe</span>
          <div class="retro-win-btns">
            <button type="button" id="sketchMinimizeBtn" class="retro-win-ctrl" aria-label="Tutup kotak coret-coret">×</button>
          </div>
        </div>

        <div class="retro-sketch-toolbar">
          <div class="retro-sketch-actions">
            <button type="button" id="sketchClearBtn" class="retro-sketch-btn">Hapus</button>
            <button type="button" id="sketchSaveBtn" class="retro-sketch-btn">Simpan PNG</button>
          </div>
        </div>

        <p class="retro-sketch-hint">Klik &amp; seret untuk mencoret satu warna; lepas lalu mulai lagi untuk warna berikutnya.</p>
        <canvas id="retroSketchCanvas" class="retro-sketch-canvas" aria-label="Kanvas coret-coretan"></canvas>
      </div>
    </div>
  `;

  const contactSection = document.getElementById('contact');
  const footer = document.querySelector('footer');
  if (contactSection && contactSection.parentNode) {
    contactSection.parentNode.insertBefore(launcherWrap, contactSection.nextSibling);
    launcherWrap.parentNode.insertBefore(section, launcherWrap.nextSibling);
  } else if (footer && footer.parentNode) {
    footer.parentNode.insertBefore(launcherWrap, footer);
    footer.parentNode.insertBefore(section, footer);
  } else {
    document.body.append(launcherWrap, section);
  }

  const toggleBtn = document.getElementById('toggleSketchBtn');
  const closeBtn = document.getElementById('sketchMinimizeBtn');
  const canvas = document.getElementById('retroSketchCanvas');
  const clearBtn = document.getElementById('sketchClearBtn');
  const saveBtn = document.getElementById('sketchSaveBtn');
  if (!canvas || !toggleBtn) return;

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

  function setSketchOpen(open) {
    section.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.innerHTML = open
      ? '<span>✨</span><span>Tutup Coret-Coret</span>'
      : '<span>✏️</span><span>Buka Kotak Coret-Coret</span>';

    if (open) {
      requestAnimationFrame(() => {
        fitCanvas();
      });
    }
  }

  toggleBtn.addEventListener('click', () => {
    setSketchOpen(section.hidden);
  });

  closeBtn?.addEventListener('click', () => {
    setSketchOpen(false);
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (!section.hidden) fitCanvas();
    }).observe(canvas);
  } else {
    window.addEventListener('resize', () => {
      if (!section.hidden) fitCanvas();
    });
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
    };
  }

  // Ambil 1 warna saat mulai menekan/menulis, lalu pertahankan selama masih digores
  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    const p = getPos(e);
    ctx.strokeStyle = strokeColors[colorIndex % strokeColors.length];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + 0.1, p.y + 0.1);
    ctx.stroke();
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });

  // Saat selesai / lepas goresan, geser indeks warna untuk coretan berikutnya
  function stopDrawing() {
    if (!drawing) return;
    drawing = false;
    ctx.closePath();
    colorIndex++;
  }

  canvas.addEventListener('pointerup', stopDrawing);
  canvas.addEventListener('pointercancel', stopDrawing);

  clearBtn?.addEventListener('click', () => {
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
  });

  saveBtn?.addEventListener('click', () => {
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
// ====== SAMAKAN FONT SEMUA JUDUL DENGAN TULISAN "FATIN" ======
(function syncTitleFontWithFatin() {
  function applyFatinScriptToTitles() {
    // Cari elemen di hero yang berisi teks "Fatin" (bukan navbar & bukan tombol sosmed)
    const heroCandidates = document.querySelectorAll('header span, header p, header h1, header div, .hero span, .hero p, .hero h1, .hero div');
    let fatinFont = '';

    for (const el of heroCandidates) {
      if (el.closest('nav') || el.closest('a') || el.closest('button')) continue;
      const text = (el.textContent || '').trim();
      if (text.includes('Fatin') && el.children.length === 0) {
        const computed = window.getComputedStyle(el).fontFamily;
        if (computed) {
          fatinFont = computed;
          break;
        }
      }
    }

    const targetFont = fatinFont || "'Great Vibes', cursive";

    // Terapkan ke semua judul section & judul besar di Contact
    const titles = document.querySelectorAll('h2, .section-title, #contact h2, #contact h3');
    titles.forEach((title) => {
      title.style.fontFamily = targetFont;
      title.style.fontStyle = 'normal';
      title.style.fontWeight = '400';
      title.style.letterSpacing = '0.5px';
      title.style.lineHeight = '1.25';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyFatinScriptToTitles);
  } else {
    applyFatinScriptToTitles();
  }
  window.addEventListener('load', applyFatinScriptToTitles);
})();

// ====== JAGA KANVAS CORET-CORET BERSIH DARI STIKER ======
(function keepSketchCanvasClean() {
  const sketchSection = document.getElementById("retroSketchSection");
  const canvas = document.getElementById("retroSketchCanvas");
  if (!sketchSection || !canvas) return;

  // Cegah event di dalam kanvas memicu listener stiker di luar kanvas
  ["pointerdown", "pointermove", "pointerup", "click", "mousedown", "mouseup"].forEach((evtName) => {
    canvas.addEventListener(
      evtName,
      (e) => {
        e.stopPropagation();
      },
      false
    );
  });

  // Hapus stiker jika ada yang sempat masuk ke dalam kotak coret-coret
  const cleanObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        const isStickerNode =
          node.classList.contains("placed-sticker") ||
          node.classList.contains("sticker-item") ||
          node.classList.contains("pop-sticker") ||
          node.dataset.sticker !== undefined;

        if (isStickerNode && sketchSection.contains(node)) {
          node.remove();
        }
      }
    }
  });

  cleanObserver.observe(sketchSection, { childList: true, subtree: true });
})();
// ====== STIKER HILANG OTOMATIS SETELAH 10 DETIK (SUPER AMAN) ======
(function initStickerAutoExpire10s() {
  const LIFETIME_MS = 10 * 1000;
  const STORAGE_KEY = 'fatin_cursor_stickers';

  document.addEventListener('click', () => {
    setTimeout(() => {
      try {
        if (typeof userStickers === 'undefined' || !Array.isArray(userStickers)) return;
        const now = Date.now();
        let changed = false;

        for (let i = 0; i < userStickers.length; i++) {
          if (userStickers[i] && typeof userStickers[i].createdAt !== 'number') {
            userStickers[i].createdAt = now;
            changed = true;
          }
        }

        if (changed) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(userStickers));
        }
      } catch (_) {}
    }, 0);
  });

  setInterval(() => {
    try {
      if (typeof userStickers === 'undefined' || typeof drawStickers !== 'function') return;
      const now = Date.now();
      const beforeLen = userStickers.length;

      for (let i = userStickers.length - 1; i >= 0; i--) {
        const item = userStickers[i];
        if (!item) continue;
        if (typeof item.createdAt !== 'number') {
          item.createdAt = now;
        } else if (now - item.createdAt >= LIFETIME_MS) {
          userStickers.splice(i, 1);
        }
      }

      if (userStickers.length !== beforeLen) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userStickers));
        drawStickers();
      }
    } catch (_) {}
  }, 1000);
})();
