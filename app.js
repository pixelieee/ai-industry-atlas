// AI.ATLAS v4.3 — Full-page architecture, roadmap and careers
(function () {
  const DATA = window.ATLAS_DATA;
  const GUIDE = window.ATLAS_GUIDE_DATA || null;
  const ICONS = window.ATLAS_ICONS || { ui: {}, companies: {}, repos: {} };
  const DOMAINS = DATA.domains;
  const resolveRepoParts = window.resolveAtlasRepoParts || (t => [{ label: t, url: null }]);
  const renderBrandMark = window.renderAtlasBrandMark || (() => '');
  const renderRepoGlyph = window.renderAtlasRepoGlyph || (() => '');
  const uiIcon = key => (ICONS.ui && ICONS.ui[key]) || '';
  const stackedLayers = window.matchMedia('(max-width: 1024px)');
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

  // State
  const state = {
    mode: 'atlas', // 'atlas' | 'roadmap' | 'careers'
    domainId: 'infra',
    lensId: 'all',
    eco: 'both',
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
    cmdMatches: []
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
  const controlsEl = document.querySelector('.ws-controls');
  const ecoSwitchEl = document.getElementById('ecoSwitch');
  const traceBarEl = document.getElementById('traceBar');

  const archBoardEl = document.getElementById('archBoard');
  const archStageEl = document.getElementById('archStage');
  const archWiresEl = document.getElementById('archWires');
  const archLayersEl = document.getElementById('archLayers');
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

  function renderHash() {
    const [page, sub] = location.hash.slice(1).split('/');
    state.hoveredId = null;
    state.selectedId = null;
    state.drawerOpen = false;
    if (page === 'roadmap') {
      state.mode = 'roadmap';
      state.rmSector = DOMAIN_BY_ID[sub] ? sub : 'all';
      state.rmStage = 'all';
    } else if (page === 'careers') {
      state.mode = 'careers';
      state.careerRole = GUIDE?.careers.roleFamilies.some(r => r.id === sub) ? sub : 'all';
      state.careerTier = 'all';
      state.careerRegion = 'all';
    } else {
      state.mode = 'atlas';
      state.domainId = DOMAIN_BY_ID[page] ? page : DOMAINS[0].id;
      state.lensId = 'all';
      state.eco = 'both';
      const nodeId = page === 'infra' && sub === 'cuda-runtime' ? 'dev-nv' : sub;
      if (NODE_BY_KEY[`${page}/${nodeId}`]) {
        state.selectedId = nodeId;
        state.drawerOpen = true;
      }
    }
    renderPage(!!page);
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
      link.onclick = () => switchDomain(d.id);
      navSectorsEl.appendChild(link);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sector-btn' + (isAct ? ' active' : '');
      card.innerHTML = `
        <span class="sec-meta"><span>${d.num}</span><span>${d.layersLabel}</span></span>
        <span class="sec-name">${uiIcon(d.id)}<span>${SHORT_LABELS[d.id] || d.short}</span></span>
      `;
      card.onclick = () => switchDomain(d.id);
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
        navBtn.onclick = () => switchMode(g.mode);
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
          stripBtn.onclick = () => switchMode(g.mode);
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
      traceBarEl.innerHTML = '';

      GUIDE.roadmap.stages.forEach(st => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trace-btn' + (state.rmStage === st.id ? ' active' : '');
        btn.textContent = st.label;
        btn.onclick = () => { state.rmStage = st.id; renderWorkspace(); };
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
        btn.onclick = () => { state.rmSector = sec.id; syncHash(); renderWorkspace(); };
        traceBarEl.appendChild(btn);
      });
      return;
    }

    if (state.mode === 'careers' && GUIDE) {
      wsTitleEl.textContent = GUIDE.careers.title;
      traceBarEl.innerHTML = '';

      // Tier filters
      GUIDE.careers.tiers.forEach(tier => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'trace-btn' + (state.careerTier === tier.id ? ' active' : '');
        btn.textContent = tier.label;
        btn.onclick = () => { state.careerTier = tier.id; renderWorkspace(); };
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
        btn.onclick = () => { state.careerRegion = reg.id; renderWorkspace(); };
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
        btn.onclick = () => { state.careerRole = rf.id; syncHash(); renderWorkspace(); };
        traceBarEl.appendChild(btn);
      });
      return;
    }

    const d = getDomain();
    wsTitleEl.textContent = d.title;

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
        renderWorkspace();
      };
      traceBarEl.appendChild(btn);
    });
  }

  function visibleLayers() {
    return getDomain().layers.map(layer => ({
      ...layer,
      nodes: layer.nodes.filter(n => state.eco === 'both' || n.eco === 'cn' || n.eco === state.eco)
    })).filter(layer => layer.nodes.length);
  }

  // Order reciprocal links once, from top to bottom and left to right.
  function domainEdges(layers) {
    const nodes = layers.flatMap(layer => layer.nodes);
    const order = new Map(nodes.map((n, i) => [n.id, i]));
    const edges = new Map();
    nodes.forEach(n => {
      n.links.forEach(ref => {
        const target = resolveLink(state.domainId, ref);
        if (target?.domainId !== state.domainId || !order.has(target.id) || target.id === n.id) return;
        const [from, to] = order.get(n.id) < order.get(target.id) ? [n.id, target.id] : [target.id, n.id];
        edges.set(`${from}/${to}`, { from, to });
      });
    });
    return [...edges.values()];
  }

  let edges = [];
  let wireFrame;

  function renderArchitecture() {
    const layers = visibleLayers();
    edges = domainEdges(layers);
    state.hoveredId = null;
    archWiresEl.replaceChildren();
    archLayersEl.innerHTML = layers.map(layer => `
      <section class="arch-layer">
        <header class="arch-layer-rail">
          <span class="arch-layer-id">${layer.id}</span>
          <h3 class="arch-layer-name">${layer.name}</h3>
          <span class="arch-layer-count">${layer.nodes.length} 模块</span>
        </header>
        <div class="arch-layer-nodes">
          ${layer.nodes.map(n => `
            <article class="arch-node" data-id="${n.id}" data-eco="${n.eco}" data-cross="${!!n.cross}">
              <div class="node-head">
                <button class="node-title" type="button" aria-controls="detailDrawer">${n.title}</button>
                <span class="node-dot" title="${n.tag || ''}"></span>
              </div>
              <p class="node-summary">${n.sub}</p>
              <div class="node-repos">${renderRepoHtml(n.repos, 'node')}</div>
            </article>
          `).join('')}
        </div>
      </section>
    `).join('');

    archLayersEl.querySelectorAll('.arch-node').forEach(el => {
      el.onclick = event => {
        if (!event.target.closest('a[data-repo-link]')) selectNode(el.dataset.id, true);
      };
      el.onpointerenter = event => {
        if (event.pointerType === 'touch') return;
        state.hoveredId = el.dataset.id;
        updateNodeAndWireStates();
      };
      el.onpointerleave = () => {
        if (state.hoveredId !== el.dataset.id) return;
        state.hoveredId = null;
        updateNodeAndWireStates();
      };
    });
    updateNodeAndWireStates();
    scheduleWires();
  }

  function updateNodeAndWireStates() {
    const focus = state.selectedId || state.hoveredId;
    const lensIds = getDomain().lenses.find(l => l.id === state.lensId)?.ids;
    const lens = !focus && lensIds ? new Set(lensIds) : null;
    const linked = new Set();
    const tracing = !!(focus || lens);
    const highlighted = edges.map(({ from, to }) => {
      if (from === focus) linked.add(to);
      if (to === focus) linked.add(from);
      return focus ? from === focus || to === focus : lens?.has(from) && lens.has(to);
    });

    archLayersEl.querySelectorAll('.arch-node').forEach(el => {
      const id = el.dataset.id;
      el.classList.toggle('is-selected', id === state.selectedId);
      el.classList.toggle('is-linked', linked.has(id));
      el.classList.toggle('is-trace', !!lens?.has(id));
      el.classList.toggle('is-dim', focus ? id !== focus && !linked.has(id) : !!lens && !lens.has(id));
    });

    archWiresEl.classList.toggle('is-tracing', tracing);
    archWiresEl.querySelectorAll('.wire-path').forEach((path, i) => {
      const active = !!highlighted[i];
      const hover = active && !state.selectedId && !!state.hoveredId;
      path.classList.toggle('is-active', active);
      path.classList.toggle('is-hover', hover);
      path.classList.toggle('is-dim', tracing && !active);
      path.setAttribute('marker-end', `url(#arrow-${hover ? 'hover' : active ? 'active' : 'idle'})`);
    });
  }

  function measureNodes() {
    const stage = archStageEl.getBoundingClientRect();
    const rects = {};
    let row = -1;
    let lastY = -1;
    archLayersEl.querySelectorAll('.arch-node').forEach(el => {
      const box = el.getBoundingClientRect();
      const transform = getComputedStyle(el).transform;
      const lift = transform === 'none' ? 0 : new DOMMatrix(transform).m42;
      const y = box.top - stage.top - lift;
      if (Math.abs(y - lastY) > 1) row++;
      lastY = y;
      rects[el.dataset.id] = { x: box.left - stage.left, y, w: box.width, h: box.height, row };
    });
    return { rects, width: stage.width, height: stage.height };
  }

  function computeEdgePath(a, b) {
    let x1 = a.x + a.w / 2, y1 = a.y + a.h;
    let x2 = b.x + b.w / 2, y2 = b.y;
    let curve;
    if (a.row === b.row) {
      if (b.x - a.x - a.w > a.w) {
        y1 = a.y;
        const top = y1 - 16;
        curve = `C ${x1} ${top} ${x1 + 16} ${top} ${x1 + 32} ${top}
                 H ${x2 - 32} C ${x2 - 16} ${top} ${x2} ${top} ${x2} ${y2}`;
      } else {
        x1 = a.x + a.w;
        x2 = b.x;
        y1 = a.y + a.h / 2;
        y2 = b.y + b.h / 2;
        const mid = (x1 + x2) / 2;
        curve = `C ${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
      }
    } else if (b.row > a.row + 1) {
      // Carry long connections down the side gutter past intervening cards.
      const side = x1 + x2 < a.left + a.right ? -1 : 1;
      const lane = side < 0 ? a.left - 8 : a.right + 8;
      const r = a.radius;
      curve = `C ${x1} ${y1 + r} ${x1 + side * r} ${y1 + r} ${x1 + side * 2 * r} ${y1 + r}
               H ${lane - side * r} Q ${lane} ${y1 + r} ${lane} ${y1 + 2 * r}
               V ${y2 - 2 * r} Q ${lane} ${y2 - r} ${lane - side * r} ${y2 - r}
               H ${x2 + side * 2 * r} C ${x2 + side * r} ${y2 - r} ${x2} ${y2 - r} ${x2} ${y2}`;
    } else {
      // Finish the bend before the centered rail on stacked tablet tiers.
      const end = y2 - y1 > 64 ? y1 + 54 : y2;
      const mid = (y1 + end) / 2;
      curve = `C ${x1} ${mid} ${x2} ${mid} ${x2} ${end}`;
      if (end < y2) curve += ` V ${y2}`;
    }
    return { d: `M ${x1} ${y1} ${curve}`, x1, y1, x2, y2 };
  }

  function routeEdges(rects, radius = 20) {
    const boxes = Object.values(rects);
    const left = Math.min(...boxes.map(b => b.x));
    const right = Math.max(...boxes.map(b => b.x + b.w));
    return edges.map(({ from, to }) => {
      const a = rects[from], b = rects[to];
      return { ...computeEdgePath({ ...a, left, right, radius }, b), backbone: b.row === a.row + 1 };
    });
  }

  function arrowMarker(id, color) {
    return `<marker id="arrow-${id}" viewBox="0 0 8 8" refX="${id === 'idle' ? 8 : 12}" refY="4"
              markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M0 0 L8 4 L0 8 L2 4 Z" fill="${color}"/>
            </marker>`;
  }

  function scheduleWires() {
    cancelAnimationFrame(wireFrame);
    wireFrame = requestAnimationFrame(() => {
      if (archBoardEl.hidden || isMobileViewport()) {
        archWiresEl.replaceChildren();
        return;
      }
      const { rects, width, height } = measureNodes();
      archWiresEl.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const markers = ['idle', 'hover', 'active'].map(id => arrowMarker(id, `var(--wire-${id})`));
      const backbone = new Set();
      const radius = stackedLayers.matches ? 8 : 20;
      const paths = routeEdges(rects, radius).map(({ d, x1, y1, x2, y2, backbone: adjacent }) => {
        const ambient = adjacent && !backbone.has(y1);
        if (ambient) backbone.add(y1);
        return `<g>
          <path class="wire-path" d="${d}"/>
          ${ambient ? `<path class="wire-pulse-ambient" d="${d}"/>` : ''}
          <path class="wire-pulse" d="${d}"/>
          <circle class="wire-port" cx="${x1}" cy="${y1}" r="3.5"/>
          <circle class="wire-port" cx="${x2}" cy="${y2}" r="3.5"/>
        </g>`;
      });
      archWiresEl.innerHTML = `<defs>${markers.join('')}</defs>${paths.join('')}`;
      updateNodeAndWireStates();
    });
  }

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
    const wireCol = isDark ? '#64748b' : '#8191a6';
    const layers = visibleLayers();
    const layout = stackedLayers.matches ? null : measureNodes();
    const width = layout?.width || 1320;
    const w = Math.ceil(width) + 48;
    const rects = {};
    const bands = [], cards = [];
    const font = 'Arial, Microsoft YaHei, sans-serif';
    const context = document.createElement('canvas').getContext('2d');

    function wrap(text, maxWidth, size, weight) {
      context.font = `${weight} ${size}px ${font}`;
      const lines = [];
      let line = '';
      for (const token of text.match(/[a-zA-Z0-9._/-]+|./gu)) {
        if (line && context.measureText(line + token).width > maxWidth) {
          lines.push(line.trim());
          line = '';
        }
        line += token;
      }
      lines.push(line.trim());
      return lines;
    }

    function label(lines, x, y, size, weight, color) {
      return lines.map((line, i) => `<text x="${x}" y="${y + i * 19}" font-size="${size}" font-weight="${weight}" fill="${color}">${escXml(line)}</text>`).join('');
    }

    let y = 16;
    layers.forEach((layer, row) => {
      const fallbackWidth = (width - 216 - (layer.nodes.length - 1) * 16) / layer.nodes.length;
      const items = layer.nodes.map((n, i) => {
        const measured = layout?.rects[n.id];
        const x = measured?.x ?? 199 + i * (fallbackWidth + 16);
        const cardWidth = measured?.w ?? fallbackWidth;
        const title = wrap(n.title, cardWidth - 40, 14, 700);
        const summary = wrap(n.sub, cardWidth - 36, 12, 400);
        const repos = wrap(n.repos.join(' · '), cardWidth - 36, 11, 400);
        const height = 48 + 19 * (title.length + summary.length + repos.length);
        return { n, x, cardWidth, title, summary, repos, height };
      });
      const height = Math.max(144, ...items.map(item => item.height));
      bands.push(
        `<rect x="1" y="${y - 14}" width="${width - 2}" height="${height + 28}" rx="12" fill="${cardBg}" fill-opacity=".45" stroke="${border}"/>`,
        `<rect x="18" y="${y + 12}" width="36" height="23" rx="5" fill="#172338"/>`,
        label([layer.id], 27, y + 28, 12, 700, '#ffffff'),
        label(wrap(layer.name, 156, 14, 700), 18, y + 60, 14, 700, ink),
        label([`${items.length} 模块`], 18, y + height - 12, 12, 400, sec)
      );
      items.forEach(({ n, x, cardWidth, title, summary, repos }) => {
        rects[n.id] = { x, y, w: cardWidth, h: height, row };
        const mark = n.cross ? '#d97706' : n.eco === 'nv' ? '#059669' : n.eco === 'hw' ? '#e11d48' : accent;
        cards.push(
          `<g transform="translate(${x}, ${y})">`,
          `<rect width="${cardWidth}" height="${height}" rx="10" fill="${cardBg}" stroke="${border}"/>`,
          `<rect y="8" width="4" height="${height - 16}" rx="2" fill="${mark}"/>`,
          label(title, 16, 26, 14, 700, ink),
          label(summary, 16, 34 + 19 * title.length, 12, 400, sec),
          label(repos, 16, height - 18 - 19 * (repos.length - 1), 11, 400, accent),
          '</g>'
        );
      });
      y += height + 64;
    });

    const h = y + 36;
    const wires = routeEdges(rects).map(edge =>
      `<path d="${edge.d}" fill="none" stroke="${wireCol}" stroke-width="1.4" marker-end="url(#arrow-idle)"/>`
    );
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${font}">
      <defs>${arrowMarker('idle', wireCol)}</defs>
      <rect width="${w}" height="${h}" fill="${bg}"/>
      ${label([`AI.ATLAS · ${d.num} ${d.title}`], 24, 36, 18, 700, ink)}
      <text x="${w - 24}" y="36" text-anchor="end" font-size="11" fill="${muted}">pixelieee.github.io/ai-industry-atlas</text>
      <g transform="translate(24, 60)">${bands.join('')}${wires.join('')}${cards.join('')}</g>
    </svg>`;
    return { svg, w, h };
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
    const filename = `ai-atlas-${state.domainId}.png`;
    const img = new Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const scale = 2;
      const canvas = document.createElement('canvas');
      canvas.width = w * scale;
      canvas.height = h * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob(pngBlob => {
        if (pngBlob) {
          downloadBlob(pngBlob, filename);
          showToast(`已导出 2x 高清图 ${filename}`);
        } else showToast('PNG 编码失败');
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast('PNG 导出失败，无法加载架构图');
    };
    img.src = url;
  };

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
      btn.onclick = () => switchDomain(btn.dataset.jumpDomain);
    });
    rootEl.querySelectorAll('[data-jump-node]').forEach(btn => {
      btn.onclick = () => {
        const [dId, nId] = btn.dataset.jumpNode.split('/');
        jumpToNode(dId, nId);
      };
    });
    rootEl.querySelectorAll('[data-jump-roadmap]').forEach(btn => {
      btn.onclick = () => {
        state.rmSector = btn.dataset.jumpRoadmap || 'all';
        state.rmStage = 'all';
        switchMode('roadmap');
      };
    });
    rootEl.querySelectorAll('[data-jump-role]').forEach(btn => {
      btn.onclick = () => {
        state.careerRole = btn.dataset.jumpRole || 'all';
        state.careerTier = 'all';
        state.careerRegion = 'all';
        switchMode('careers');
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

  function renderWorkspace() {
    archBoardEl.hidden = state.mode !== 'atlas';
    controlsEl.hidden = archBoardEl.hidden;
    roadmapShellEl.hidden = state.mode !== 'roadmap';
    careersShellEl.hidden = state.mode !== 'careers';
    renderToolbar();
    if (state.mode === 'roadmap') renderRoadmap();
    else if (state.mode === 'careers') renderCareers();
    else renderArchitecture();
  }

  function renderPage(scroll) {
    renderSectorNavs();
    renderWorkspace();
    renderDrawer();
    if (!scroll) return;
    const target = state.selectedId
      ? archLayersEl.querySelector('.is-selected')
      : document.getElementById('workspace');
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    target.scrollIntoView({ behavior, block: state.selectedId ? 'center' : 'start' });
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

    detailDrawerEl.scrollTop = 0;
    detailDrawerEl.classList.add('open');
    detailDrawerEl.setAttribute('aria-hidden', 'false');
    drawerScrimEl.classList.add('open');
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

  function switchDomain(domainId) {
    if (!DOMAIN_BY_ID[domainId]) return;
    state.domainId = domainId;
    state.lensId = 'all';
    switchMode('atlas');
  }

  function switchMode(mode) {
    state.mode = mode;
    state.selectedId = null;
    state.hoveredId = null;
    state.drawerOpen = false;
    syncHash();
    renderPage(true);
  }

  function jumpToNode(domainId, nodeId) {
    const node = NODE_BY_KEY[`${domainId}/${nodeId}`];
    if (!node) return;
    if (state.mode !== 'atlas' || state.domainId !== domainId) state.lensId = 'all';
    if (node.eco !== 'cn' && node.eco !== state.eco) state.eco = 'both';
    state.mode = 'atlas';
    state.domainId = domainId;
    state.selectedId = nodeId;
    state.drawerOpen = true;
    syncHash();
    renderPage(true);
  }

  ecoSwitchEl.querySelectorAll('.seg-btn').forEach(b => {
    b.onclick = () => {
      state.eco = b.dataset.eco;
      if (state.lensId !== 'all') {
        const d = getDomain();
        const activeLens = d.lenses.find(l => l.id === state.lensId);
        if (activeLens && activeLens.ids) {
          const visIds = new Set();
          d.layers.forEach(l => l.nodes.forEach(n => {
            if (!(state.eco === 'nv' && n.eco === 'hw') && !(state.eco === 'hw' && n.eco === 'nv')) visIds.add(n.id);
          }));
          const lensSet = new Set(activeLens.ids);
          const connected = getDomainEdges(d).some(e => visIds.has(e.from) && visIds.has(e.to) && lensSet.has(e.from) && lensSet.has(e.to));
          if (!connected) {
            state.lensId = 'all';
            showToast('已切换为全览链路以适配当前芯片生态');
          }
        }
      }
      renderWorkspace();
    };
  });
  drawerScrimEl.onclick = closeDrawer;

  // Dual Theme Toggle (Default: Vercel/Stripe Editorial Light; Toggle: Obsidian Dark)
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ai-atlas-v4-theme', theme);
    themeLabelEl.textContent = theme === 'dark' ? '极简白' : '曜石黑';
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
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

  // Global Command Palette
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
            switchMode('roadmap');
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
          switchMode('careers');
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
          switchMode('careers');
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
  if (heroRoadmapBtnEl) heroRoadmapBtnEl.onclick = () => switchMode('roadmap');
  if (heroCareersBtnEl) heroCareersBtnEl.onclick = () => switchMode('careers');
  if (heroCanvasCtaEl) heroCanvasCtaEl.onclick = e => {
    e.preventDefault();
    switchDomain(state.domainId);
  };
  if (mobileTabbarEl) {
    mobileTabbarEl.querySelectorAll('.mtab-btn').forEach(btn => {
      btn.onclick = () => {
        const tab = btn.dataset.mtab;
        if (tab === 'search') { openCmd(); return; }
        if (tab === 'atlas') { switchDomain(state.domainId); return; }
        if (tab === 'roadmap' || tab === 'careers') { switchMode(tab); }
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
      else if (state.mode === 'atlas' && state.lensId !== 'all') { state.lensId = 'all'; renderWorkspace(); }
    } else if (e.key.toLowerCase() === 't') {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    } else if (e.key >= '1' && e.key <= '6') {
      const idx = Number(e.key) - 1;
      if (DOMAINS[idx]) switchDomain(DOMAINS[idx].id);
    } else if (e.key === '7') {
      switchMode('roadmap');
    } else if (e.key === '8') {
      switchMode('careers');
    }
  });

  window.addEventListener('resize', scheduleWires);
  new ResizeObserver(scheduleWires).observe(archStageEl);
  document.fonts?.ready.then(scheduleWires);
  window.addEventListener('hashchange', renderHash);

  applyTheme(localStorage.getItem('ai-atlas-v4-theme') || 'light');
  renderHeroMetrics();
  renderHash();
})();
