const TEASE_LINES = [
    'HEHH sejak kapan jawabannya mikir dulu?! biasanya juga "bolee sayangg" 🙄',
    'gabole mikir lama-lama, ntar aku ngambek beneran nihh 😤'
];

let teaseIndex = 0;

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(function (page) {
        page.classList.remove('active');
    });

    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
    }

    if (pageId === 'page-letter') {
        const box = document.getElementById('letterBox');
        const hint = document.getElementById('scrollHint');
        const progress = document.getElementById('letterProgress');
        if (box) box.scrollTop = 0;
        if (hint) hint.classList.remove('hidden');
        if (progress) progress.style.width = '0%';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// efek hati & sparkle biru pas berhasil / pindah halaman spesial
function spawnBurst(count) {
    const layer = document.getElementById('burstLayer');
    if (!layer) return;

    const icons = ['💙', '🤍', '✨', '♡', '🩵', '💗'];
    const total = count || 22;

    for (let i = 0; i < total; i++) {
        const el = document.createElement('span');
        el.className = 'burst-piece';
        el.textContent = icons[Math.floor(Math.random() * icons.length)];

        const angle = (Math.PI * 2 * i) / total + (Math.random() * 0.4 - 0.2);
        const distance = 90 + Math.random() * 170;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance - 30;
        const rot = (Math.random() * 360 - 180).toFixed(0) + 'deg';

        el.style.setProperty('--dx', dx.toFixed(1) + 'px');
        el.style.setProperty('--dy', dy.toFixed(1) + 'px');
        el.style.setProperty('--rot', rot);
        el.style.fontSize = (14 + Math.random() * 12).toFixed(0) + 'px';
        el.style.animationDelay = (Math.random() * 0.14).toFixed(2) + 's';

        layer.appendChild(el);
        setTimeout(function () {
            el.remove();
        }, 1350);
    }
}

// dekorasi melayang tipis di background
function startAmbientHearts() {
    const container = document.getElementById('bgDecor');
    if (!container) return;

    const items = ['♡', '💙', '✨', '🤍', '🩵', '·'];

    function createOne() {
        const el = document.createElement('span');
        el.className = 'floating-item';
        el.textContent = items[Math.floor(Math.random() * items.length)];
        el.style.left = (Math.random() * 96 + 2) + '%';
        el.style.fontSize = (12 + Math.random() * 14).toFixed(0) + 'px';
        el.style.color = '#7eb6eb';
        el.style.animationDuration = (7 + Math.random() * 6).toFixed(1) + 's';

        container.appendChild(el);
        setTimeout(function () {
            el.remove();
        }, 14000);
    }

    for (let i = 0; i < 6; i++) {
        setTimeout(createOne, i * 400);
    }
    setInterval(createOne, 900);
}

function initInteractions() {
    // tombol pindah halaman biasa
    document.querySelectorAll('[data-goto]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const target = btn.dataset.goto;
            showPage(target);
            if (btn.dataset.burst === 'true') {
                spawnBurst(24);
            }
        });
    });

    // halaman pertanyaan lucu
    const btnYes = document.getElementById('btnYes');
    const btnThink = document.getElementById('btnThink');
    const teaseMsg = document.getElementById('teaseMsg');

    if (btnYes) {
        btnYes.addEventListener('click', function () {
            spawnBurst(28);
            showPage('page-yeay');
        });
    }

    if (btnThink) {
        btnThink.addEventListener('click', function () {
            if (teaseMsg) {
                teaseMsg.textContent = TEASE_LINES[teaseIndex % TEASE_LINES.length];
            }
            teaseIndex++;

            btnThink.classList.remove('shake');
            void btnThink.offsetWidth;
            btnThink.classList.add('shake');

            if (btnYes) {
                const scale = Math.min(1 + teaseIndex * 0.05, 1.18);
                btnYes.style.transform = 'scale(' + scale + ')';
            }
        });
    }

    // progress bar + sembunyiin tulisan scroll di halaman surat
    const letterBox = document.getElementById('letterBox');
    const scrollHint = document.getElementById('scrollHint');
    const letterProgress = document.getElementById('letterProgress');
    if (letterBox) {
        letterBox.addEventListener('scroll', function () {
            const maxScroll = letterBox.scrollHeight - letterBox.clientHeight;
            if (letterProgress && maxScroll > 0) {
                const pct = Math.min(100, Math.max(0, (letterBox.scrollTop / maxScroll) * 100));
                letterProgress.style.width = pct.toFixed(1) + '%';
            }
            if (scrollHint) {
                const nearBottom = letterBox.scrollTop + letterBox.clientHeight >= letterBox.scrollHeight - 40;
                scrollHint.classList.toggle('hidden', letterBox.scrollTop > 50 || nearBottom);
            }
        });
    }

    // tombol replay balik ke awal
    const btnReplay = document.getElementById('btnReplay');
    if (btnReplay) {
        btnReplay.addEventListener('click', function () {
            teaseIndex = 0;
            if (teaseMsg) teaseMsg.textContent = '';
            if (btnYes) btnYes.style.transform = '';
            resetPin();
            showPage('page-pin');
        });
    }
}
