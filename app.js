// AI.ATLAS v4 — Infinite 2D Interactive Architecture Canvas (Pan / Zoom / Drag / Minimap / Export SVG & PNG / Verified Repo Links)
(function () {
  const DATA = window.ATLAS_DATA;
  const GUIDE = window.ATLAS_GUIDE_DATA || null;
  const ICONS = window.ATLAS_ICONS || { ui: {}, companies: {}, repos: {} };
  const DOMAINS = DATA.domains;
  const resolveRepoParts = window.resolveAtlasRepoParts || (t => [{ label: t, url: null }]);
  const renderBrandMark = window.renderAtlasBrandMark || (() => '');
  const renderRepoGlyph = window.renderAtlasRepoGlyph || (() => '');
  const uiIcon = key => (ICONS.ui && ICONS.ui[key]) || '';
  const isMobileViewport = () => window.matchMedia('(max-width: 768px)').matches;

  // Global index & live stats
  const ALL_NODES = [];
  const NODE_BY_KEY = {};
  const DOMAIN_BY_ID = {};
  let totalLayers = 0;
  const uniqueRepos = new Set();
  const linkedRepos = new Set();

  DOMAINS.forEach(d => {
    DOMAIN_BY_ID[d.id] = d;
    totalLayers += d.layers.length;
    d.layers.forEach(l => {
      l.nodes.forEach(n => {
        n.repos.forEach(r => {
          uniqueRepos.add(r);
          resolveRepoParts(r).forEach(p => { if (p.url) linkedRepos.add(p.url); });
        });
        const entry = {
          ...n,
          domainId: d.id,
          domainNum: d.num,
          domainShort: d.short,
          domainTitle: d.title,
          layerId: l.id,
          layerName: l.name,
          fullKey: `${d.id}/${n.id}`,
          searchBlob: [n.title, n.sub, ...n.repos, l.name, d.title, d.short, n.detail.core, n.detail.pair].join(' ').toLowerCase()
        };
        ALL_NODES.push(entry);
        NODE_BY_KEY[entry.fullKey] = entry;
      });
    });
  });

  const SHORT_LABELS = {
    infra: 'AI Infra',
    data: '数据工程',
    pretrain: '预训练',
    rl: '后训练 RL',
    eval: '评测基准',
    harness: 'Agent Harness'
  };

  // Layout geometry constants for the 2D Infinite Canvas
  const RAIL_W = 196;
  const PAD_X = 36;
  const PAD_Y = 58;
  const NODE_W = 318;
  const NODE_H = 154;
  const GAP_X = 28;
  const GAP_Y = 56; // Generous space for smooth cubic-Bezier wires

  // State
  const state = {
    mode: 'atlas', // 'atlas' | 'roadmap' | 'careers'
    domainId: 'infra',
    lensId: 'all',
    eco: 'both',
    view: isMobileViewport() ? 'matrix' : 'canvas',
    // Guide filter states
    rmSector: 'all',
    rmStage: 'all',
    careerTier: 'all',
    careerRegion: 'all',
    careerRole: 'all',
    selectedId: null,
    hoveredId: null,
    drawerOpen: false,
    cmdOpen: false,
    cmdIndex: 0,
    cmdMatches: [],
    // 2D camera state
    tx: 24,
    ty: 20,
    zoom: 0.85,
    worldW: 1320,
    worldH: 1400,
    // Custom dragged node positions per domain: { [domainId]: { [nodeId]: {x, y} } }
    customPos: {},
    nodeRects: {} // current { [nodeId]: {x, y, w, h} }
  };

  // DOM refs
  const navSectorsEl = document.getElementById('navSectors');
  const heroMetricsEl = document.getElementById('heroMetrics');
  const heroSearchBtnEl = document.getElementById('heroSearchBtn');
  const heroRoadmapBtnEl = document.getElementById('heroRoadmapBtn');
  const heroCareersBtnEl = document.getElementById('heroCareersBtn');
  const heroCanvasCtaEl = document.getElementById('heroCanvasCta');
  const sectorStripEl = document.getElementById('sectorStrip');
  const guideStripEl = document.getElementById('guideStrip');
  const wsTitleEl = document.getElementById('wsTitle');
  const viewSwitchEl = document.getElementById('viewSwitch');
  const ecoSwitchEl = document.getElementById('ecoSwitch');
  const traceBarEl = document.getElementById('traceBar');

  const canvasFrameEl = document.getElementById('canvasFrame');
  const canvasViewportEl = document.getElementById('canvasViewport');
  const canvasWorldEl = document.getElementById('canvasWorld');
  const worldWiresEl = document.getElementById('worldWires');
  const worldRailsEl = document.getElementById('worldRails');
  const worldNodesEl = document.getElementById('worldNodes');
  const zoomValEl = document.getElementById('zoomVal');
  const minimapSvgEl = document.getElementById('minimapSvg');

  const matrixShellEl = document.getElementById('matrixShell');
  const roadmapShellEl = document.getElementById('roadmapShell');
  const careersShellEl = document.getElementById('careersShell');
  const detailDrawerEl = document.getElementById('detailDrawer');
  const drawerScrimEl = document.getElementById('drawerScrim');
  const themeBtnEl = document.getElementById('themeBtn');
  const themeLabelEl = document.getElementById('themeLabel');
  const cmdTriggerEl = document.getElementById('cmdTrigger');
  const cmdScrimEl = document.getElementById('cmdScrim');
  const cmdInputEl = document.getElementById('cmdInput');
  const cmdListEl = document.getElementById('cmdList');
  const toastEl = document.getElementById('toast');
  const mobileTabbarEl = document.getElementById('mobileTabbar');
  const canvasHelpWrapEl = document.getElementById('canvasHelpWrap');
  const canvasHelpBtnEl = document.getElementById('canvasHelpBtn');

  function getDomain() { return DOMAIN_BY_ID[state.domainId] || DOMAINS[0]; }

  function resolveLink(currentDomainId, ref) {
    if (ref.includes('/')) return NODE_BY_KEY[ref] || null;
    return NODE_BY_KEY[`${currentDomainId}/${ref}`] || null;
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function renderRepoHtml(repos, mode) {
    const out = [];
    repos.forEach(raw => {
      const parts = resolveRepoParts(raw);
      parts.forEach(p => {
        const ico = renderRepoGlyph(p.label, p.url);
        if (mode === 'drawer') {
          if (p.url) {
            out.push(`<a class="drw-repo-link" href="${p.url}" target="_blank" rel="noopener">${ico}<span>${p.label}</span><span class="ext-arr">↗</span></a>`);
          } else {
            out.push(`<span class="drw-repo-plain">${ico}<span>${p.label}</span></span>`);
          }
        } else {
          if (p.url) {
            out.push(`<a class="repo-link" href="${p.url}" target="_blank" rel="noopener" data-repo-link="1">${ico}<span>${p.label}</span></a>`);
          } else {
            out.push(`<span class="repo-plain">${ico}<span>${p.label}</span></span>`);
          }
        }
      });
    });
    return out.join('');
  }

  // ================= 3-WAY INTERCONNECTION HELPERS =================
  function getNodeLearningData(node) {
    if (!GUIDE) return null;
    const sector = GUIDE.roadmap.sectors.find(s => s.domainId === node.domainId);
    if (!sector) return null;
    const resMap = new Map();
    const pushRes = (r, score) => {
      if (!r || !r.url) return;
      const prev = resMap.get(r.url);
      if (!prev || score > prev.score) resMap.set(r.url, { title: r.title || r.name, url: r.url, score });
    };
    const hay = [node.title, node.sub, ...node.repos].join(' ').toLowerCase();
    sector.tracks.forEach(tr => {
      const directHit = (tr.nodeRefs || []).includes(node.fullKey);
      tr.resources.forEach(r => {
        const words = r.title.toLowerCase().split(/[\s·/（）()]+/).filter(w => w.length >= 3);
        const kwHits = words.filter(w => hay.includes(w)).length;
        pushRes(r, (directHit ? 5 : 1) + kwHits * 2);
      });
      tr.codeReading.forEach(c => {
        const words = c.name.toLowerCase().split(/[\s·/（）()]+/).filter(w => w.length >= 3);
        const kwHits = words.filter(w => hay.includes(w)).length;
        if (directHit || kwHits > 0) pushRes({ title: c.name, url: c.url }, (directHit ? 4 : 1) + kwHits * 2);
      });
    });
    const resources = [...resMap.values()].sort((a, b) => b.score - a.score).slice(0, 4);
    return { sector, resources };
  }

  function getNodeCareersData(node) {
    if (!GUIDE) return null;
    const cr = GUIDE.careers;
    const hay = [node.id, node.title, node.sub, ...node.repos, node.layerName].join(' ').toLowerCase();

    const scoredRoles = cr.roleFamilies.map(rf => {
      let score = 0;
      if ((rf.nodeRefs || []).includes(node.fullKey)) score += 10;
      if (rf.domainId === node.domainId) score += 4;
      if (node.domainId === 'infra' && (hay.includes('vllm') || hay.includes('sglang') || hay.includes('kernel') || hay.includes('算子') || hay.includes('推理') || hay.includes('mindie') || hay.includes('triton') || hay.includes('kv'))) {
        if (rf.id === 'inference-kernel') score += 6;
      }
      if (node.domainId === 'infra' && (hay.includes('k8s') || hay.includes('sre') || hay.includes('调度') || hay.includes('存储') || hay.includes('集群') || hay.includes('网关'))) {
        if (rf.id === 'infra-sre') score += 6;
      }
      if (node.domainId === 'data' && rf.id === 'eval-data') score += 7;
      return { rf, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

    const roles = scoredRoles.slice(0, 2).map(x => x.rf);
    const roleIdSet = new Set(roles.map(r => r.id));

    const scoredCos = cr.companies.map(c => {
      let score = 0;
      if ((c.nodeRefs || []).includes(node.fullKey)) score += 12;
      if ((c.roleIds || []).some(rid => roleIdSet.has(rid))) score += 4;
      if (node.eco === 'hw') {
        if (c.id === 'huawei') score += 14;
        if (['deepseek', 'infinigence', 'alibaba', 'baai'].includes(c.id)) score += 5;
      }
      if (hay.includes('vllm') && ['vllm', 'alibaba', 'tencent', 'kimi', 'nvidia', 'anthropic'].includes(c.id)) score += 5;
      if (hay.includes('sglang') && ['lmsys', 'nvidia', 'baseten', 'alibaba', 'zhipu'].includes(c.id)) score += 4;
      if (hay.includes('verl') && ['bytedance', 'anyscale', 'deepseek'].includes(c.id)) score += 6;
      if (hay.includes('slime') && ['zhipu', 'vllm'].includes(c.id)) score += 6;
      if (hay.includes('mooncake') && ['kimi', 'deepseek'].includes(c.id)) score += 6;
      if ((hay.includes('browser') || hay.includes('gui')) && ['browseruse', 'zhipu', 'anthropic', 'stepfun'].includes(c.id)) score += 6;
      if ((hay.includes('sandbox') || hay.includes('沙箱') || hay.includes('e2b')) && ['e2b', 'modal', 'cursor', 'cognition', 'vercel'].includes(c.id)) score += 6;
      if (hay.includes('deepseek') && c.id === 'deepseek') score += 10;
      if (c.tier === 'tier1') score += 1;
      return { c, score };
    }).filter(x => x.score >= 4).sort((a, b) => b.score - a.score);

    return { roles, companies: scoredCos.slice(0, 5).map(x => x.c) };
  }

  function syncHash() {
    let target = `#${state.domainId}`;
    if (state.mode === 'roadmap') target = state.rmSector !== 'all' ? `#roadmap/${state.rmSector}` : '#roadmap';
    else if (state.mode === 'careers') target = state.careerRole !== 'all' ? `#careers/${state.careerRole}` : '#careers';
    else if (state.selectedId) target = `#${state.domainId}/${state.selectedId}`;
    if (location.hash !== target) history.replaceState(null, '', target);
  }

  function parseHash() {
    const raw = (location.hash || '').replace(/^#/, '').trim();
    if (!raw || raw === 'workspace') return;
    if (raw === 'roadmap' || raw.startsWith('roadmap/')) {
      const sub = raw.split('/')[1];
      state.mode = 'roadmap';
      state.rmSector = sub && DOMAIN_BY_ID[sub] ? sub : 'all';
      state.selectedId = null;
      state.drawerOpen = false;
      return;
    }
    if (raw === 'careers' || raw.startsWith('careers/')) {
      const sub = raw.split('/')[1];
      state.mode = 'careers';
      const validRole = GUIDE && GUIDE.careers.roleFamilies.some(r => r.id === sub);
      state.careerRole = validRole ? sub : 'all';
      if (validRole) {
        state.careerTier = 'all';
        state.careerRegion = 'all';
      }
      state.selectedId = null;
      state.drawerOpen = false;
      return;
    }
    const [dId, nId] = raw.split('/');
    if (DOMAIN_BY_ID[dId]) {
      state.mode = 'atlas';
      state.domainId = dId;
      state.lensId = 'all';
      if (nId && NODE_BY_KEY[`${dId}/${nId}`]) {
        state.selectedId = nId;
        state.drawerOpen = true;
      } else {
        state.selectedId = null;
        state.drawerOpen = false;
      }
    }
  }

  function syncMobileTabbar() {
    if (!mobileTabbarEl) return;
    mobileTabbarEl.querySelectorAll('.mtab-btn').forEach(btn => {
      const tab = btn.dataset.mtab;
      const active = (tab === 'atlas' && state.mode === 'atlas')
        || (tab === 'roadmap' && state.mode === 'roadmap')
        || (tab === 'careers' && state.mode === 'careers');
      btn.classList.toggle('active', active);
    });
  }

  // Hero metrics
  function renderHeroMetrics() {
    const linkedCount = `${Math.floor(linkedRepos.size / 10) * 10}+`;
    if (heroSearchBtnEl) heroSearchBtnEl.textContent = `检索 ${linkedCount} 开源仓`;
    const companyCount = GUIDE ? GUIDE.careers.companies.length : 42;
    const items = [
      { v: String(DOMAINS.length), l: '架构板块' },
      { v: String(ALL_NODES.length), l: '工程模块' },
      { v: linkedCount, l: '开源仓库' },
      { v: String(companyCount), l: '官方招聘机构' }
    ];
    heroMetricsEl.innerHTML = items.map(it => `
      <div class="metric-item">
        <span class="metric-val">${it.v}</span>
        <span class="metric-lbl">${it.l}</span>
      </div>
    `).join('');
  }

  // Nav, 6-sector strip & 2-guide strip
  function renderSectorNavs() {
    navSectorsEl.innerHTML = '';
    sectorStripEl.innerHTML = '';
    DOMAINS.forEach(d => {
      const isAct = state.mode === 'atlas' && d.id === state.domainId;
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'nav-link' + (isAct ? ' active' : '');
      link.innerHTML = `${uiIcon(d.id)}<span>${SHORT_LABELS[d.id] || d.short}</span>`;
      link.onclick = () => switchDomain(d.id, true);
      navSectorsEl.appendChild(link);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sector-btn' + (isAct ? ' active' : '');
      card.innerHTML = `
        <span class="sec-meta"><span>${d.num}</span><span>${d.layersLabel}</span></span>
        <span class="sec-name">${uiIcon(d.id)}<span>${SHORT_LABELS[d.id] || d.short}</span></span>
      `;
      card.onclick = () => switchDomain(d.id, true);
      sectorStripEl.appendChild(card);
    });

    if (GUIDE) {
      const divider = document.createElement('span');
      divider.className = 'nav-divider';
      navSectorsEl.appendChild(divider);

      const companyCount = GUIDE.careers.companies.length;
      const guideNavs = [
        { mode: 'roadmap', label: '入行指南', num: '07', tag: '6 板块 · 3 阶段' },
        { mode: 'careers', label: '一线岗位', num: '08', tag: `${companyCount} 机构直链` }
      ];

      if (guideStripEl) guideStripEl.innerHTML = '';
      guideNavs.forEach(g => {
        const isAct = state.mode === g.mode;
        const navBtn = document.createElement('button');
        navBtn.type = 'button';
        navBtn.className = 'nav-link is-guide' + (isAct ? ' active' : '');
        navBtn.innerHTML = `${uiIcon(g.mode)}<span>${g.label}</span>`;
        navBtn.onclick = () => switchMode(g.mode, true);
        navSectorsEl.appendChild(navBtn);

        if (guideStripEl) {
          const stripBtn = document.createElement('button');
          stripBtn.type = 'button';
          stripBtn.className = 'guide-strip-btn' + (isAct ? ' active' : '');
          stripBtn.innerHTML = `
            <span class="gs-left">
              <span class="gs-num">${g.num}</span>
              ${uiIcon(g.mode)}
              <span class="gs-title">${g.label}</span>
              <span class="gs-tag">${g.tag}</span>
            </span>
            <span class="gs-arrow">${isAct ? '●' : '→'}</span>
          `;
          stripBtn.onclick = () => switchMode(g.mode, true);
          guideStripEl.appendChild(stripBtn);
        }
      });
    }
    syncMobileTabbar();
  }

  // Toolbar
  function renderToolbar() {
    if (state.mode === 'roadmap' && GUIDE) {
      wsTitleEl.textContent = GUIDE.roadmap.title;
      viewSwitchEl.style.display = 'none';
      ecoSwitchEl.style.display = 'none';
      traceBarEl.innerHTML = '';

      GUIDE.roadmap.stages.forEach(st => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trace-btn' + (state.rmStage === st.id ? ' active' : '');
        btn.textContent = st.label;
        btn.onclick = () => { state.rmStage = st.id; renderWorkspace(false); };
        traceBarEl.appendChild(btn);
      });

      const sep = document.createElement('span');
      sep.className = 'nav-divider';
      sep.style.margin = '0 4px';
      traceBarEl.appendChild(sep);

      [{ id: 'all', label: '全部板块' }, ...DOMAINS.map(d => ({ id: d.id, label: SHORT_LABELS[d.id] }))].forEach(sec => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trace-btn' + (state.rmSector === sec.id ? ' active' : '');
        btn.textContent = sec.label;
        btn.onclick = () => { state.rmSector = sec.id; syncHash(); renderWorkspace(false); };
        traceBarEl.appendChild(btn);
      });
      return;
    }

    if (state.mode === 'careers' && GUIDE) {
      wsTitleEl.textContent = GUIDE.careers.title;
      viewSwitchEl.style.display = 'none';
      ecoSwitchEl.style.display = 'none';
      traceBarEl.innerHTML = '';

      // Tier filters
      GUIDE.careers.tiers.forEach(tier => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trace-btn' + (state.careerTier === tier.id ? ' active' : '');
        btn.textContent = tier.label;
        btn.onclick = () => { state.careerTier = tier.id; renderWorkspace(false); };
        traceBarEl.appendChild(btn);
      });

      const sep1 = document.createElement('span');
      sep1.className = 'nav-divider';
      sep1.style.margin = '0 4px';
      traceBarEl.appendChild(sep1);

      [
        { id: 'all', label: '全部地区' },
        { id: 'overseas', label: '海外' },
        { id: 'domestic', label: '国内' }
      ].forEach(reg => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trace-btn' + (state.careerRegion === reg.id ? ' active' : '');
        btn.textContent = reg.label;
        btn.onclick = () => { state.careerRegion = reg.id; renderWorkspace(false); };
        traceBarEl.appendChild(btn);
      });

      const sep2 = document.createElement('span');
      sep2.className = 'nav-divider';
      sep2.style.margin = '0 4px';
      traceBarEl.appendChild(sep2);

      [{ id: 'all', label: '全部岗位族' }, ...GUIDE.careers.roleFamilies.map(r => ({ id: r.id, label: r.id === 'rs-vs-re' ? 'RS vs RE' : r.name }))].forEach(rf => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trace-btn' + (state.careerRole === rf.id ? ' active' : '');
        btn.textContent = rf.label;
        btn.onclick = () => { state.careerRole = rf.id; syncHash(); renderWorkspace(false); };
        traceBarEl.appendChild(btn);
      });
      return;
    }

    const d = getDomain();
    wsTitleEl.textContent = d.title;
    viewSwitchEl.style.display = 'inline-flex';

    viewSwitchEl.querySelectorAll('.seg-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.view === state.view);
    });

    if (d.hasEcoFilter) {
      ecoSwitchEl.style.display = 'inline-flex';
      ecoSwitchEl.querySelectorAll('.seg-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.eco === state.eco);
      });
    } else {
      ecoSwitchEl.style.display = 'none';
      state.eco = 'both';
    }

    traceBarEl.innerHTML = '';
    d.lenses.forEach(l => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'trace-btn' + (l.id === state.lensId ? ' active' : '');
      btn.textContent = l.label;
      btn.onclick = () => {
        state.lensId = l.id;
        renderWorkspace(false);
      };
      traceBarEl.appendChild(btn);
    });
  }

  // Unique edges within current domain
  function getDomainEdges(domain) {
    const seen = new Set();
    const edges = [];
    const layerIdx = {};
    domain.layers.forEach((l, idx) => l.nodes.forEach(n => { layerIdx[n.id] = idx; }));

    domain.layers.forEach(l => {
      l.nodes.forEach(n => {
        (n.links || []).forEach(ref => {
          const target = resolveLink(domain.id, ref);
          if (!target || target.domainId !== domain.id || target.id === n.id) return;
          const a = layerIdx[n.id] <= layerIdx[target.id] ? n.id : target.id;
          const b = a === n.id ? target.id : n.id;
          const key = `${a}->${b}`;
          if (seen.has(key)) return;
          seen.add(key);
          edges.push({ from: a, to: b, key });
        });
      });
    });
    return edges;
  }

  // Compute canonical 2D coordinates for all visible nodes in current domain
  function compute2DLayout(domain) {
    const rects = {};
    const rails = [];
    const custom = state.customPos[domain.id] || {};
    let maxRowCount = 1;

    domain.layers.forEach(l => {
      const vis = l.nodes.filter(n => !(state.eco === 'nv' && n.eco === 'hw') && !(state.eco === 'hw' && n.eco === 'nv'));
      if (vis.length > maxRowCount) maxRowCount = vis.length;
    });

    const contentAreaW = Math.max(maxRowCount * NODE_W + (maxRowCount - 1) * GAP_X, 960);
    const worldW = PAD_X + RAIL_W + contentAreaW + PAD_X;

    let curY = PAD_Y;
    domain.layers.forEach(l => {
      const vis = l.nodes.filter(n => !(state.eco === 'nv' && n.eco === 'hw') && !(state.eco === 'hw' && n.eco === 'nv'));
      rails.push({ id: l.id, name: l.name, desc: l.desc, y: curY, h: NODE_H + GAP_Y * 0.45, totalW: worldW - PAD_X * 2 });

      const rowW = vis.length * NODE_W + Math.max(0, vis.length - 1) * GAP_X;
      const startX = PAD_X + RAIL_W + Math.max(0, (contentAreaW - rowW) * 0.5);

      vis.forEach((n, idx) => {
        const defX = Math.round(startX + idx * (NODE_W + GAP_X));
        const defY = Math.round(curY);
        const pos = custom[n.id] || { x: defX, y: defY };
        rects[n.id] = { x: pos.x, y: pos.y, w: NODE_W, h: NODE_H, node: n, layer: l };
      });
      curY += NODE_H + GAP_Y;
    });

    const worldH = curY - GAP_Y + PAD_Y * 1.4;
    state.worldW = worldW;
    state.worldH = worldH;
    state.nodeRects = rects;
    return { rects, rails, worldW, worldH };
  }

  // Apply 2D pan/zoom transform
  function applyTransform() {
    canvasWorldEl.style.transform = `translate3d(${state.tx.toFixed(1)}px, ${state.ty.toFixed(1)}px, 0) scale(${state.zoom.toFixed(4)})`;
    // Sync subtle dot background with pan & zoom
    const gridStep = Math.max(12, 24 * state.zoom);
    canvasViewportEl.style.backgroundSize = `${gridStep.toFixed(1)}px ${gridStep.toFixed(1)}px`;
    canvasViewportEl.style.backgroundPosition = `${(state.tx % gridStep).toFixed(1)}px ${(state.ty % gridStep).toFixed(1)}px`;
    zoomValEl.textContent = `${Math.round(state.zoom * 100)}%`;
    renderMinimap();
  }

  function fitToView(preferTop) {
    const vp = canvasViewportEl.getBoundingClientRect();
    if (!vp.width || !vp.height) return;
    const scaleX = (vp.width - 48) / state.worldW;
    const scaleY = (vp.height - 84) / state.worldH;
    const fitZ = Math.min(scaleX, scaleY, 1.02);
    // Keep legible zoom floor on tall 8-layer stacks (pan smoothly down)
    state.zoom = Math.max(0.54, Math.min(1.05, preferTop ? Math.max(fitZ, Math.min(scaleX, 0.88)) : fitZ));
    state.tx = Math.round((vp.width - state.worldW * state.zoom) * 0.5);
    state.ty = preferTop ? 18 : Math.round(Math.max(18, (vp.height - state.worldH * state.zoom) * 0.45));
    applyTransform();
  }

  function zoomBy(factor, clientX, clientY) {
    const vp = canvasViewportEl.getBoundingClientRect();
    const cx = clientX !== undefined ? clientX - vp.left : vp.width * 0.5;
    const cy = clientY !== undefined ? clientY - vp.top : vp.height * 0.5;
    const nextZ = Math.max(0.38, Math.min(1.85, state.zoom * factor));
    const ratio = nextZ / state.zoom;
    state.tx = cx - (cx - state.tx) * ratio;
    state.ty = cy - (cy - state.ty) * ratio;
    state.zoom = nextZ;
    applyTransform();
  }

  // Render Infinite 2D Canvas
  function renderCanvas(autoFit) {
    const d = getDomain();
    const { rects, rails, worldW, worldH } = compute2DLayout(d);

    canvasWorldEl.style.width = `${worldW}px`;
    canvasWorldEl.style.height = `${worldH}px`;
    worldWiresEl.setAttribute('width', String(worldW));
    worldWiresEl.setAttribute('height', String(worldH));
    worldWiresEl.setAttribute('viewBox', `0 0 ${worldW} ${worldH}`);

    // Render left layer rails (minimal: layer ID + layer name only)
    worldRailsEl.innerHTML = rails.map(r => `
      <div class="world-rail" style="left:${PAD_X}px;top:${r.y}px;width:${r.totalW}px;height:${NODE_H + 18}px;">
        <div style="width:${RAIL_W - 18}px;">
          <div class="world-rail-id">${r.id}</div>
          <div class="world-rail-name">${r.name}</div>
        </div>
      </div>
    `).join('');

    // Render draggable nodes
    worldNodesEl.innerHTML = '';
    Object.keys(rects).forEach(id => {
      const box = rects[id];
      const n = box.node;
      const el = document.createElement('article');
      el.className = 'flow-node';
      el.dataset.id = n.id;
      el.dataset.eco = n.eco || 'cn';
      el.dataset.cross = n.cross ? 'true' : 'false';
      el.style.left = `${box.x}px`;
      el.style.top = `${box.y}px`;
      el.style.width = `${box.w}px`;
      el.style.minHeight = `${box.h}px`;

      el.innerHTML = `
        <div class="node-head">
          <div class="node-title">${n.title}</div>
          <span class="node-dot" title="${n.tag}"></span>
        </div>
        <p class="node-summary">${n.sub}</p>
        <div class="node-repos">${renderRepoHtml(n.repos, 'node')}</div>
      `;

      // Hover intent
      el.onmouseenter = () => {
        if (state.hoveredId !== n.id) {
          state.hoveredId = n.id;
          updateNodeAndWireStates();
        }
      };
      el.onmouseleave = () => {
        if (state.hoveredId === n.id) {
          state.hoveredId = null;
          updateNodeAndWireStates();
        }
      };

      // Node drag vs click (with 5px touch/drag tolerance)
      el.addEventListener('pointerdown', e => {
        if (e.target.closest('a[data-repo-link]')) return; // Let repo links open directly!
        e.stopPropagation();
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = box.x;
        const origY = box.y;
        let moved = false;

        el.setPointerCapture(e.pointerId);

        const onMove = ev => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          if (!moved && Math.hypot(dx, dy) > 5) {
            moved = true;
            el.classList.add('is-dragging');
          }
          if (moved) {
            box.x = Math.round(origX + dx / state.zoom);
            box.y = Math.round(origY + dy / state.zoom);
            el.style.left = `${box.x}px`;
            el.style.top = `${box.y}px`;
            if (!state.customPos[d.id]) state.customPos[d.id] = {};
            state.customPos[d.id][n.id] = { x: box.x, y: box.y };
            drawWorldWires();
            renderMinimap();
          }
        };

        const onUp = ev => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
          el.removeEventListener('pointercancel', onUp);
          el.classList.remove('is-dragging');
          if (!moved) {
            selectNode(n.id, true);
          }
        };

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerup', onUp);
        el.addEventListener('pointercancel', onUp);
      });

      worldNodesEl.appendChild(el);
    });

    updateNodeAndWireStates();
    if (autoFit) {
      requestAnimationFrame(() => fitToView(true));
    } else {
      applyTransform();
    }
  }

  function updateNodeAndWireStates() {
    const d = getDomain();
    const activeLens = d.lenses.find(l => l.id === state.lensId) || d.lenses[0];
    const lensSet = activeLens.ids ? new Set(activeLens.ids) : null;
    const focusId = state.hoveredId || state.selectedId;
    const edges = getDomainEdges(d);

    const linkedSet = new Set();
    if (focusId) {
      edges.forEach(e => {
        if (e.from === focusId) linkedSet.add(e.to);
        if (e.to === focusId) linkedSet.add(e.from);
      });
    }

    worldNodesEl.querySelectorAll('.flow-node').forEach(el => {
      const id = el.dataset.id;
      el.classList.toggle('is-selected', id === state.selectedId);
      el.classList.toggle('is-linked', id !== state.selectedId && linkedSet.has(id));
      el.classList.toggle('is-trace', Boolean(lensSet && lensSet.has(id)));
      const dimmed = lensSet
        ? !lensSet.has(id)
        : Boolean(focusId && id !== focusId && !linkedSet.has(id));
      el.classList.toggle('is-dim', dimmed);
    });

    drawWorldWires();
    renderMinimap();
  }

  function computeBezierEdge(a, b) {
    const sameRow = Math.abs(a.y - b.y) < 42;
    if (sameRow) {
      const left = a.x < b.x ? a : b;
      const right = a.x < b.x ? b : a;
      const x1 = left.x + left.w;
      const y1 = left.y + left.h * 0.5;
      const x2 = right.x;
      const y2 = right.y + right.h * 0.5;
      const mx = (x1 + x2) * 0.5;
      return { d: `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`, x1, y1, x2, y2 };
    }
    const top = a.y < b.y ? a : b;
    const bot = a.y < b.y ? b : a;
    const x1 = top.x + top.w * 0.5;
    const y1 = top.y + top.h;
    const x2 = bot.x + bot.w * 0.5;
    const y2 = bot.y;
    const dy = Math.max(28, (y2 - y1) * 0.48);
    return { d: `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`, x1, y1, x2, y2 };
  }

  function drawWorldWires() {
    const d = getDomain();
    const edges = getDomainEdges(d);
    const rects = state.nodeRects;
    const activeLens = d.lenses.find(l => l.id === state.lensId) || d.lenses[0];
    const lensSet = activeLens.ids ? new Set(activeLens.ids) : null;
    const focusId = state.hoveredId || state.selectedId;

    const idle = [], active = [], pulses = [], ports = [];
    edges.forEach(e => {
      const a = rects[e.from], b = rects[e.to];
      if (!a || !b) return;
      const geom = computeBezierEdge(a, b);
      const touchesFocus = focusId && (e.from === focusId || e.to === focusId);
      const inLens = lensSet && lensSet.has(e.from) && lensSet.has(e.to);

      if (touchesFocus || inLens) {
        active.push(`<path class="wire-path ${touchesFocus ? 'is-active' : 'is-hover'}" d="${geom.d}" />`);
        if (touchesFocus) {
          pulses.push(`<path class="wire-pulse" d="${geom.d}" />`);
          ports.push(`<circle class="wire-port" cx="${geom.x1}" cy="${geom.y1}" r="3.5" />`);
          ports.push(`<circle class="wire-port" cx="${geom.x2}" cy="${geom.y2}" r="3.5" />`);
        }
      } else {
        idle.push(`<path class="wire-path ${(focusId || lensSet) ? 'is-dim' : ''}" d="${geom.d}" />`);
      }
    });

    worldWiresEl.innerHTML = idle.join('') + active.join('') + pulses.join('') + ports.join('');
  }

  // Live Minimap rendering & click-to-pan
  function renderMinimap() {
    const mw = 180, mh = 124;
    const scale = Math.min((mw - 12) / state.worldW, (mh - 12) / state.worldH);
    const ox = (mw - state.worldW * scale) * 0.5;
    const oy = (mh - state.worldH * scale) * 0.5;
    const cs = getComputedStyle(document.documentElement);
    const colNode = cs.getPropertyValue('--hairline-strong').trim() || '#94a3b8';
    const colAccent = cs.getPropertyValue('--accent').trim() || '#0284c7';

    const boxes = Object.keys(state.nodeRects).map(id => {
      const b = state.nodeRects[id];
      const fill = id === state.selectedId ? colAccent : colNode;
      return `<rect x="${(ox + b.x * scale).toFixed(1)}" y="${(oy + b.y * scale).toFixed(1)}" width="${Math.max(4, b.w * scale).toFixed(1)}" height="${Math.max(3, b.h * scale).toFixed(1)}" rx="1.5" fill="${fill}" opacity="${id === state.selectedId ? 0.95 : 0.65}" />`;
    }).join('');

    const vp = canvasViewportEl.getBoundingClientRect();
    let vpRect = '';
    if (vp.width && vp.height) {
      const vx = (-state.tx / state.zoom) * scale + ox;
      const vy = (-state.ty / state.zoom) * scale + oy;
      const vw = (vp.width / state.zoom) * scale;
      const vh = (vp.height / state.zoom) * scale;
      vpRect = `<rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="${colAccent}" fill-opacity="0.1" stroke="${colAccent}" stroke-width="1.2" rx="2" />`;
    }
    minimapSvgEl.innerHTML = boxes + vpRect;
    minimapSvgEl._meta = { scale, ox, oy };
  }

  minimapSvgEl.addEventListener('pointerdown', e => {
    const panToMinimapPoint = ev => {
      const m = minimapSvgEl._meta;
      if (!m) return;
      const r = minimapSvgEl.getBoundingClientRect();
      const vp = canvasViewportEl.getBoundingClientRect();
      const wx = ((ev.clientX - r.left) * (180 / r.width) - m.ox) / m.scale;
      const wy = ((ev.clientY - r.top) * (124 / r.height) - m.oy) / m.scale;
      state.tx = vp.width * 0.5 - wx * state.zoom;
      state.ty = vp.height * 0.5 - wy * state.zoom;
      applyTransform();
    };
    panToMinimapPoint(e);
    const onMove = ev => panToMinimapPoint(ev);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });

  // Canvas Background Pan & Wheel Zoom
  canvasViewportEl.addEventListener('pointerdown', e => {
    if (e.target.closest('.flow-node')) return;
    canvasViewportEl.classList.add('is-panning');
    const sx = e.clientX, sy = e.clientY;
    const otx = state.tx, oty = state.ty;
    canvasViewportEl.setPointerCapture(e.pointerId);

    const onMove = ev => {
      state.tx = otx + (ev.clientX - sx);
      state.ty = oty + (ev.clientY - sy);
      applyTransform();
    };
    const onUp = () => {
      canvasViewportEl.classList.remove('is-panning');
      canvasViewportEl.removeEventListener('pointermove', onMove);
      canvasViewportEl.removeEventListener('pointerup', onUp);
      canvasViewportEl.removeEventListener('pointercancel', onUp);
    };
    canvasViewportEl.addEventListener('pointermove', onMove);
    canvasViewportEl.addEventListener('pointerup', onUp);
    canvasViewportEl.addEventListener('pointercancel', onUp);
  });

  canvasViewportEl.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey || canvasFrameEl.classList.contains('is-fullscreen')) {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.09 : 0.92;
      zoomBy(factor, e.clientX, e.clientY);
    }
  }, { passive: false });

  // ================= EXPORT STANDALONE SVG & 2x HIGH-DPI PNG =================
  function escXml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildStandaloneSvgString() {
    const d = getDomain();
    const isDark = document.documentElement.dataset.theme === 'dark';
    const bg = isDark ? '#07090d' : '#f8f9fb';
    const cardBg = isDark ? '#0b0d12' : '#ffffff';
    const border = isDark ? '#272c38' : '#d8dee8';
    const ink = isDark ? '#f5f7fa' : '#0f1117';
    const sec = isDark ? '#9aa4b5' : '#4b5563';
    const muted = isDark ? '#687386' : '#7c8594';
    const accent = isDark ? '#38bdf8' : '#0284c7';
    const wireCol = isDark ? '#334155' : '#cbd5e1';

    const w = Math.ceil(state.worldW);
    const h = Math.ceil(state.worldH + 54);
    const edges = getDomainEdges(d);
    const rects = state.nodeRects;

    const svgParts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`,
      `<rect width="${w}" height="${h}" fill="${bg}"/>`,
      `<text x="36" y="34" font-family="Inter, -apple-system, PingFang SC, sans-serif" font-size="18" font-weight="700" fill="${ink}">AI.ATLAS · ${escXml(d.num)} ${escXml(d.title)}</text>`,
      `<text x="${w - 36}" y="34" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="${muted}">pixelieee.github.io/ai-industry-atlas</text>`,
      `<g transform="translate(0, 44)">`
    ];

    // Wires
    edges.forEach(e => {
      const a = rects[e.from], b = rects[e.to];
      if (!a || !b) return;
      const g = computeBezierEdge(a, b);
      svgParts.push(`<path d="${g.d}" fill="none" stroke="${wireCol}" stroke-width="1.5"/>`);
    });

    // Rails
    let curY = PAD_Y;
    d.layers.forEach(l => {
      svgParts.push(`<text x="${PAD_X + 6}" y="${curY + 24}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="${accent}">${escXml(l.id)}</text>`);
      svgParts.push(`<text x="${PAD_X + 6}" y="${curY + 46}" font-family="Inter, PingFang SC, sans-serif" font-size="13" font-weight="600" fill="${ink}">${escXml(l.name)}</text>`);
      curY += NODE_H + GAP_Y;
    });

    // Nodes
    Object.keys(rects).forEach(id => {
      const b = rects[id];
      const n = b.node;
      const dotCol = n.cross ? '#f59e0b' : (n.eco === 'nv' ? '#10b981' : (n.eco === 'hw' ? '#f43f5e' : accent));
      const reposLine = n.repos.slice(0, 4).join(' · ');
      const subShort = n.sub.length > 42 ? n.sub.slice(0, 42) + '…' : n.sub;
      svgParts.push(
        `<g transform="translate(${b.x}, ${b.y})">`,
        `<rect width="${b.w}" height="${b.h}" rx="10" fill="${cardBg}" stroke="${border}" stroke-width="1.2"/>`,
        `<circle cx="${b.w - 18}" cy="22" r="4" fill="${dotCol}"/>`,
        `<text x="16" y="28" font-family="Inter, PingFang SC, sans-serif" font-size="13.5" font-weight="600" fill="${ink}">${escXml(n.title.slice(0, 22))}</text>`,
        `<text x="16" y="54" font-family="Inter, PingFang SC, sans-serif" font-size="11.5" fill="${sec}">${escXml(subShort.slice(0, 24))}</text>`,
        `<text x="16" y="74" font-family="Inter, PingFang SC, sans-serif" font-size="11.5" fill="${sec}">${escXml(subShort.slice(24))}</text>`,
        `<text x="16" y="${b.h - 18}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="${accent}">${escXml(reposLine.slice(0, 42))}</text>`,
        `</g>`
      );
    });

    svgParts.push(`</g></svg>`);
    return { svg: svgParts.join('\n'), w, h };
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  document.getElementById('exportSvgBtn').onclick = () => {
    const { svg } = buildStandaloneSvgString();
    downloadBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `ai-atlas-${state.domainId}.svg`);
    showToast(`已导出矢量图 ai-atlas-${state.domainId}.svg`);
  };

  document.getElementById('exportPngBtn').onclick = () => {
    const { svg, w, h } = buildStandaloneSvgString();
    const img = new Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const scale = 2;
      const canvas = document.createElement('canvas');
      canvas.width = w * scale;
      canvas.height = h * scale;
      const ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      canvas.toBlob(pngBlob => {
        if (pngBlob) {
          downloadBlob(pngBlob, `ai-atlas-${state.domainId}.png`);
          showToast(`已导出 2x 高清图 ai-atlas-${state.domainId}.png`);
        }
      }, 'image/png');
    };
    img.src = url;
  };

  // HUD buttons
  document.getElementById('zoomInBtn').onclick = () => zoomBy(1.16);
  document.getElementById('zoomOutBtn').onclick = () => zoomBy(0.86);
  document.getElementById('fitViewBtn').onclick = () => fitToView(false);
  document.getElementById('resetLayoutBtn').onclick = () => {
    delete state.customPos[state.domainId];
    renderCanvas(true);
    showToast('已重置节点布局');
  };
  document.getElementById('fullscreenBtn').onclick = toggleFullscreen;

  function toggleFullscreen() {
    const on = canvasFrameEl.classList.toggle('is-fullscreen');
    document.getElementById('fullscreenBtn').textContent = on ? '退出' : '全屏';
    requestAnimationFrame(() => fitToView(false));
  }

  // Responsive L7->L0 Layer Card Stream (Mobile default & Desktop spec view)
  function renderMatrix() {
    const d = getDomain();
    const activeLens = d.lenses.find(l => l.id === state.lensId) || d.lenses[0];
    const lensSet = activeLens.ids ? new Set(activeLens.ids) : null;

    const groupsHtml = d.layers.map(l => {
      const vis = l.nodes.filter(n => {
        if (state.eco === 'nv' && n.eco === 'hw') return false;
        if (state.eco === 'hw' && n.eco === 'nv') return false;
        if (lensSet && !lensSet.has(n.id)) return false;
        return true;
      });
      if (!vis.length) return '';
      const cardsHtml = vis.map(n => `
        <article class="layer-card${state.selectedId === n.id ? ' is-selected' : ''}" data-id="${n.id}" data-eco="${n.eco || 'cn'}" data-cross="${n.cross ? 'true' : 'false'}">
          <div class="lc-head">
            <div class="lc-title">${n.title}</div>
            <span class="node-dot" title="${n.tag || ''}"></span>
          </div>
          <p class="lc-sub">${n.sub}</p>
          <div class="lc-repos">${renderRepoHtml(n.repos, 'node')}</div>
        </article>
      `).join('');
      return `
        <section class="layer-group">
          <div class="layer-group-head">
            <span class="layer-code">${l.id}</span>
            <span class="layer-name">${l.name}</span>
          </div>
          <div class="layer-cards">${cardsHtml}</div>
        </section>
      `;
    }).join('');

    matrixShellEl.innerHTML = `<div class="layer-stream">${groupsHtml}</div>`;

    matrixShellEl.querySelectorAll('.layer-card').forEach(card => {
      card.onclick = e => {
        if (e.target.closest('a[data-repo-link]')) return;
        selectNode(card.dataset.id, true);
      };
    });
  }

  function renderNodeChipsHtml(nodeRefs) {
    if (!nodeRefs || !nodeRefs.length) return '';
    return nodeRefs.map(ref => {
      const n = NODE_BY_KEY[ref];
      if (!n) return '';
      return `<button type="button" class="tri-node-chip" data-jump-node="${n.fullKey}">${uiIcon('node')}<span>${n.layerId} · ${n.title}</span></button>`;
    }).join('');
  }

  function bindTriJumpHandlers(rootEl) {
    rootEl.querySelectorAll('[data-jump-domain]').forEach(btn => {
      btn.onclick = () => switchDomain(btn.dataset.jumpDomain, true);
    });
    rootEl.querySelectorAll('[data-jump-node]').forEach(btn => {
      btn.onclick = () => {
        const [dId, nId] = btn.dataset.jumpNode.split('/');
        jumpToNode(dId, nId, true);
      };
    });
    rootEl.querySelectorAll('[data-jump-roadmap]').forEach(btn => {
      btn.onclick = () => {
        state.rmSector = btn.dataset.jumpRoadmap || 'all';
        state.rmStage = 'all';
        switchMode('roadmap', true);
      };
    });
    rootEl.querySelectorAll('[data-jump-role]').forEach(btn => {
      btn.onclick = () => {
        state.careerRole = btn.dataset.jumpRole || 'all';
        state.careerTier = 'all';
        state.careerRegion = 'all';
        switchMode('careers', true);
      };
    });
  }

  // ================= RENDER ROADMAP VIEW =================
  function renderRoadmap() {
    if (!GUIDE || !roadmapShellEl) return;
    const rm = GUIDE.roadmap;
    const filteredSectors = rm.sectors.filter(s => state.rmSector === 'all' || s.domainId === state.rmSector);

    const signalsHtml = rm.principles.map(p => `
      <div class="signal-cell">
        <div>
          <div class="signal-author">${p.author}</div>
          <div class="signal-role">${p.role}</div>
        </div>
        <p class="signal-quote">${p.quote}</p>
        <a class="signal-link" href="${p.sourceUrl}" target="_blank" rel="noopener">${p.sourceLabel} ↗</a>
      </div>
    `).join('');

    const sectorsHtml = filteredSectors.map(sec => {
      const tracks = sec.tracks.filter(t => state.rmStage === 'all' || t.stage === state.rmStage);
      const primaryRole = (sec.roleIds && sec.roleIds[0]) || 'all';
      const tracksHtml = tracks.map(t => {
        const nodeChips = renderNodeChipsHtml(t.nodeRefs);
        return `
        <div class="rm-track" data-stage="${t.stage}">
          <div class="rm-stage-bar">
            <span class="rm-stage-tag">${t.stageLabel}</span>
            <span class="rm-horizon">${t.horizon}</span>
          </div>
          <p class="rm-goal">${t.goal}</p>
          ${nodeChips ? `
          <div>
            <div class="rm-subhead">关联架构节点</div>
            <div class="tri-chip-row">${nodeChips}</div>
          </div>` : ''}
          <div>
            <div class="rm-subhead">一手课程 / 官方文档</div>
            <ul class="rm-list">
              ${t.resources.map(r => `<li><a class="rm-link" href="${r.url}" target="_blank" rel="noopener">${r.title} ↗</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <div class="rm-subhead">源码精读</div>
            <ul class="rm-list">
              ${t.codeReading.map(c => `<li><a class="rm-link" href="${c.url}" target="_blank" rel="noopener">${c.name} ↗</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <div class="rm-subhead">实战里程碑</div>
            <p class="rm-milestone">${t.milestone}</p>
          </div>
          <div>
            <div class="rm-subhead">避坑要点</div>
            <div class="rm-pitfall">${t.pitfall}</div>
          </div>
        </div>
      `;
      }).join('');

      return `
        <section class="rm-sector" data-rm-sector="${sec.domainId}">
          <div class="rm-sector-head">
            <div>
              <h3 class="rm-sector-title"><span class="rm-sector-num">${sec.num}</span>${uiIcon(sec.domainId)}<span>${sec.name}</span></h3>
              <p class="rm-sector-tagline">${sec.tagline}</p>
            </div>
            <div class="rm-head-actions">
              <button type="button" class="rm-jump-arch" data-jump-domain="${sec.domainId}">架构图 →</button>
              <button type="button" class="rm-jump-arch is-career" data-jump-role="${primaryRole}">热招岗位 →</button>
            </div>
          </div>
          <div class="rm-tracks${tracks.length === 1 ? ' single-col' : ''}">${tracksHtml}</div>
        </section>
      `;
    }).join('');

    const transHtml = rm.transitions.map(tr => `
      <div class="transition-cell">
        <div class="tr-route">${tr.from}<span class="tr-arrow">→</span>${tr.to}</div>
        <p class="tr-text"><span class="tr-label">优势：</span>${tr.advantage}</p>
        <p class="tr-text"><span class="tr-label">90 天切入：</span>${tr.plan}</p>
      </div>
    `).join('');

    roadmapShellEl.innerHTML = `
      <section class="guide-block">
        <div class="guide-block-head">
          <h3 class="guide-block-title">6 大板块 × 三阶段跃迁路线</h3>
        </div>
        ${sectorsHtml}
      </section>

      <section class="guide-block">
        <div class="guide-block-head">
          <h3 class="guide-block-title">跨界转型 90 天路线</h3>
        </div>
        <div class="transition-grid">${transHtml}</div>
      </section>

      <section class="guide-block">
        <div class="guide-block-head">
          <h3 class="guide-block-title">一线共识锚点</h3>
        </div>
        <div class="signals-grid">${signalsHtml}</div>
      </section>
    `;

    bindTriJumpHandlers(roadmapShellEl);
  }

  // ================= RENDER CAREERS VIEW (COMPANIES FIRST SCREEN!) =================
  function renderCareers() {
    if (!GUIDE || !careersShellEl) return;
    const cr = GUIDE.careers;
    const COMPANY_BY_ID = {};
    cr.companies.forEach(c => { COMPANY_BY_ID[c.id] = c; });

    const tierLabel = { tier1: '前沿一线', tier2: '独角兽/创业', tier3: '开源/研究' };

    const filteredRoles = cr.roleFamilies.filter(r => state.careerRole === 'all' || r.id === state.careerRole);
    const filteredCompanies = cr.companies.filter(c => {
      if (state.careerTier !== 'all' && c.tier !== state.careerTier) return false;
      if (state.careerRegion !== 'all' && c.region !== state.careerRegion) return false;
      if (state.careerRole !== 'all' && !(c.roleIds || []).includes(state.careerRole)) return false;
      return true;
    });

    const companiesHtml = filteredCompanies.length ? filteredCompanies.map(c => {
      const nodeChips = renderNodeChipsHtml((c.nodeRefs || []).slice(0, 3));
      const primaryDomain = (c.nodeRefs && c.nodeRefs[0]) ? c.nodeRefs[0].split('/')[0] : 'infra';
      const tracksHtml = (c.tracks || []).map(t => `
        <a class="company-track" href="${t.url}" target="_blank" rel="noopener">
          <span>${t.label}</span><span class="ext-arr">↗</span>
        </a>
      `).join('');
      return `
        <article class="company-cell" data-region="${c.region}" data-tier="${c.tier}" data-company-name="${c.name}">
          <div class="company-top">
            <div class="company-id-wrap">
              ${renderBrandMark(c.id)}
              <div class="company-id-text">
                <div class="company-name-row">
                  <h3 class="company-name">${c.name}</h3>
                  <span class="company-badge">${c.region === 'overseas' ? '海外' : '国内'}</span>
                  <span class="company-tier-pill" data-tier="${c.tier}">${tierLabel[c.tier] || ''}</span>
                </div>
                <span class="company-hq">${c.hq}</span>
              </div>
            </div>
            <a class="company-portal" href="${c.careersUrl}" target="_blank" rel="noopener">官方招聘 ↗</a>
          </div>
          <div class="company-tracks">${tracksHtml}</div>
          <p class="company-line"><strong>技术栈：</strong>${c.stack}</p>
          <p class="company-line"><strong>信号：</strong>${c.signal}</p>
          <div class="company-tri-foot">
            <div class="tri-chip-row">${nodeChips}</div>
            <button type="button" class="tri-rm-link" data-jump-roadmap="${primaryDomain}">入行路线 →</button>
          </div>
        </article>
      `;
    }).join('') : `<div class="empty-filter-box">当前筛选组合下暂无匹配机构，请切换梯队、地区或岗位族。</div>`;

    const rolesHtml = filteredRoles.map(r => {
      const hireChips = (r.companyIds || []).map(cid => {
        const co = COMPANY_BY_ID[cid];
        if (!co) return '';
        return `<a class="role-hire-chip" href="${co.careersUrl}" target="_blank" rel="noopener">${renderBrandMark(co.id, 'is-xs')}<span>${co.name.split('（')[0]}</span><span class="ext-arr">↗</span></a>`;
      }).join('');
      const nodeChips = renderNodeChipsHtml(r.nodeRefs);
      return `
        <article class="role-row" data-role-id="${r.id}">
          <div class="role-left">
            <h3 class="role-name">${r.name}</h3>
            <div class="role-stack-list">${r.stack.map(s => `<span class="role-stack-chip">${s}</span>`).join('')}</div>
            <div class="role-sub-block">
              <div class="role-sub-label">热招直投</div>
              <div class="role-hire-row">${hireChips}</div>
            </div>
            <div class="role-sub-block">
              <div class="role-sub-label">关联架构节点</div>
              <div class="tri-chip-row">${nodeChips}</div>
            </div>
            <div class="role-left-actions">
              <button type="button" class="rm-jump-arch" data-jump-domain="${r.domainId}">架构板块 →</button>
              <button type="button" class="rm-jump-arch" data-jump-roadmap="${r.domainId}">入行路线 →</button>
            </div>
          </div>
          <div class="role-right">
            <div class="role-field">
              <h4>核心职责</h4>
              <p>${r.scope}</p>
            </div>
            <div class="role-field is-bar">
              <h4>筛选标准</h4>
              <p>${r.interviewBar}</p>
            </div>
            <div class="role-field">
              <h4>海外 vs 国内</h4>
              <p>${r.diff}</p>
            </div>
            <div class="role-field">
              <h4>跨岗切入</h4>
              <p>${r.transition}</p>
            </div>
          </div>
        </article>
      `;
    }).join('');

    const rsReHtml = cr.rsReComparison.map(row => `
      <tr>
        <td><strong>${row.dim}</strong></td>
        <td>${row.rs}</td>
        <td>${row.re}</td>
      </tr>
    `).join('');

    const sourcesHtml = cr.sourcesLedger.map(s => `
      <a class="source-item" href="${s.url}" target="_blank" rel="noopener">
        <span>${s.label}</span>
        <span>↗</span>
      </a>
    `).join('');

    careersShellEl.innerHTML = `
      <section class="guide-block">
        <div class="guide-block-head">
          <h3 class="guide-block-title">官方招聘与直投岗位</h3>
        </div>
        <div class="company-grid">${companiesHtml}</div>
      </section>

      <section class="guide-block">
        <div class="guide-block-head">
          <h3 class="guide-block-title">7 大核心岗位族</h3>
        </div>
        <div class="role-list">${rolesHtml}</div>
      </section>

      <section class="guide-block">
        <div class="guide-block-head">
          <h3 class="guide-block-title">RS vs RE 核心对比</h3>
        </div>
        <div class="editorial-table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th style="width:160px;">维度</th>
                <th>Research Scientist (RS)</th>
                <th>Research Engineer (RE)</th>
              </tr>
            </thead>
            <tbody>${rsReHtml}</tbody>
          </table>
        </div>
      </section>

      <section class="guide-block">
        <div class="guide-block-head">
          <h3 class="guide-block-title">一手参考索引</h3>
        </div>
        <div class="sources-grid">${sourcesHtml}</div>
      </section>
    `;

    bindTriJumpHandlers(careersShellEl);
  }

  function renderWorkspace(autoFit) {
    renderToolbar();
    if (state.mode === 'roadmap') {
      canvasFrameEl.hidden = true;
      matrixShellEl.hidden = true;
      if (careersShellEl) careersShellEl.hidden = true;
      if (roadmapShellEl) {
        roadmapShellEl.hidden = false;
        renderRoadmap();
      }
      return;
    }
    if (state.mode === 'careers') {
      canvasFrameEl.hidden = true;
      matrixShellEl.hidden = true;
      if (roadmapShellEl) roadmapShellEl.hidden = true;
      if (careersShellEl) {
        careersShellEl.hidden = false;
        renderCareers();
      }
      return;
    }

    if (roadmapShellEl) roadmapShellEl.hidden = true;
    if (careersShellEl) careersShellEl.hidden = true;
    if (state.view === 'canvas') {
      canvasFrameEl.hidden = false;
      matrixShellEl.hidden = true;
      renderCanvas(autoFit);
    } else {
      canvasFrameEl.hidden = true;
      matrixShellEl.hidden = false;
      renderMatrix();
    }
  }

  // Slide-in Detail Drawer (with clickable GitHub/GitCode badges)
  function renderDrawer() {
    if (!state.selectedId || !state.drawerOpen) {
      detailDrawerEl.classList.remove('open');
      detailDrawerEl.setAttribute('aria-hidden', 'true');
      drawerScrimEl.classList.remove('open');
      return;
    }

    const d = getDomain();
    const node = NODE_BY_KEY[`${d.id}/${state.selectedId}`];
    if (!node) return;

    const relLinks = (node.links || []).map(ref => resolveLink(d.id, ref)).filter(Boolean);
    const learnData = getNodeLearningData(node);
    const careerData = getNodeCareersData(node);

    const learnHtml = learnData ? `
      <div class="drw-section drw-tri-box">
        <div class="drw-head-row">
          <h4 class="drw-heading">${uiIcon('book')}<span>关联学习资料</span></h4>
          <button type="button" class="drw-inline-jump" data-jump-roadmap="${node.domainId}">打开入行路线 →</button>
        </div>
        <ul class="drw-learn-list">
          ${learnData.resources.map(r => `<li><a href="${r.url}" target="_blank" rel="noopener">${r.title} ↗</a></li>`).join('')}
        </ul>
      </div>
    ` : '';

    const careerHtml = careerData && (careerData.roles.length || careerData.companies.length) ? `
      <div class="drw-section drw-tri-box">
        <div class="drw-head-row">
          <h4 class="drw-heading">${uiIcon('careers')}<span>关联岗位与官方直投</span></h4>
        </div>
        ${careerData.roles.length ? `
        <div class="drw-role-chips">
          ${careerData.roles.map(r => `<button type="button" class="drw-role-pill" data-jump-role="${r.id}">${r.name} →</button>`).join('')}
        </div>` : ''}
        ${careerData.companies.length ? `
        <div class="drw-hire-chips">
          ${careerData.companies.map(c => `<a class="role-hire-chip" href="${c.careersUrl}" target="_blank" rel="noopener">${renderBrandMark(c.id, 'is-xs')}<span>${c.name.split('（')[0]}</span><span class="ext-arr">↗</span></a>`).join('')}
        </div>` : ''}
      </div>
    ` : '';

    detailDrawerEl.innerHTML = `
      <div class="drw-grab" aria-hidden="true"><span></span></div>
      <div class="drw-top">
        <span class="drw-coord">${node.domainNum} ${SHORT_LABELS[node.domainId]} · ${node.layerId} ${node.layerName}</span>
        <div class="drw-btns">
          <button type="button" class="drw-action" id="copyUrlBtn">复制链接</button>
          <button type="button" class="drw-action is-close" id="closeDrawerBtn">关闭</button>
        </div>
      </div>

      <div>
        <h3 class="drw-title">${node.title}</h3>
        <p class="drw-summary">${node.sub}</p>
      </div>

      <div class="drw-section">
        <h4 class="drw-heading">核心机制与工程定位</h4>
        <p class="drw-text">${node.detail.core}</p>
      </div>

      <div class="drw-section">
        <h4 class="drw-heading">开源仓库直链</h4>
        <p class="drw-text">${node.detail.pair}</p>
        <div class="drw-repos">${renderRepoHtml(node.repos, 'drawer')}</div>
      </div>

      ${learnHtml}
      ${careerHtml}

      <div class="drw-section">
        <h4 class="drw-heading">关键工程指标</h4>
        <ul class="drw-kpis">${node.detail.kpi.map(k => `<li>${k}</li>`).join('')}</ul>
      </div>

      <div class="drw-section">
        <h4 class="drw-heading">深水区与避坑要点</h4>
        <div class="drw-pitfall">${node.detail.pitfall}</div>
      </div>

      ${relLinks.length ? `
      <div class="drw-section">
        <h4 class="drw-heading">上下游与跨板块跳转</h4>
        <div class="drw-jumps" id="drwJumps"></div>
      </div>` : ''}
    `;

    bindTriJumpHandlers(detailDrawerEl);

    document.getElementById('copyUrlBtn').onclick = function () {
      const url = `${location.origin}${location.pathname}#${node.fullKey}`;
      navigator.clipboard?.writeText(url).catch(() => {});
      this.textContent = '已复制';
      setTimeout(() => { this.textContent = '复制链接'; }, 1400);
    };
    document.getElementById('closeDrawerBtn').onclick = closeDrawer;

    const jumpsEl = document.getElementById('drwJumps');
    if (jumpsEl) {
      relLinks.forEach(target => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jump-btn';
        const cross = target.domainId !== node.domainId;
        btn.innerHTML = `<span class="jump-code">${cross ? `${SHORT_LABELS[target.domainId]} ` : ''}${target.layerId}</span><span>${target.title}</span>`;
        btn.onclick = () => jumpToNode(target.domainId, target.id);
        jumpsEl.appendChild(btn);
      });
    }

    detailDrawerEl.classList.add('open');
    detailDrawerEl.setAttribute('aria-hidden', 'false');
    drawerScrimEl.classList.add('open');
  }

  function centerOnNode(nodeId) {
    const box = state.nodeRects[nodeId];
    const vp = canvasViewportEl.getBoundingClientRect();
    if (!box || !vp.width) return;
    state.zoom = Math.max(state.zoom, 0.85);
    state.tx = Math.round(vp.width * 0.36 - (box.x + box.w * 0.5) * state.zoom);
    state.ty = Math.round(vp.height * 0.5 - (box.y + box.h * 0.5) * state.zoom);
    applyTransform();
  }

  function selectNode(nodeId, openPanel) {
    state.selectedId = nodeId;
    if (openPanel) state.drawerOpen = true;
    syncHash();
    updateNodeAndWireStates();
    renderDrawer();
  }

  function closeDrawer() {
    state.drawerOpen = false;
    state.selectedId = null;
    syncHash();
    updateNodeAndWireStates();
    renderDrawer();
  }

  function switchDomain(domainId, scrollToWs) {
    if (!DOMAIN_BY_ID[domainId]) return;
    state.mode = 'atlas';
    state.domainId = domainId;
    state.lensId = 'all';
    state.selectedId = null;
    state.hoveredId = null;
    state.drawerOpen = false;
    syncHash();
    renderSectorNavs();
    renderWorkspace(true);
    renderDrawer();
    if (scrollToWs) {
      document.getElementById('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function switchMode(mode, scrollToWs) {
    if (mode !== 'roadmap' && mode !== 'careers') return;
    state.mode = mode;
    state.selectedId = null;
    state.hoveredId = null;
    state.drawerOpen = false;
    syncHash();
    renderSectorNavs();
    renderWorkspace(false);
    renderDrawer();
    if (scrollToWs) {
      document.getElementById('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function jumpToNode(domainId, nodeId, scrollToWs) {
    const changed = state.mode !== 'atlas' || state.domainId !== domainId;
    state.mode = 'atlas';
    state.domainId = domainId;
    if (changed) state.lensId = 'all';
    state.selectedId = nodeId;
    state.drawerOpen = true;
    syncHash();
    renderSectorNavs();
    renderWorkspace(changed);
    renderDrawer();
    if (scrollToWs) {
      document.getElementById('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    requestAnimationFrame(() => {
      if (state.view === 'canvas') centerOnNode(nodeId);
    });
  }

  // View & Eco switches
  viewSwitchEl.querySelectorAll('.seg-btn').forEach(b => {
    b.onclick = () => { state.view = b.dataset.view; renderWorkspace(true); };
  });
  ecoSwitchEl.querySelectorAll('.seg-btn').forEach(b => {
    b.onclick = () => { state.eco = b.dataset.eco; renderWorkspace(true); };
  });
  drawerScrimEl.onclick = closeDrawer;

  // Dual Theme Toggle (Default: Vercel/Stripe Editorial Light; Toggle: Obsidian Dark)
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ai-atlas-v4-theme', theme);
    themeLabelEl.textContent = theme === 'dark' ? '极简白' : '曜石黑';
    if (state.view === 'canvas') renderMinimap();
  }
  themeBtnEl.onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  };

  // Subtle 3D interactive tilt on hero monolith pedestal
  const monolithCard = document.getElementById('monolithCard');
  const monolithSpec = document.getElementById('monolithSpecular');
  if (monolithCard && window.matchMedia('(pointer: fine)').matches) {
    monolithCard.addEventListener('mousemove', e => {
      const r = monolithCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 9;
      const ry = (px - 0.5) * 11;
      monolithCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (monolithSpec) {
        monolithSpec.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        monolithSpec.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      }
    });
    monolithCard.addEventListener('mouseleave', () => {
      monolithCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // Global Command Palette (Indexes all 90 Atlas Modules + Roadmap + Role Families + 19 Official Companies)
  const SEARCH_ITEMS = ALL_NODES.map(n => ({
    kind: 'node',
    title: n.title,
    sub: n.repos.join(' · '),
    meta: `${SHORT_LABELS[n.domainId]} · ${n.layerId}`,
    searchBlob: n.searchBlob,
    action: () => jumpToNode(n.domainId, n.id)
  }));

  if (GUIDE) {
    GUIDE.roadmap.sectors.forEach(sec => {
      sec.tracks.forEach(tr => {
        SEARCH_ITEMS.push({
          kind: 'roadmap',
          title: `${sec.name.split(' / ')[0]} · ${tr.stageLabel}`,
          sub: tr.resources.map(r => r.title).join(' · '),
          meta: '入行指南',
          searchBlob: [sec.name, sec.tagline, tr.stageLabel, tr.goal, tr.milestone, ...tr.resources.map(r => r.title), ...tr.codeReading.map(c => c.name)].join(' ').toLowerCase(),
          action: () => {
            state.rmSector = sec.domainId;
            state.rmStage = tr.stage;
            switchMode('roadmap', true);
          }
        });
      });
    });

    GUIDE.careers.roleFamilies.forEach(rf => {
      SEARCH_ITEMS.push({
        kind: 'role',
        title: rf.name,
        sub: rf.stack.join(' · '),
        meta: '岗位族',
        searchBlob: [rf.name, rf.scope, rf.interviewBar, rf.diff, rf.transition, ...rf.stack].join(' ').toLowerCase(),
        action: () => {
          state.careerRole = rf.id;
          state.careerRegion = 'all';
          switchMode('careers', true);
        }
      });
    });

    GUIDE.careers.companies.forEach(co => {
      const trackLabels = (co.tracks || []).map(t => (typeof t === 'string' ? t : t.label));
      SEARCH_ITEMS.push({
        kind: 'company',
        title: `${co.name} · ${co.hq}`,
        sub: trackLabels.slice(0, 3).join(' · '),
        meta: co.region === 'overseas' ? '海外招聘' : '国内招聘',
        searchBlob: [co.name, co.hq, co.stack, co.signal, ...trackLabels].join(' ').toLowerCase(),
        action: () => {
          state.careerTier = co.tier || 'all';
          state.careerRegion = co.region;
          state.careerRole = 'all';
          switchMode('careers', true);
        }
      });
    });
  }

  function openCmd() {
    state.cmdOpen = true;
    cmdScrimEl.classList.add('open');
    cmdInputEl.value = '';
    filterCmd('');
    setTimeout(() => cmdInputEl.focus(), 10);
  }
  function closeCmd() {
    state.cmdOpen = false;
    cmdScrimEl.classList.remove('open');
  }
  function filterCmd(q) {
    const tokens = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    state.cmdMatches = tokens.length
      ? SEARCH_ITEMS.filter(item => tokens.every(t => item.searchBlob.includes(t))).slice(0, 20)
      : SEARCH_ITEMS.slice(0, 12);
    state.cmdIndex = 0;
    renderCmdList();
  }
  function renderCmdList() {
    if (!state.cmdMatches.length) {
      cmdListEl.innerHTML = `<div class="cmd-empty">未匹配到相关模块、开源仓库、入行路线或公司岗位</div>`;
      return;
    }
    cmdListEl.innerHTML = '';
    state.cmdMatches.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'cmd-row' + (idx === state.cmdIndex ? ' active' : '');
      row.innerHTML = `
        <div style="min-width:0;">
          <div class="cmd-row-title">${item.title}</div>
          <div class="cmd-row-repos">${item.sub}</div>
        </div>
        <span class="cmd-row-meta">${item.meta}</span>
      `;
      row.onclick = () => { closeCmd(); item.action(); };
      cmdListEl.appendChild(row);
    });
  }

  cmdTriggerEl.onclick = openCmd;
  heroSearchBtnEl.onclick = openCmd;
  if (heroRoadmapBtnEl) heroRoadmapBtnEl.onclick = () => switchMode('roadmap', true);
  if (heroCareersBtnEl) heroCareersBtnEl.onclick = () => switchMode('careers', true);
  if (heroCanvasCtaEl) heroCanvasCtaEl.onclick = e => {
    e.preventDefault();
    switchDomain(state.domainId, true);
  };
  if (canvasHelpBtnEl && canvasHelpWrapEl) {
    canvasHelpBtnEl.onclick = e => {
      e.stopPropagation();
      const open = canvasHelpWrapEl.classList.toggle('open');
      canvasHelpBtnEl.setAttribute('aria-expanded', String(open));
    };
    document.addEventListener('click', e => {
      if (canvasHelpWrapEl.classList.contains('open') && !canvasHelpWrapEl.contains(e.target)) {
        canvasHelpWrapEl.classList.remove('open');
        canvasHelpBtnEl.setAttribute('aria-expanded', 'false');
      }
    });
  }
  if (mobileTabbarEl) {
    mobileTabbarEl.querySelectorAll('.mtab-btn').forEach(btn => {
      btn.onclick = () => {
        const tab = btn.dataset.mtab;
        if (tab === 'search') { openCmd(); return; }
        if (tab === 'atlas') { switchDomain(state.domainId, true); return; }
        if (tab === 'roadmap' || tab === 'careers') { switchMode(tab, true); }
      };
    });
  }
  cmdScrimEl.onclick = e => { if (e.target === cmdScrimEl) closeCmd(); };
  cmdInputEl.oninput = e => filterCmd(e.target.value);

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    const inInput = tag === 'INPUT' || tag === 'TEXTAREA';

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      state.cmdOpen ? closeCmd() : openCmd();
      return;
    }

    if (state.cmdOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeCmd(); }
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex + 1) % Math.max(1, state.cmdMatches.length);
        renderCmdList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex - 1 + state.cmdMatches.length) % Math.max(1, state.cmdMatches.length);
        renderCmdList();
      } else if (e.key === 'Enter' && state.cmdMatches[state.cmdIndex]) {
        e.preventDefault();
        const hit = state.cmdMatches[state.cmdIndex];
        closeCmd();
        hit.action();
      }
      return;
    }

    if (inInput) return;

    if (e.key === '/') { e.preventDefault(); openCmd(); }
    else if (e.key === 'Escape') {
      if (state.drawerOpen) closeDrawer();
      else if (canvasFrameEl.classList.contains('is-fullscreen')) toggleFullscreen();
      else if (state.mode === 'atlas' && state.lensId !== 'all') { state.lensId = 'all'; renderWorkspace(false); }
    } else if (e.key.toLowerCase() === 't') {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    } else if (e.key.toLowerCase() === 'f') {
      if (state.mode === 'atlas' && state.view === 'canvas') toggleFullscreen();
    } else if (e.key === '0') {
      if (state.mode === 'atlas' && state.view === 'canvas') fitToView(false);
    } else if (e.key === '=' || e.key === '+') {
      if (state.mode === 'atlas' && state.view === 'canvas') zoomBy(1.14);
    } else if (e.key === '-') {
      if (state.mode === 'atlas' && state.view === 'canvas') zoomBy(0.88);
    } else if (e.key >= '1' && e.key <= '6') {
      const idx = Number(e.key) - 1;
      if (DOMAINS[idx]) switchDomain(DOMAINS[idx].id, false);
    } else if (e.key === '7') {
      switchMode('roadmap', false);
    } else if (e.key === '8') {
      switchMode('careers', false);
    }
  });

  window.addEventListener('resize', () => {
    if (state.view === 'canvas') renderMinimap();
  });

  window.addEventListener('hashchange', () => {
    parseHash();
    renderSectorNavs();
    renderWorkspace(true);
    renderDrawer();
  });

  // Init (Default: Vercel/Stripe Editorial Light unless user explicitly toggled)
  applyTheme(localStorage.getItem('ai-atlas-v4-theme') || 'light');
  renderHeroMetrics();
  parseHash();
  renderSectorNavs();
  renderWorkspace(true);
  renderDrawer();
  if (state.selectedId && state.view === 'canvas') {
    requestAnimationFrame(() => centerOnNode(state.selectedId));
  }
})();
