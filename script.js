/* ==========================================================================
   MUTHYALA AVINASH — Interactive Portfolio Engine
   Live Convergence Canvas · Entity Resolution Lab · Blueprint Explorer · ⌘K
   Zero dependencies · Pure Vanilla JS
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Obsidian Dark default ↔ Architectural Drafting Paper)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    if (iconSun && iconMoon) {
      iconSun.style.display = isDark ? 'block' : 'none';
      iconMoon.style.display = isDark ? 'none' : 'block';
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light drafting paper theme' : 'Switch to obsidian dark theme'
      );
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      isDark ? '#0b0d0f' : '#f3f0e8'
    );
  }

  const savedTheme = (() => {
    try { return localStorage.getItem('ma-studio-theme'); } catch { return null; }
  })();
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('ma-studio-theme', next); } catch {}
    showToast(next === 'dark' ? 'Theme: Obsidian Graphite' : 'Theme: Drafting Paper');
  });

  /* ------------------------------------------------------------------------
     Live Hyderabad IST Clock
     ------------------------------------------------------------------------ */
  const clockEl = document.getElementById('hyd-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date());
      clockEl.textContent = `HYD · IST ${time}`;
    } catch {
      clockEl.textContent = 'HYD · IST';
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     Scroll Progress Hairline & Single-Active Nav Spy
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  const navSections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docH > 0) {
      const pct = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));
      progressBar.style.width = pct.toFixed(2) + '%';
    }

    const offset = window.scrollY + window.innerHeight * 0.3;
    let activeId = '';
    for (const sec of navSections) {
      if (offset >= sec.offsetTop) activeId = '#' + sec.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24 && navSections.length) {
      activeId = '#' + navSections[navSections.length - 1].id;
    }
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === activeId));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     Mobile Drawer
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function closeDrawer() {
    if (!mobileDrawer || !mobileBtn) return;
    mobileDrawer.classList.remove('open');
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.setAttribute('aria-label', 'Open menu');
  }

  mobileBtn?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));

  /* ------------------------------------------------------------------------
     Hero Interactive 8-Stream Convergence Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, DPR = 1;
    let pointer = { x: 0.72, y: 0.42, tx: 0.72, ty: 0.42 };
    let pulse = 0;

    const STREAMS = 8;
    const packets = Array.from({ length: 28 }, (_, i) => ({
      stream: i % STREAMS,
      t: Math.random(),
      speed: 0.0018 + Math.random() * 0.0022,
      size: 1.5 + Math.random() * 1.6,
      highlight: i % 5 === 0
    }));

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(W * DPR));
      canvas.height = Math.max(1, Math.floor(H * DPR));
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function cubicPoint(t, p0, p1, p2, p3) {
      const mt = 1 - t;
      return {
        x: mt * mt * mt * p0.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * p3.x,
        y: mt * mt * mt * p0.y + 3 * mt * mt * t * p1.y + 3 * mt * t * t * p2.y + t * t * t * p3.y
      };
    }

    function getStreamPts(idx) {
      const frac = idx / (STREAMS - 1);
      const isNarrow = W < 760;
      const coreX = W * (isNarrow ? 0.84 : 0.78) + (pointer.x - 0.5) * 34;
      const coreY = H * (isNarrow ? 0.34 : 0.43) + (pointer.y - 0.5) * 28;
      const startX = -40;
      const startY = H * (0.08 + frac * 0.82);
      const c1 = {
        x: W * (0.28 + (frac - 0.5) * 0.08) + (pointer.x - 0.5) * 18,
        y: startY + (pointer.y - 0.5) * (40 * (0.5 - Math.abs(frac - 0.5)))
      };
      const c2 = {
        x: coreX - W * 0.22,
        y: coreY + (frac - 0.5) * (isNarrow ? 50 : 90)
      };
      return { p0: { x: startX, y: startY }, p1: c1, p2: c2, p3: { x: coreX, y: coreY } };
    }

    function drawFrame() {
      const isDark = root.getAttribute('data-theme') !== 'light';
      ctx.clearRect(0, 0, W, H);

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      pulse *= 0.94;

      const lineColor = isDark ? 'rgba(236, 232, 224, 0.085)' : 'rgba(18, 24, 30, 0.09)';
      const activeLine = isDark ? 'rgba(245, 91, 38, 0.2)' : 'rgba(217, 67, 24, 0.18)';
      const dataColor = isDark ? 'rgba(125, 191, 206, 0.78)' : 'rgba(26, 95, 114, 0.68)';
      const signalColor = isDark ? 'rgba(245, 91, 38, 0.95)' : 'rgba(217, 67, 24, 0.92)';

      let core = { x: W * 0.78, y: H * 0.43 };

      for (let i = 0; i < STREAMS; i++) {
        const s = getStreamPts(i);
        core = s.p3;
        ctx.beginPath();
        ctx.moveTo(s.p0.x, s.p0.y);
        ctx.bezierCurveTo(s.p1.x, s.p1.y, s.p2.x, s.p2.y, s.p3.x, s.p3.y);
        ctx.strokeStyle = i === 2 || i === 5 ? activeLine : lineColor;
        ctx.lineWidth = i === 2 || i === 5 ? 1.25 : 1;
        ctx.stroke();
      }

      const baseR = W < 760 ? 28 : 46;
      [baseR * 2.15, baseR * 1.45, baseR].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(core.x, core.y, r + pulse * (idx === 2 ? 12 : 4), 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(236, 232, 224, ${0.06 + idx * 0.04})`
          : `rgba(18, 24, 30, ${0.06 + idx * 0.04})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      ctx.strokeStyle = isDark ? 'rgba(236, 232, 224, 0.06)' : 'rgba(18, 24, 30, 0.06)';
      ctx.beginPath();
      ctx.moveTo(core.x - baseR * 2.8, core.y);
      ctx.lineTo(core.x + baseR * 2.8, core.y);
      ctx.moveTo(core.x, core.y - baseR * 2.8);
      ctx.lineTo(core.x, core.y + baseR * 2.8);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(core.x, core.y, 7 + pulse * 5, 0, Math.PI * 2);
      ctx.fillStyle = signalColor;
      ctx.fill();

      if (!reducedMotion) {
        for (const p of packets) {
          p.t += p.speed;
          if (p.t >= 1) {
            p.t = 0;
            if (p.highlight) pulse = Math.min(1, pulse + 0.35);
          }
          const s = getStreamPts(p.stream);
          const pos = cubicPoint(p.t, s.p0, s.p1, s.p2, s.p3);
          const fade = Math.sin(p.t * Math.PI);
          ctx.globalAlpha = Math.max(0.08, fade * 0.9);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.highlight ? signalColor : dataColor;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(drawFrame);
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', (e) => {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });
    drawFrame();
  }

  /* ------------------------------------------------------------------------
     Magnetic Buttons (Desktop only)
     ------------------------------------------------------------------------ */
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Kinetic Telemetry Count-Up
     ------------------------------------------------------------------------ */
  const counters = Array.from(document.querySelectorAll('[data-count]'));
  if (!reducedMotion && counters.length) {
    counters.forEach((el) => {
      const target = Number(el.getAttribute('data-count'));
      if (!target) return;
      const start = performance.now();
      const duration = 750;
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Entity Resolution Engine Lab (Anonymized Synthetic Demo)
     Shows: Survivor Selection · Field Transfer · Duplicate Removal ·
            Non-Matching Lookalike Isolation · Dynamic Signal-Based Scoring
     ------------------------------------------------------------------------ */
  const SCENARIOS = {
    direct: {
      id: '#GR-0041',
      separateId: '#ENT-0912',
      logic: 'PRIORITY<br/>SURVIVOR<br/>+ DEDUP',
      attrsOrder: [
        ['name', 'Entity Name'],
        ['hq', 'Headquarters'],
        ['revenue', 'Revenue'],
        ['employees', 'Employees'],
        ['funding', 'Stage'],
        ['website', 'Domain']
      ],
      records: [
        {
          id: 'r0',
          vendor: 'Vendor A',
          priority: 1,
          enabled: true,
          matches: true,
          title: 'Helios Cloud Analytics, Inc.',
          summary: 'HQ: Bengaluru, IN · Domain: <code>helioscloud.example</code> · Rev: <em>missing</em>',
          attrs: { name: 'Helios Cloud Analytics, Inc.', hq: 'Bengaluru, India', revenue: null, employees: null, funding: null, website: 'helioscloud.example' }
        },
        {
          id: 'r1',
          vendor: 'Vendor B',
          priority: 2,
          enabled: true,
          matches: true,
          title: 'Helios Cloud',
          summary: 'Rev: $42.0M (ARR) · Stage: Series C · <code>helioscloud.example</code>',
          attrs: { name: 'Helios Cloud', hq: null, revenue: '$42.0M (ARR)', employees: null, funding: 'Series C', website: 'helioscloud.example' }
        },
        {
          id: 'r2',
          vendor: 'Vendor C',
          priority: 3,
          enabled: true,
          matches: true,
          title: 'HeliosAnalytics',
          summary: 'HQ: Bangalore · Staff: 240 · Rev: $39.5M',
          attrs: { name: 'HeliosAnalytics', hq: 'Bangalore, IN', revenue: '$39.5M', employees: '240', funding: null, website: null }
        },
        {
          id: 'r3',
          vendor: 'Vendor D',
          priority: 4,
          enabled: true,
          matches: true,
          title: 'Helios Cloud Inc.',
          summary: 'HQ: Bengaluru · <code>helioscloud.example</code> · Duplicate filing',
          attrs: { name: 'Helios Cloud Inc.', hq: 'Bengaluru, India', revenue: '$42.0M (ARR)', employees: null, funding: 'Series C', website: 'helioscloud.example' }
        },
        {
          id: 'r4',
          vendor: 'Vendor E',
          priority: 5,
          enabled: true,
          matches: false,
          rejectReason: 'Different domain (<code>heliossolar.example</code>) &amp; unrelated sector (Renewable Energy) — prevented false merge.',
          title: 'Helios Solar Energy Pvt.',
          summary: 'HQ: Ahmedabad · Domain: <code>heliossolar.example</code> · Solar Mfg',
          attrs: { name: 'Helios Solar Energy Pvt.', hq: 'Ahmedabad, India', sector: 'Renewable Energy', website: 'heliossolar.example' }
        }
      ],
      score: (matched) => {
        if (!matched.length) return { pct: 0, label: 'No match feeds', signals: [] };
        let pct = 50;
        const signals = [['Base Match', '+50', true]];
        const sharedDomains = matched.filter((r) => r.attrs.website === 'helioscloud.example').length;
        if (sharedDomains >= 2) { pct += 26; signals.push(['Shared Domain', '+26', true]); }
        if (matched.length >= 2) { pct += 12; signals.push(['Name Fuzzy', '+12', true]); }
        if (matched.length >= 3) { pct += 6; signals.push([`${matched.length}× Corroborated`, '+6', true]); }
        if (matched.length === 1) { signals.push(['Single Source', 'unverified', false]); }
        return { pct: Math.min(96, pct), label: matched.length >= 2 ? 'Direct key match' : 'Single feed only', signals };
      },
      traceNote: (matched, removed, survivor, unmatched) => {
        if (!survivor) return '<strong>No Matched Sources.</strong> Enable at least one matching feed.';
        return `<strong>Dedup Complete:</strong> <strong>${survivor.vendor} (P${survivor.priority})</strong> selected as survivor; missing fields transferred from matched duplicates, then <strong>${removed.length} duplicate${removed.length === 1 ? '' : 's'} removed</strong>.${unmatched.length ? ` <strong>${unmatched[0].vendor}</strong> isolated as a separate entity.` : ''}`;
      }
    },
    transitive: {
      id: '#GR-0194',
      separateId: '#ENT-0987',
      logic: 'A = B<br/>B = C<br/>→ A=B=C',
      attrsOrder: [
        ['name', 'Entity Name'],
        ['hq', 'Headquarters'],
        ['revenue', 'Revenue'],
        ['sector', 'Sector'],
        ['usOffice', 'Secondary Hub'],
        ['link', 'Linkage Chain']
      ],
      records: [
        {
          id: 'r0',
          vendor: 'Vendor A',
          priority: 1,
          enabled: true,
          matches: true,
          nodeRole: 'Node A',
          title: 'Northstar Bio Ltd.',
          summary: 'HQ: Hyderabad · Key: <code>TXN-882</code> · Rev: <em>missing</em>',
          attrs: { name: 'Northstar Bio Ltd.', hq: 'Hyderabad, India', revenue: null, sector: 'Biotech', usOffice: null, link: 'TXN-882 (Node A)' }
        },
        {
          id: 'r1',
          vendor: 'Vendor B',
          priority: 2,
          enabled: true,
          matches: true,
          nodeRole: 'Bridge B',
          title: 'NSB Labs',
          summary: 'Bridges <code>TXN-882</code> ↔ <code>REG-409</code> · Rev: $18.4M',
          attrs: { name: 'NSB Labs', hq: null, revenue: '$18.4M', sector: 'Life Sciences', usOffice: null, link: 'TXN-882 ↔ REG-409' }
        },
        {
          id: 'r2',
          vendor: 'Vendor C',
          priority: 3,
          enabled: true,
          matches: true,
          nodeRole: 'Node C',
          title: 'Northstar Therapeutics',
          summary: 'Key: <code>REG-409</code> · Office: Boston, USA',
          attrs: { name: 'Northstar Therapeutics', hq: null, revenue: null, sector: 'Biotech', usOffice: 'Boston, USA', link: 'REG-409 (Node C)' }
        },
        {
          id: 'r3',
          vendor: 'Vendor D',
          priority: 4,
          enabled: true,
          matches: true,
          nodeRole: 'Alias C',
          title: 'NSB Bio Group',
          summary: 'Key: <code>REG-409</code> · Rev: $18.9M · Co-investor match',
          attrs: { name: 'NSB Bio Group', hq: 'Hyderabad, India', revenue: '$18.9M', sector: 'Biotech', usOffice: null, link: 'REG-409 (Alias)' }
        },
        {
          id: 'r4',
          vendor: 'Vendor E',
          priority: 5,
          enabled: true,
          matches: false,
          rejectReason: 'Zero shared bridge IDs &amp; unrelated industry (Road Freight vs. Biotech) — quarantined as separate entity.',
          title: 'Northstar Freight Logistics',
          summary: 'HQ: Chennai · Cargo &amp; Haulage · No shared keys',
          attrs: { name: 'Northstar Freight Logistics', hq: 'Chennai, India', sector: 'Road Freight', link: 'None' }
        }
      ],
      score: (matched) => {
        if (!matched.length) return { pct: 0, label: 'No match feeds', signals: [] };
        const hasBridge = matched.some((r) => r.vendor === 'Vendor B');
        const hasA = matched.some((r) => r.vendor === 'Vendor A');
        const hasC = matched.some((r) => r.vendor === 'Vendor C' || r.vendor === 'Vendor D');
        if (hasBridge && hasA && hasC) {
          return {
            pct: 86,
            label: 'Indirect bridge (A=B=C)',
            signals: [['Key Bridge', '+44', true], ['Graph Closure', '+48', true], ['2-Hop Penalty', '−6', false]]
          };
        }
        if (hasA && hasC && !hasBridge) {
          return {
            pct: 51,
            label: 'Split · 2 components',
            signals: [['Name Token', '+51', true], ['Bridge Missing', 'broken', false]]
          };
        }
        return {
          pct: 64,
          label: 'Partial linkage',
          signals: [['Partial Nodes', '+64', true], ['Incomplete Hop', '−10', false]]
        };
      },
      traceNote: (matched, removed, survivor, unmatched) => {
        const hasBridge = matched.some((r) => r.vendor === 'Vendor B');
        const hasA = matched.some((r) => r.vendor === 'Vendor A');
        const hasC = matched.some((r) => r.vendor === 'Vendor C' || r.vendor === 'Vendor D');
        if (hasBridge && hasA && hasC) {
          return `<strong>Transitive Closure Achieved:</strong> Node A &amp; Node C share zero raw keys, yet <strong>Vendor B (Bridge)</strong> links <code>TXN-882 ↔ REG-409</code>. Missing fields transfer to <strong>${survivor.vendor}</strong>, removing <strong>${removed.length} duplicates</strong>.${unmatched.length ? ` <strong>${unmatched[0].vendor}</strong> stays separate.` : ''}`;
        }
        return `<strong>Chain Broken (Split Graph):</strong> Without bridge feed <strong>Vendor B</strong>, <code>TXN-882</code> and <code>REG-409</code> cannot be safely merged and split into separate entities. Re-enable <strong>Vendor B</strong> to restore closure.`;
      }
    },
    conflict: {
      id: '#GR-0307',
      separateId: '#ENT-0944',
      logic: 'CONFLICT<br/>PRIORITY<br/>RULES',
      attrsOrder: [
        ['name', 'Entity Name'],
        ['hq', 'Headquarters'],
        ['revenue', 'Revenue'],
        ['employees', 'Employees'],
        ['sector', 'Sector'],
        ['website', 'Domain']
      ],
      records: [
        {
          id: 'r0',
          vendor: 'Vendor A',
          priority: 1,
          enabled: true,
          matches: true,
          title: 'Meridian Logistics Ltd.',
          summary: 'HQ: Mumbai · Rev: $128.0M (Audited) · <code>meridianlog.example</code>',
          attrs: { name: 'Meridian Logistics Ltd.', hq: 'Mumbai, India', revenue: '$128.0M (Audited)', employees: null, sector: 'Supply Chain', website: 'meridianlog.example' }
        },
        {
          id: 'r1',
          vendor: 'Vendor B',
          priority: 2,
          enabled: true,
          matches: true,
          title: 'Meridian Freight',
          summary: 'HQ: Pune <em>(conflict)</em> · Rev: $115.0M (Est.) <em>(conflict)</em>',
          attrs: { name: 'Meridian Freight', hq: 'Pune, India', revenue: '$115.0M (Est.)', employees: null, sector: 'Logistics Tech', website: 'meridianlog.example' }
        },
        {
          id: 'r2',
          vendor: 'Vendor C',
          priority: 3,
          enabled: true,
          matches: true,
          title: 'Meridian Global',
          summary: 'Employees: 620 · HQ/Rev: <em>missing</em> · <code>meridianlog.example</code>',
          attrs: { name: 'Meridian Global', hq: null, revenue: null, employees: '620', sector: 'Supply Chain', website: 'meridianlog.example' }
        },
        {
          id: 'r3',
          vendor: 'Vendor D',
          priority: 4,
          enabled: true,
          matches: true,
          title: 'Meridian Logistics',
          summary: 'HQ: Mumbai · Rev: $98.0M (Prior FY) <em>(stale)</em>',
          attrs: { name: 'Meridian Logistics', hq: 'Mumbai, India', revenue: '$98.0M (Prior FY)', employees: null, sector: 'Freight', website: 'meridianlog.example' }
        },
        {
          id: 'r4',
          vendor: 'Vendor E',
          priority: 5,
          enabled: true,
          matches: false,
          rejectReason: 'Different domain (<code>meridianwealth.example</code>) &amp; financial services sector — kept separate from logistics cluster.',
          title: 'Meridian Wealth Advisors',
          summary: 'HQ: Delhi · Domain: <code>meridianwealth.example</code> · Asset Mgmt',
          attrs: { name: 'Meridian Wealth Advisors', hq: 'New Delhi, India', sector: 'Asset Management', website: 'meridianwealth.example' }
        }
      ],
      score: (matched) => {
        if (!matched.length) return { pct: 0, label: 'No match feeds', signals: [] };
        let pct = 91;
        const signals = [['Domain Match', '+91', true]];
        const hqVals = new Set(matched.map((r) => r.attrs.hq).filter(Boolean));
        const revVals = new Set(matched.map((r) => r.attrs.revenue).filter(Boolean));
        if (hqVals.size > 1) {
          const pen = (hqVals.size - 1) * 7;
          pct -= pen;
          signals.push(['HQ Conflict', `−${pen}`, false]);
        }
        if (revVals.size > 1) {
          const pen = (revVals.size - 1) * 6;
          pct -= pen;
          signals.push(['Rev Conflict', `−${pen}`, false]);
        }
        if (hqVals.size <= 1 && revVals.size <= 1) {
          signals.push(['Zero Conflicts', 'aligned', true]);
        }
        return { pct: Math.max(48, pct), label: hqVals.size > 1 || revVals.size > 1 ? 'Priority tie-break' : 'All values agree', signals };
      },
      traceNote: (matched, removed, survivor, unmatched) => {
        if (!survivor) return '<strong>No Matched Sources.</strong> Enable a matching vendor feed.';
        return `<strong>Priority Survivorship:</strong> Conflicting HQ/revenue values resolved in favor of <strong>${survivor.vendor} (P${survivor.priority})</strong>, lower-priority conflicting values discarded, missing headcount transferred, and <strong>${removed.length} duplicate${removed.length === 1 ? '' : 's'} removed</strong>.${unmatched.length ? ` <strong>${unmatched[0].vendor}</strong> excluded.` : ''}`;
      }
    }
  };

  let currentScenarioKey = 'direct';
  let erMode = 'dedup'; // 'raw' | 'dedup'
  let scenarioState = JSON.parse(JSON.stringify(SCENARIOS));
  let runTimers = [];
  let isRunningPass = false;

  const recordsEl = document.getElementById('er-records');
  const fieldsEl = document.getElementById('er-golden-fields');
  const traceEl = document.getElementById('er-trace');
  const countEl = document.getElementById('er-active-count');
  const idEl = document.getElementById('er-golden-id');
  const survivorMetaEl = document.getElementById('er-survivor-meta');
  const scoreEl = document.getElementById('er-golden-score');
  const scoreSubEl = document.getElementById('er-score-sub');
  const breakdownEl = document.getElementById('er-score-breakdown');
  const goldenBox = document.getElementById('er-golden');
  const svgEl = document.getElementById('er-svg');
  const outputHeadingEl = document.getElementById('er-output-heading');
  const outputStatusEl = document.getElementById('er-output-status');
  const dedupViewEl = document.getElementById('er-dedup-view');
  const rawViewEl = document.getElementById('er-raw-view');
  const rawTableEl = document.getElementById('er-raw-table');
  const rawCountEl = document.getElementById('er-raw-count');
  const sepCardEl = document.getElementById('er-separate-card');
  const sepTagEl = document.getElementById('er-separate-tag');
  const sepIdEl = document.getElementById('er-separate-id');
  const sepBodyEl = document.getElementById('er-separate-body');
  const phasePillEl = document.getElementById('er-phase-pill');
  const runBtnEl = document.getElementById('er-run-btn');
  const runLabelEl = document.getElementById('er-run-label');
  const erStageEl = document.getElementById('er-stage');

  function clearRunTimers() {
    runTimers.forEach((t) => clearTimeout(t));
    runTimers = [];
    isRunningPass = false;
    if (runBtnEl) runBtnEl.disabled = false;
    if (runLabelEl) runLabelEl.textContent = 'Run Resolution Pass';
  }

  function setPhase(text, running = false) {
    if (!phasePillEl) return;
    phasePillEl.textContent = text;
    phasePillEl.classList.toggle('running', running);
  }

  function pulseFunnel() {
    document.querySelectorAll('.er-funnel-cell').forEach((cell) => {
      cell.classList.remove('pulse-num');
      void cell.offsetWidth;
      cell.classList.add('pulse-num');
      setTimeout(() => cell.classList.remove('pulse-num'), 320);
    });
  }

  function resolveER(sc) {
    const activeAll = sc.records.filter((r) => r.enabled);
    const activeMatched = activeAll.filter((r) => r.matches).sort((a, b) => a.priority - b.priority);
    const activeUnmatched = activeAll.filter((r) => !r.matches);
    const hasBridge = activeMatched.some((r) => r.vendor === 'Vendor B');
    const isSplitTransitive =
      currentScenarioKey === 'transitive' &&
      !hasBridge &&
      activeMatched.some((r) => r.vendor === 'Vendor A') &&
      activeMatched.some((r) => r.vendor === 'Vendor C' || r.vendor === 'Vendor D');

    const cluster = isSplitTransitive
      ? activeMatched.filter((r) => r.vendor === 'Vendor A')
      : activeMatched;
    const splitOut = isSplitTransitive
      ? activeMatched.filter((r) => r.vendor !== 'Vendor A')
      : [];

    const survivor = cluster[0] || null;
    const removed = cluster.slice(1);
    const transferredByVendor = {};

    const resolvedFields = [];
    for (const [k, label] of sc.attrsOrder) {
      const candidates = cluster.filter((r) => r.attrs[k] !== undefined && r.attrs[k] !== null);
      if (!candidates.length) continue;
      const winner = candidates[0];
      const distinctVals = new Set(candidates.map((c) => c.attrs[k]));
      const isConflict = distinctVals.size > 1;
      const isTransferred = survivor && winner.id !== survivor.id;
      if (isTransferred) {
        if (!transferredByVendor[winner.id]) transferredByVendor[winner.id] = [];
        transferredByVendor[winner.id].push(label);
      }
      resolvedFields.push({
        label,
        value: winner.attrs[k],
        source: `${winner.vendor} · P${winner.priority}`,
        tagType: isTransferred ? 'transfer' : isConflict ? 'conflict' : 'primary',
        tagText: isTransferred ? '← Transferred' : isConflict ? 'P-Win · Conflict' : 'Primary'
      });
    }

    const scoreInfo = SCENARIOS[currentScenarioKey].score(activeMatched);
    return {
      activeAll,
      activeMatched,
      cluster,
      splitOut,
      activeUnmatched,
      survivor,
      removed,
      transferredByVendor,
      resolvedFields,
      scoreInfo,
      isSplitTransitive
    };
  }

  /* Dynamic pixel-accurate SVG bridge aligned dead-center to real DOM cards */
  function drawBridgeSVG() {
    if (!svgEl || !recordsEl) return;
    const svgRect = svgEl.getBoundingClientRect();
    if (svgRect.width < 10 || svgRect.height < 10) return;

    const w = svgRect.width;
    const h = svgRect.height;
    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);

    const sc = scenarioState[currentScenarioKey];
    const res = resolveER(sc);
    const splitIds = new Set(res.splitOut.map((r) => r.id));
    const cards = Array.from(recordsEl.querySelectorAll('.er-record'));
    const isDedup = erMode === 'dedup';

    let markup = '';

    if (!isDedup) {
      // Straight neutral pass-through lines into matching raw staging rows
      const rawRows = rawTableEl ? Array.from(rawTableEl.querySelectorAll('.er-raw-row')) : [];
      sc.records.forEach((rec, i) => {
        const card = cards[i];
        if (!card) return;
        const cRect = card.getBoundingClientRect();
        const y1 = cRect.top + cRect.height / 2 - svgRect.top;
        const row = rawRows[i];
        const y2 = row ? row.getBoundingClientRect().top + row.getBoundingClientRect().height / 2 - svgRect.top : y1;
        const cls = rec.enabled ? 'er-edge raw-edge' : 'er-edge off-edge';
        const cx = w * 0.5;
        markup += `<path class="${cls}" d="M 0 ${y1.toFixed(1)} C ${cx.toFixed(1)} ${y1.toFixed(1)}, ${cx.toFixed(1)} ${y2.toFixed(1)}, ${w.toFixed(1)} ${y2.toFixed(1)}" />`;
        if (rec.enabled) {
          markup += `<circle cx="0" cy="${y1.toFixed(1)}" r="2.5" fill="var(--ink-muted)" />`;
          markup += `<circle cx="${w.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.5" fill="var(--ink-muted)" />`;
        }
      });
    } else {
      const gRect = goldenBox?.getBoundingClientRect();
      const sRect = sepCardEl?.getBoundingClientRect();
      const goldY = gRect ? Math.min(h - 24, Math.max(24, gRect.top + gRect.height / 2 - svgRect.top)) : h * 0.36;
      const sepY = sRect ? Math.min(h - 18, Math.max(40, sRect.top + sRect.height / 2 - svgRect.top)) : h * 0.84;
      const cx1 = w * 0.44;
      const cx2 = w * 0.58;

      let hasGold = false;
      let hasSep = false;

      sc.records.forEach((rec, i) => {
        const card = cards[i];
        if (!card) return;
        const cRect = card.getBoundingClientRect();
        const y1 = cRect.top + cRect.height / 2 - svgRect.top;

        if (!rec.enabled) {
          markup += `<path class="er-edge off-edge" d="M 0 ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${goldY.toFixed(1)}, ${w.toFixed(1)} ${goldY.toFixed(1)}" />`;
        } else if (!rec.matches || splitIds.has(rec.id)) {
          hasSep = true;
          markup += `<path class="er-edge isolated-edge" d="M 0 ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${sepY.toFixed(1)}, ${w.toFixed(1)} ${sepY.toFixed(1)}" />`;
          markup += `<circle cx="0" cy="${y1.toFixed(1)}" r="2.8" fill="var(--data)" />`;
        } else if (res.survivor && rec.id === res.survivor.id) {
          hasGold = true;
          markup += `<path class="er-edge survivor-edge" d="M 0 ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${goldY.toFixed(1)}, ${w.toFixed(1)} ${goldY.toFixed(1)}" />`;
          markup += `<circle cx="0" cy="${y1.toFixed(1)}" r="3.4" fill="var(--ok)" />`;
        } else {
          hasGold = true;
          markup += `<path class="er-edge active-edge" d="M 0 ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${goldY.toFixed(1)}, ${w.toFixed(1)} ${goldY.toFixed(1)}" />`;
          markup += `<circle cx="0" cy="${y1.toFixed(1)}" r="2.8" fill="var(--signal)" />`;
        }
      });

      if (hasGold) {
        markup += `<circle cx="${w.toFixed(1)}" cy="${goldY.toFixed(1)}" r="4.5" fill="var(--ok)" />`;
      }
      if (hasSep) {
        markup += `<circle cx="${w.toFixed(1)}" cy="${sepY.toFixed(1)}" r="4" fill="var(--data)" />`;
      }
    }

    svgEl.innerHTML = markup;
  }

  function renderER(animateFlash = false, highlightTransfers = false) {
    const sc = scenarioState[currentScenarioKey];
    const res = resolveER(sc);
    const {
      activeAll, cluster, splitOut, activeUnmatched, survivor, removed,
      transferredByVendor, resolvedFields, scoreInfo, isSplitTransitive
    } = res;
    const isDedup = erMode === 'dedup';
    const splitIds = new Set(splitOut.map((r) => r.id));

    // Toggle right-hand view cleanly (Before = Raw Staging Table | After Dedup = Golden + Separate)
    if (dedupViewEl) dedupViewEl.hidden = !isDedup;
    if (rawViewEl) rawViewEl.hidden = isDedup;
    if (outputHeadingEl) outputHeadingEl.textContent = isDedup ? 'Reconciled Output' : 'Unmerged Output';
    if (outputStatusEl) outputStatusEl.textContent = isDedup ? 'After Deduplication' : 'Before Resolution';

    // Funnel summary bar
    const fnIn = document.getElementById('fn-incoming');
    const fnMa = document.getElementById('fn-matched');
    const fnRm = document.getElementById('fn-removed');
    const fnGo = document.getElementById('fn-golden');
    const fnSp = document.getElementById('fn-separate');
    if (fnIn) fnIn.textContent = String(activeAll.length);
    if (fnMa) fnMa.textContent = isDedup ? String(cluster.length) : '—';
    if (fnRm) fnRm.textContent = isDedup ? String(removed.length) : '0';
    if (fnGo) fnGo.textContent = isDedup ? String(survivor ? 1 : 0) : '—';
    if (fnSp) fnSp.textContent = isDedup ? String(activeUnmatched.length + (splitOut.length ? 1 : 0)) : '—';

    // Render left vendor feed cards
    if (recordsEl) {
      recordsEl.innerHTML = '';
      sc.records.forEach((rec) => {
        const isSurv = survivor && rec.id === survivor.id;
        const isSplit = splitIds.has(rec.id);
        const isDupRemoved = isDedup && rec.enabled && rec.matches && !isSurv && !isSplit;
        const isUnmatched = rec.enabled && (!rec.matches || isSplit);

        let cls = 'er-record';
        let badgeCls = 'er-status-badge';
        let badgeTxt = 'OFF';
        let actionTxt = '';
        let actionCls = 'er-rec-action';

        if (!rec.enabled) {
          cls += ' inactive';
          badgeTxt = 'EXCLUDED';
        } else if (!isDedup) {
          badgeTxt = 'RAW FEED';
          actionTxt = 'Pending matching & deduplication';
        } else if (isSurv) {
          cls += ' survivor';
          badgeCls += ' badge-survivor';
          badgeTxt = 'SURVIVOR';
          actionTxt = `Primary record kept as ${sc.id}`;
          actionCls += ' action-transfer';
        } else if (isDupRemoved) {
          cls += ' deduped';
          badgeCls += ' badge-deduped';
          badgeTxt = 'REMOVED';
          const transferred = transferredByVendor[rec.id];
          if (transferred && transferred.length) {
            actionTxt = `→ Transferred ${transferred.join(', ')} to ${survivor.vendor}`;
            actionCls += ' action-transfer';
          } else {
            actionTxt = '→ Duplicate merged & removed';
            actionCls += ' action-drop';
          }
        } else if (isUnmatched) {
          cls += ' unmatched';
          badgeCls += ' badge-nomatch';
          badgeTxt = isSplit ? 'SPLIT' : 'NO MATCH';
          actionTxt = isSplit ? '→ Bridge missing: unlinked' : `→ Isolated as ${sc.separateId}`;
          actionCls += ' action-isolate';
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = cls;
        btn.setAttribute('aria-pressed', String(rec.enabled));
        btn.innerHTML = `
          <div class="er-record-top">
            <div class="er-vendor-head">
              <span class="er-vendor-name">${rec.vendor}</span>
              <span class="er-prio">P${rec.priority}</span>
            </div>
            <span class="${badgeCls}">${badgeTxt}</span>
          </div>
          <div class="er-rec-fields"><span class="er-rec-title">${rec.title}</span> · ${rec.summary}</div>
          ${actionTxt ? `<div class="${actionCls}">${actionTxt}</div>` : ''}
        `;
        btn.addEventListener('click', () => {
          clearRunTimers();
          rec.enabled = !rec.enabled;
          renderER(true, false);
          setPhase('Updated');
        });
        recordsEl.appendChild(btn);
      });
    }

    // Render Raw Staging Table (for Before mode)
    if (rawTableEl) {
      rawTableEl.innerHTML = sc.records
        .map((rec) => {
          const dim = rec.enabled ? '' : 'style="opacity:0.32"';
          const status = !rec.enabled ? 'Excluded' : rec.matches ? 'Unmerged' : 'Unmatched?';
          return `
            <div class="er-raw-row" ${dim}>
              <span class="er-raw-vendor">${rec.vendor}</span>
              <span class="er-raw-name">${rec.title}</span>
              <span class="er-raw-warn">${status}</span>
            </div>`;
        })
        .join('');
    }
    if (rawCountEl) rawCountEl.textContent = `${activeAll.length} separate rows`;

    // Render Golden Record (for After Dedup mode)
    if (countEl) countEl.textContent = `${activeAll.length} / ${sc.records.length} active`;
    if (idEl) idEl.textContent = `ENTITY_ID · ${sc.id}`;
    if (survivorMetaEl) {
      survivorMetaEl.textContent = survivor
        ? `Survivor: ${survivor.vendor} (P${survivor.priority}) · ${removed.length} dup${removed.length === 1 ? '' : 's'} removed`
        : 'No surviving entity';
    }
    if (scoreEl) {
      scoreEl.textContent = scoreInfo.pct ? `Match Score ${scoreInfo.pct}%` : 'No Match';
      scoreEl.style.color =
        scoreInfo.pct >= 85 ? 'var(--ok)' : scoreInfo.pct >= 65 ? 'var(--signal)' : 'var(--ink-muted)';
    }
    if (scoreSubEl) scoreSubEl.textContent = scoreInfo.label;

    if (breakdownEl) {
      breakdownEl.innerHTML = scoreInfo.signals.length
        ? scoreInfo.signals
            .map(([k, v, pos]) => `<span>${k} <strong class="${pos ? 'sig-pos' : 'sig-neg'}">${v}</strong></span>`)
            .join('')
        : '<span>Enable vendor feeds to score match signals.</span>';
    }

    if (fieldsEl) {
      if (!resolvedFields.length) {
        fieldsEl.innerHTML = '<div style="font-size:12.5px;color:var(--ink-muted);">Enable at least one matching vendor feed to construct the golden record.</div>';
      } else {
        fieldsEl.innerHTML = resolvedFields
          .map(
            (row) => `
              <div class="er-field-row ${highlightTransfers && row.tagType === 'transfer' ? 'field-transfer-flash' : ''}">
                <span class="er-field-key">${row.label}</span>
                <span class="er-field-val">${row.value}</span>
                <span class="er-field-meta">
                  <span class="er-field-src">${row.source}</span>
                  <span class="er-field-tag tag-${row.tagType}">${row.tagText}</span>
                </span>
              </div>`
          )
          .join('');
      }
    }

    // Separate / Unmatched Card
    if (sepCardEl && sepBodyEl && sepTagEl && sepIdEl) {
      const blocks = [];
      activeUnmatched.forEach((u) => {
        blocks.push(`
          <div class="er-separate-name">${u.title} <span style="font-weight:400;color:var(--ink-muted);font-size:12px;">(${u.vendor})</span></div>
          <div class="er-separate-reason">${u.rejectReason}</div>
        `);
      });
      if (isSplitTransitive) {
        blocks.push(`
          <div class="er-separate-name" style="margin-top:${blocks.length ? '8px' : '0'};">${splitOut.map((x) => x.title).join(' / ')}</div>
          <div class="er-separate-reason">Unlinked component after disabling bridge <strong>Vendor B</strong> — kept separate rather than risking a false merge.</div>
        `);
      }
      if (!blocks.length) {
        sepTagEl.textContent = 'NO ISOLATED ENTITIES';
        sepIdEl.textContent = '—';
        sepBodyEl.innerHTML = '<div class="er-separate-reason">All unmatched feeds are currently toggled off. Enable the non-matching vendor to observe isolation.</div>';
      } else {
        sepTagEl.textContent = isSplitTransitive ? 'UNLINKED & UNMATCHED · KEPT SEPARATE' : 'NO MATCH · KEPT SEPARATE';
        sepIdEl.textContent = sc.separateId;
        sepBodyEl.innerHTML = blocks.join('');
      }
    }

    if (traceEl) {
      traceEl.innerHTML = isDedup
        ? SCENARIOS[currentScenarioKey].traceNote(res.activeMatched, removed, survivor, activeUnmatched)
        : `<strong>Pre-Dedup Snapshot:</strong> Showing <strong>${activeAll.length}</strong> unmerged vendor records in staging. Toggle <strong>After Dedup</strong> or click <strong>Run Resolution Pass</strong> to merge duplicates, transfer missing attributes, and isolate non-matching feeds.`;
    }

    if (animateFlash && goldenBox && isDedup) {
      goldenBox.classList.remove('flash');
      void goldenBox.offsetWidth;
      goldenBox.classList.add('flash');
      setTimeout(() => goldenBox.classList.remove('flash'), 420);
    }

    // Recompute exact SVG connector paths after layout paints
    requestAnimationFrame(drawBridgeSVG);
  }

  function setERMode(mode, withFlash = true, highlightTransfers = false) {
    erMode = mode;
    document.querySelectorAll('.er-mode-btn').forEach((b) => {
      const sel = b.getAttribute('data-mode') === mode;
      b.classList.toggle('active', sel);
      b.setAttribute('aria-pressed', String(sel));
    });
    renderER(withFlash, highlightTransfers);
    pulseFunnel();
  }

  document.querySelectorAll('.er-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearRunTimers();
      const m = btn.getAttribute('data-mode');
      setERMode(m, true, m === 'dedup');
      setPhase(m === 'dedup' ? 'Deduplicated' : 'Before Dedup');
    });
  });

  document.querySelectorAll('.er-scenario-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearRunTimers();
      currentScenarioKey = btn.getAttribute('data-scenario');
      document.querySelectorAll('.er-scenario-btn').forEach((b) => {
        const sel = b === btn;
        b.classList.toggle('active', sel);
        b.setAttribute('aria-selected', String(sel));
      });
      renderER(true, false);
      pulseFunnel();
      setPhase('Ready');
    });
  });

  document.getElementById('er-run-btn')?.addEventListener('click', () => {
    if (isRunningPass) return;
    clearRunTimers();
    isRunningPass = true;
    if (runBtnEl) runBtnEl.disabled = true;
    if (runLabelEl) runLabelEl.textContent = 'Running…';

    // Step 1: Reset to unmerged Before view
    setERMode('raw', false, false);
    setPhase('01 · Matching', true);

    const cards = Array.from(document.querySelectorAll('.er-record:not(.inactive)'));
    const stepDelay = reducedMotion ? 10 : 120;

    // Step 2: Scan each active feed & pulse transfer wave
    cards.forEach((c, i) => {
      runTimers.push(
        setTimeout(() => c.classList.add('resolving'), i * stepDelay)
      );
      runTimers.push(
        setTimeout(() => {
          if (i === 0) setPhase('02 · Transferring', true);
          c.classList.remove('resolving');
          c.classList.add('transferring');
        }, i * stepDelay + (reducedMotion ? 20 : 280))
      );
      runTimers.push(
        setTimeout(() => c.classList.remove('transferring'), i * stepDelay + (reducedMotion ? 30 : 540))
      );
    });

    // Step 3: Commit deduplication, highlight transferred fields & isolate lookalike
    runTimers.push(
      setTimeout(() => {
        setERMode('dedup', true, true);
        setPhase('Complete');
        isRunningPass = false;
        if (runBtnEl) runBtnEl.disabled = false;
        if (runLabelEl) runLabelEl.textContent = 'Run Resolution Pass';
        const r = resolveER(scenarioState[currentScenarioKey]);
        showToast(`Deduped ${r.removed.length} · 1 Golden + ${r.activeUnmatched.length + (r.splitOut.length ? 1 : 0)} Separate`);
      }, cards.length * stepDelay + (reducedMotion ? 40 : 480))
    );
  });

  // Keep SVG connectors pixel-aligned on resize
  window.addEventListener('resize', () => requestAnimationFrame(drawBridgeSVG));
  if ('ResizeObserver' in window && erStageEl) {
    new ResizeObserver(() => requestAnimationFrame(drawBridgeSVG)).observe(erStageEl);
  }

  renderER(false, false);

  /* ------------------------------------------------------------------------
     Production Systems Blueprint Explorer & Stage Inspector
     ------------------------------------------------------------------------ */
  const sysBtns = Array.from(document.querySelectorAll('.sys-nav-btn'));
  const sysViews = Array.from(document.querySelectorAll('.sys-view'));

  function selectSystem(id) {
    sysBtns.forEach((b) => {
      const sel = b.getAttribute('data-sys') === id;
      b.classList.toggle('active', sel);
      b.setAttribute('aria-selected', String(sel));
    });
    sysViews.forEach((v) => v.classList.toggle('active', v.id === id));
  }

  sysBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectSystem(btn.getAttribute('data-sys')));
  });

  document.querySelectorAll('.schematic').forEach((schem) => {
    const detailTarget = document.getElementById(schem.getAttribute('data-detail-target'));
    const nodes = Array.from(schem.querySelectorAll('.stage-node'));
    nodes.forEach((node) => {
      node.addEventListener('click', () => {
        nodes.forEach((n) => n.classList.toggle('active', n === node));
        if (detailTarget) {
          detailTarget.innerHTML = node.getAttribute('data-detail') || '';
          detailTarget.classList.remove('detail-swap');
          void detailTarget.offsetWidth;
          detailTarget.classList.add('detail-swap');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Expandable Career Chapter
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.chapter-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const el = document.getElementById(btn.getAttribute('data-expand'));
      if (!el) return;
      const open = el.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? btn.getAttribute('data-less') : btn.getAttribute('data-more');
    });
  });

  /* ------------------------------------------------------------------------
     Specification Index Filter
     ------------------------------------------------------------------------ */
  const specFilters = Array.from(document.querySelectorAll('.spec-filter'));
  const specRows = Array.from(document.querySelectorAll('.spec-row'));

  specFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      specFilters.forEach((b) => b.classList.toggle('active', b === btn));
      specRows.forEach((row) => {
        const show = f === 'all' || row.getAttribute('data-cat') === f;
        row.classList.toggle('hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Copy Buttons & Mailto Composer
     ------------------------------------------------------------------------ */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(`Copied: ${text}`);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });

  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const subject = document.getElementById('sender-subject').value.trim();
    const message = document.getElementById('sender-message').value.trim();
    if (!name || !subject || !message) {
      showToast('Please complete all fields.');
      return;
    }
    const body = `Hi Avinash,\n\n${message}\n\nBest regards,\n${name}`;
    window.location.href = `mailto:avinashmuthyala15@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast('Opening email client…');
  });

  /* ------------------------------------------------------------------------
     Command Palette (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const COMMANDS = [
    { label: 'Jump to Profile & Dossier', hint: 'Section', run: () => location.hash = '#profile' },
    { label: 'Launch Entity Resolution Lab', hint: 'Interactive', run: () => location.hash = '#lab' },
    { label: 'Run Transitive Chain (A=B=C) Demo', hint: 'Lab', run: () => { location.hash = '#lab'; document.querySelector('[data-scenario="transitive"]')?.click(); } },
    { label: 'Inspect M&A Lakehouse Blueprint', hint: 'System 01', run: () => { location.hash = '#systems'; selectSystem('sys-lakehouse'); } },
    { label: 'Inspect GenAI Vector Pipeline', hint: 'System 02', run: () => { location.hash = '#systems'; selectSystem('sys-genai'); } },
    { label: 'Inspect Search Indexing Layer', hint: 'System 03', run: () => { location.hash = '#systems'; selectSystem('sys-search'); } },
    { label: 'Inspect Retail Medallion Pipeline', hint: 'System 04', run: () => { location.hash = '#systems'; selectSystem('sys-ikea'); } },
    { label: 'Jump to Career Chapters', hint: 'Section', run: () => location.hash = '#career' },
    { label: 'Jump to Technical Specification Index', hint: 'Section', run: () => location.hash = '#stack' },
    { label: 'Jump to Contact Studio', hint: 'Section', run: () => location.hash = '#contact' },
    { label: 'Copy Email (avinashmuthyala15@gmail.com)', hint: 'Action', run: () => copyText('avinashmuthyala15@gmail.com') },
    { label: 'Request Resume via Email', hint: 'Action', run: () => { window.location.href = 'mailto:avinashmuthyala15@gmail.com?subject=Resume%20Request'; } },
    { label: 'Toggle Obsidian / Drafting Paper Theme', hint: 'Theme', run: () => themeBtn?.click() },
    { label: 'Open LinkedIn Profile', hint: 'External', run: () => window.open('https://www.linkedin.com/in/avinash-muthyala-040528270/', '_blank', 'noopener,noreferrer') }
  ];

  const cmdBackdrop = document.getElementById('cmd-backdrop');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  let cmdIdx = 0;
  let filteredCmds = COMMANDS.slice();

  function renderCmds() {
    if (!cmdList) return;
    cmdList.innerHTML = filteredCmds.length
      ? filteredCmds
          .map(
            (c, i) => `
              <button type="button" class="cmd-option ${i === cmdIdx ? 'selected' : ''}" data-ci="${i}">
                <span>${c.label}</span>
                <small>${c.hint}</small>
              </button>`
          )
          .join('')
      : '<div style="padding:14px 12px;font-size:13px;color:var(--ink-muted);">No matching commands.</div>';

    cmdList.querySelectorAll('.cmd-option').forEach((el) => {
      el.addEventListener('click', () => {
        const i = Number(el.getAttribute('data-ci'));
        closeCmd();
        filteredCmds[i]?.run();
      });
    });
  }

  function openCmd() {
    closeDrawer();
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('open');
    if (cmdInput) {
      cmdInput.value = '';
      filteredCmds = COMMANDS.slice();
      cmdIdx = 0;
      renderCmds();
      setTimeout(() => cmdInput.focus(), 10);
    }
  }

  function closeCmd() {
    cmdBackdrop?.classList.remove('open');
  }

  document.getElementById('cmd-open-btn')?.addEventListener('click', openCmd);
  document.getElementById('mobile-cmd-btn')?.addEventListener('click', openCmd);
  cmdBackdrop?.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCmds = COMMANDS.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    cmdIdx = 0;
    renderCmds();
  });

  cmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredCmds.length) cmdIdx = (cmdIdx + 1) % filteredCmds.length;
      renderCmds();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredCmds.length) cmdIdx = (cmdIdx - 1 + filteredCmds.length) % filteredCmds.length;
      renderCmds();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filteredCmds[cmdIdx];
      closeCmd();
      chosen?.run();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdBackdrop?.classList.contains('open') ? closeCmd() : openCmd();
    } else if (e.key === 'Escape') {
      closeCmd();
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal & Footer Year
     ------------------------------------------------------------------------ */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  const yr = document.getElementById('current-year');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
