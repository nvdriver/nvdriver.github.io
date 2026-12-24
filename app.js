/* ==========================================================================
   nvdriver.github.io — Interactive Benchmarks, Gallery, Lightbox & Filters
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Hero Showcase Data ---------- */
  const HERO_SHOTS = [
    {
      title: '3DMark Steel Nomad · 4K D3D12',
      badge: '126.92 FPS median (0.89× stock)',
      img: 'assets/img/bench-steel-nomad-2534.jpg',
      caption: 'RTX 5090 (GB202) · nvdriver_wddm.sys 20.0.16.2534 · 3840×2160 render target · 0 TDRs',
      metric: 'Score 12,692 (PR #166: 12,930)'
    },
    {
      title: 'Cyberpunk 2077 2.51 · D3D12 High',
      badge: '70.33 FPS median (1.02× stock)',
      img: 'assets/img/bench-cyberpunk-2534.jpg',
      caption: 'RTX 5090 (GB202) · 1080p High, FSR 2 Quality · 1% low 57.70 vs. stock 56.15 FPS',
      metric: '1.024× vs. Stock 621.47'
    },
    {
      title: 'Black Myth: Wukong · UE5 D3D12',
      badge: '109 FPS median (0.89× stock)',
      img: 'assets/img/bench-wukong-2534.jpg',
      caption: 'RTX 5090 (GB202) · 1080p Cinematic preset, FSR 100%, DX12 · 5th pct 97 FPS',
      metric: '109 FPS · 0.92% spread'
    },
    {
      title: '3DMark Solar Bay Extreme · DX12 + DXR',
      badge: '311.33 FPS median (0.86× stock)',
      img: 'assets/img/bench-solar-bay-extreme-2534.jpg',
      caption: 'RTX 5090 (GB202) · 1440p hardware ray-traced reflections (DXR 1.2) · 1% low 267.09 FPS',
      metric: 'Score 44,520'
    }
  ];

  /* ---------- Gallery Data ---------- */
  const GALLERY_SHOTS = [
    {
      img: 'assets/img/bench-cyberpunk-2534.jpg',
      title: 'Cyberpunk 2077 2.51 — Night City Skyline',
      tag: 'D3D12 · In-Game',
      fps: '70.33 FPS (1.02×)',
      category: 'ingame',
      desc: '1080p High, FSR 2 Quality on RTX 5090 (nvdriver_wddm.sys 20.0.16.2534). Beats stock 621.47 (68.68 FPS) in average and 1% low.',
      meta: 'nvdriver-G · 2026-12-23 · 1920×1080 · 0 TDRs'
    },
    {
      img: 'assets/img/cp-alley-2534.jpg',
      title: 'Cyberpunk 2077 2.51 — Volumetric Alley',
      tag: 'D3D12 · In-Game',
      fps: '71 FPS live',
      category: 'ingame',
      desc: 'Warm-up capture during the paired benchmark pass showing volumetric lighting, neon specular reflections, and shadows.',
      meta: 'nvdriver-G · cp_shot_57 · 2026-12-23 · build 20.0.16.2534'
    },
    {
      img: 'assets/img/bench-wukong-2534.jpg',
      title: 'Black Myth: Wukong — Forest Stream',
      tag: 'UE5 D3D12 · In-Game',
      fps: '109 FPS (0.89×)',
      category: 'ingame',
      desc: 'Unreal Engine 5 Cinematic preset with Nanite geometry and Lumen lighting on RTX 5090 (vs. 122 FPS stock 621.47).',
      meta: 'nvdriver-G · 2026-12-23 · 1080p Cinematic · FSR 100%'
    },
    {
      img: 'assets/img/wk-forest-2534.jpg',
      title: 'Black Myth: Wukong — Mountain Trail',
      tag: 'UE5 D3D12 · In-Game',
      fps: '105 FPS live',
      category: 'ingame',
      desc: 'Dense foliage and atmospheric scattering flythrough captured during the 2026-12-23 RTX 5090 paired run.',
      meta: 'nvdriver-G · wk_shot_115 · 2026-12-23 · build 20.0.16.2534'
    },
    {
      img: 'assets/img/bench-steel-nomad-2534.jpg',
      title: '3DMark Steel Nomad — Desert Outpost',
      tag: '4K D3D12 · In-Game',
      fps: '126.92 FPS (0.89×)',
      category: 'ingame',
      desc: 'Heavy 4K (3840×2160) GPU-bound rasterization render target. Median score 12,692 across 3 scored runs (0.25% spread).',
      meta: 'nvdriver-G · 2026-12-23 · 3DMark 2.32.8919 · DX12'
    },
    {
      img: 'assets/img/sn-tavern-2534.jpg',
      title: '3DMark Steel Nomad — Outpost Tavern',
      tag: '4K D3D12 · In-Game',
      fps: '130.4 FPS live',
      category: 'ingame',
      desc: 'Late-scene 4K geometry and metallic shading pass captured live at frame 1,085 on pure-Rust nvdriver_wddm.sys.',
      meta: 'nvdriver-G · sn_shot_60 · 2026-12-23 · build 20.0.16.2534'
    },
    {
      img: 'assets/img/bench-solar-bay-extreme-2534.jpg',
      title: '3DMark Solar Bay Extreme — Ray-Traced Hangar',
      tag: 'DX12 + DXR 1.2',
      fps: '311.33 FPS (0.86×)',
      category: 'ingame',
      desc: 'Hardware ray-traced reflections at 2560×1440 render target on RTX 5090. Higher 1% low (267.09) than stock (252.30).',
      meta: 'nvdriver-G · 2026-12-23 · DXR 1.2 · Score 44,520'
    },
    {
      img: 'assets/img/sbe-visor-2534.jpg',
      title: '3DMark Solar Bay Extreme — Reflective Visor',
      tag: 'DX12 + DXR 1.2',
      fps: '311.9 FPS live',
      category: 'ingame',
      desc: 'Close-up multi-bounce ray-traced glass and metallic reflections at frame 1,475 with zero artifacts or TDRs.',
      meta: 'nvdriver-G · sbedx_shot_70 · 2026-12-23 · build 20.0.16.2534'
    },
    {
      img: 'assets/img/sbe-dome-2534.jpg',
      title: '3DMark Solar Bay Extreme — Glass Dome Array',
      tag: 'DX12 + DXR 1.2',
      fps: '330.0 FPS live',
      category: 'ingame',
      desc: 'Orbital honeycomb mirror array with layered DXR reflections and volumetric lighting at frame 861 on RTX 5090.',
      meta: 'nvdriver-G · sbedx_shot_50 · 2026-12-23 · build 20.0.16.2534'
    },
    {
      img: 'assets/img/wk-scorecard-2534.jpg',
      title: 'Black Myth: Wukong — Official Scorecard',
      tag: 'Verified Scorecard',
      fps: 'Avg 109 · Low 5th 97',
      category: 'scorecard',
      desc: 'Built-in benchmark summary reporting NVIDIA GeForce RTX 5090 (nvdriver-windows), 109 FPS avg, 133 max, 97 low 5th, 5 GB VRAM.',
      meta: 'nvdriver-G · wk_r1-result · Dec 23, 2026 · 1080p Cinematic'
    },
    {
      img: 'assets/img/sn-result-2534.jpg',
      title: '3DMark Steel Nomad — Official Result',
      tag: 'Verified Scorecard',
      fps: 'Score 12,694',
      category: 'scorecard',
      desc: 'Official 3DMark results screen identifying NVIDIA GeForce RTX 5090 (nvdriver-windows) on Ryzen 9 9950X, 126.95 FPS.',
      meta: 'nvdriver-G · sn_resultpage · 2026-12-23 · build 20.0.16.2534'
    },
    {
      img: 'assets/img/sbe-result-2534.jpg',
      title: '3DMark Solar Bay Extreme — Official Result',
      tag: 'Verified Scorecard',
      fps: 'Score 44,392',
      category: 'scorecard',
      desc: 'Official 3DMark DX12 ray-tracing results screen on NVIDIA GeForce RTX 5090 (nvdriver-windows), 310.44 FPS.',
      meta: 'nvdriver-G · sbedx_resultpage · 2026-12-23 · build 20.0.16.2534'
    }
  ];

  /* ---------- Build Progression Chart (Windows RTX 5090, Dec 22-23) ---------- */
  const WIN_PROGRESSION = [
    { label: '2516', note: 'Baseline', sn: 11397, sbe: 36585, wk: 97, cp: 68.49 },
    { label: '2518', note: 'ZCull', sn: 11458, sbe: 36485, wk: 97, cp: 69.46 },
    { label: '2519', note: 'GR VRAM', sn: 11914, sbe: 39408, wk: 100, cp: 70.35 },
    { label: '2520', note: 'Comp. PTE', sn: 12585, sbe: 43854, wk: 101, cp: 70.79 },
    { label: '2534', note: 'BAR1 Upload', sn: 12692, sbe: 44520, wk: 109, cp: 70.33 },
    { label: '2538*', note: 'PR #166', sn: 12930, sbe: null, wk: null, cp: null }
  ];

  const STOCK_REF = { sn: 14235, sbe: 51619, wk: 122, cp: 68.68 };

  function renderProgressionChart() {
    const container = document.getElementById('win-progress-chart');
    if (!container) return;

    const W = 520, H = 264;
    const padL = 48, padR = 24, padT = 26, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const minY = 68, maxY = 106; // % of stock

    const xAt = (i) => padL + (i / (WIN_PROGRESSION.length - 1)) * plotW;
    const yAt = (pct) => padT + ((maxY - pct) / (maxY - minY)) * plotH;

    const series = [
      { key: 'cp', name: 'Cyberpunk 2077', color: '#a3e635' },
      { key: 'wk', name: 'Black Myth: Wukong', color: '#76b900' },
      { key: 'sn', name: '3DMark Steel Nomad', color: '#38bdf8' },
      { key: 'sbe', name: 'Solar Bay Extreme DXR', color: '#f59e0b' }
    ];

    let gridLines = '';
    [70, 80, 90, 100].forEach((tick) => {
      const y = yAt(tick);
      const is100 = tick === 100;
      gridLines += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}"
              stroke="${is100 ? 'rgba(155,230,28,0.45)' : 'rgba(226,232,240,0.08)'}"
              stroke-dasharray="${is100 ? '5 4' : 'none'}" stroke-width="${is100 ? 1.4 : 1}" />
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end"
              fill="${is100 ? '#9be61c' : '#64748b'}" font-family="JetBrains Mono, monospace" font-size="10.5">${tick}%</text>
      `;
    });

    gridLines += `
      <text x="${W - padR}" y="${(yAt(100) - 6).toFixed(1)}" text-anchor="end"
            fill="#9be61c" font-family="JetBrains Mono, monospace" font-size="9.5">Stock NVIDIA 621.47 (100%)</text>
    `;

    let xLabels = '';
    WIN_PROGRESSION.forEach((p, i) => {
      const x = xAt(i);
      xLabels += `
        <text x="${x.toFixed(1)}" y="${H - 22}" text-anchor="middle"
              fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">${p.label}</text>
        <text x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle"
              fill="#64748b" font-family="Inter, sans-serif" font-size="9.5">${p.note}</text>
      `;
    });

    let paths = '';
    series.forEach((s) => {
      const pts = [];
      WIN_PROGRESSION.forEach((p, i) => {
        if (p[s.key] != null) {
          const pct = (p[s.key] / STOCK_REF[s.key]) * 100;
          pts.push({ x: xAt(i), y: yAt(pct), pct, raw: p[s.key], label: p.label, isPr: p.label.includes('*') });
        }
      });

      // Solid segments up to main (non-PR), dashed segment into PR #166
      for (let j = 0; j < pts.length - 1; j++) {
        const a = pts[j], b = pts[j + 1];
        paths += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"
                        stroke="${s.color}" stroke-width="2.2" stroke-linecap="round"
                        ${b.isPr ? 'stroke-dasharray="4 3"' : ''} />`;
      }

      pts.forEach((pt, idx) => {
        const isLast = idx === pts.length - 1;
        paths += `
          <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${isLast ? 4.2 : 3}"
                  fill="${pt.isPr ? '#0b0f14' : s.color}" stroke="${s.color}" stroke-width="${pt.isPr ? 2 : 1.5}">
            <title>${s.name} · build ${pt.label}: ${pt.raw.toLocaleString()} (${pt.pct.toFixed(1)}% of stock)</title>
          </circle>
        `;
      });
    });

    container.innerHTML = `
      <svg class="progress-svg" viewBox="0 0 ${W} ${H}" role="img"
           aria-label="Windows RTX 5090 performance progression across builds 2516 to 2538 as percentage of stock NVIDIA 621.47">
        ${gridLines}
        ${paths}
        ${xLabels}
      </svg>
      <div class="legend" style="margin: 10px 0 0; gap: 12px;">
        <span class="legend-item"><span class="swatch" style="background:#a3e635"></span>Cyberpunk (102.4%)</span>
        <span class="legend-item"><span class="swatch" style="background:#76b900"></span>Wukong (89.3%)</span>
        <span class="legend-item"><span class="swatch" style="background:#38bdf8"></span>Steel Nomad (89.2% → 90.8%*)</span>
        <span class="legend-item"><span class="swatch" style="background:#f59e0b"></span>Solar Bay DXR (86.2%)</span>
      </div>
    `;
  }

  /* ---------- Hero Stage Switcher ---------- */
  function initHeroStage() {
    const imgEl = document.getElementById('stage-img');
    const titleEl = document.getElementById('stage-title');
    const badgeEl = document.getElementById('stage-badge');
    const captionEl = document.getElementById('stage-caption');
    const metricEl = document.getElementById('stage-metric');
    const viewport = document.getElementById('stage-viewport');
    const tabs = document.querySelectorAll('.stage-tab');
    let current = 0;

    function select(idx) {
      current = idx;
      const item = HERO_SHOTS[idx];
      if (!item || !imgEl) return;
      imgEl.style.opacity = '0.25';
      setTimeout(() => {
        imgEl.src = item.img;
        imgEl.alt = item.title;
        titleEl.textContent = item.title;
        badgeEl.textContent = item.badge;
        captionEl.textContent = item.caption;
        metricEl.textContent = item.metric;
        imgEl.style.opacity = '1';
      }, 90);
      tabs.forEach((t, i) => {
        t.classList.toggle('active', i === idx);
        t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => select(idx));
    });

    if (viewport) {
      viewport.addEventListener('click', () => {
        const matchIndex = GALLERY_SHOTS.findIndex((s) => s.img === HERO_SHOTS[current].img);
        openLightbox(matchIndex >= 0 ? matchIndex : 0);
      });
    }
  }

  /* ---------- Benchmark Tabs ---------- */
  function initTabs() {
    const btns = document.querySelectorAll('[data-tab-target]');
    const panels = document.querySelectorAll('[data-tab-panel]');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        btns.forEach((b) => {
          const active = b.getAttribute('data-tab-target') === target;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach((p) => {
          p.classList.toggle('active', p.getAttribute('data-tab-panel') === target);
        });
      });
    });
  }

  /* ---------- Gallery & Lightbox ---------- */
  let lbIndex = 0;
  let visibleIndices = GALLERY_SHOTS.map((_, i) => i);

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = GALLERY_SHOTS.map((shot, i) => `
      <article class="shot-card" data-category="${shot.category}" data-idx="${i}" tabindex="0" role="button"
               aria-label="Inspect screenshot: ${shot.title}">
        <div class="shot-thumb">
          <img src="${shot.img}" alt="${shot.title}" loading="lazy" decoding="async" />
          <span class="shot-tag">${shot.tag}</span>
          <span class="shot-fps">${shot.fps}</span>
        </div>
        <div class="shot-body">
          <h3 class="shot-title">${shot.title}</h3>
          <p class="shot-desc">${shot.desc}</p>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.shot-card').forEach((card) => {
      const idx = Number(card.getAttribute('data-idx'));
      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    const pills = document.querySelectorAll('[data-gallery-filter]');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = pill.getAttribute('data-gallery-filter');
        pills.forEach((p) => p.classList.toggle('active', p === pill));
        visibleIndices = [];
        grid.querySelectorAll('.shot-card').forEach((card) => {
          const idx = Number(card.getAttribute('data-idx'));
          const show = cat === 'all' || card.getAttribute('data-category') === cat;
          card.classList.toggle('hidden', !show);
          if (show) visibleIndices.push(idx);
        });
      });
    });
  }

  function updateLightbox() {
    const shot = GALLERY_SHOTS[lbIndex];
    if (!shot) return;
    document.getElementById('lb-img').src = shot.img;
    document.getElementById('lb-img').alt = shot.title;
    document.getElementById('lb-title').textContent = `${shot.title} — ${shot.fps}`;
    document.getElementById('lb-desc').textContent = shot.desc;
    document.getElementById('lb-meta').textContent = shot.meta;
  }

  function openLightbox(idx) {
    lbIndex = idx;
    updateLightbox();
    const lb = document.getElementById('lightbox');
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('lb-close').focus();
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  function stepLightbox(dir) {
    const pool = visibleIndices.length ? visibleIndices : GALLERY_SHOTS.map((_, i) => i);
    const pos = pool.indexOf(lbIndex);
    const nextPos = (pos + dir + pool.length) % pool.length;
    lbIndex = pool[nextPos];
    updateLightbox();
  }

  function initLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lb-next').addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ---------- Copy Buttons ---------- */
  function initCopyButtons() {
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const el = document.getElementById(btn.getAttribute('data-copy-target'));
        if (!el) return;
        const text = el.textContent.trim();
        try {
          await navigator.clipboard.writeText(text);
          const orig = btn.textContent;
          btn.textContent = 'Copied';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = orig;
            btn.classList.remove('copied');
          }, 1600);
        } catch {
          btn.textContent = 'Select & copy';
        }
      });
    });
  }

  /* ---------- GPU Matrix Filter ---------- */
  function initMatrixFilter() {
    const pills = document.querySelectorAll('[data-matrix-filter]');
    const rows = document.querySelectorAll('#gpu-matrix-body tr');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const mode = pill.getAttribute('data-matrix-filter');
        pills.forEach((p) => p.classList.toggle('active', p === pill));
        rows.forEach((row) => {
          const tags = (row.getAttribute('data-tags') || '').split(' ');
          const show = mode === 'all' || tags.includes(mode);
          row.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Mobile Nav & Active Section Highlight ---------- */
  function initNavigation() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('nav-links');
    if (btn && nav) {
      btn.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          nav.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = '#' + entry.target.id;
              links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
            }
          });
        },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      sections.forEach((sec) => io.observe(sec));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderProgressionChart();
    initHeroStage();
    initTabs();
    renderGallery();
    initLightbox();
    initCopyButtons();
    initMatrixFilter();
    initNavigation();
  });
})();
