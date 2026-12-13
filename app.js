// AI.ATLAS v3 — Interactive SVG Topology & Architecture Explorer Engine
(function () {
  const DATA = window.ATLAS_DATA;
  const DOMAINS = DATA.domains;

  // Global index across all 6 sectors
  const ALL_NODES = [];
  const NODE_BY_KEY = {};
  const DOMAIN_BY_ID = {};
  let totalLayers = 0;
  const uniqueRepos = new Set();

  DOMAINS.forEach(d => {
    DOMAIN_BY_ID[d.id] = d;
    totalLayers += d.layers.length;
    d.layers.forEach(l => {
      l.nodes.forEach(n => {
        n.repos.forEach(r => uniqueRepos.add(r));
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

  // State
  const state = {
    domainId: 'infra',
    lensId: 'all',
    eco: 'both',
    view: 'topology',
    selectedId: null,
    hoveredId: null,
    drawerOpen: false,
    cmdOpen: false,
    cmdIndex: 0,
    cmdMatches: []
  };

  // DOM references
  const topNavEl = document.getElementById('topNav');
  const navSectorsEl = document.getElementById('navSectors');
  const heroMetricsEl = document.getElementById('heroMetrics');
  const sectorStripEl = document.getElementById('sectorStrip');
  const wsTitleEl = document.getElementById('wsTitle');
  const viewSwitchEl = document.getElementById('viewSwitch');
  const ecoSwitchEl = document.getElementById('ecoSwitch');
  const traceBarEl = document.getElementById('traceBar');
  const stageShellEl = document.getElementById('stageShell');
  const wireLayerEl = document.getElementById('wireLayer');
  const blueprintGridEl = document.getElementById('blueprintGrid');
  const matrixShellEl = document.getElementById('matrixShell');
  const detailDrawerEl = document.getElementById('detailDrawer');
  const drawerScrimEl = document.getElementById('drawerScrim');
  const themeBtnEl = document.getElementById('themeBtn');
  const cmdTriggerEl = document.getElementById('cmdTrigger');
  const heroSearchBtnEl = document.getElementById('heroSearchBtn');
  const cmdScrimEl = document.getElementById('cmdScrim');
  const cmdInputEl = document.getElementById('cmdInput');
  const cmdListEl = document.getElementById('cmdList');
  const heroVisualEl = document.getElementById('heroVisual');

  const SHORT_LABELS = {
    infra: 'AI Infra',
    data: '数据工程',
    pretrain: '预训练',
    rl: '后训练 RL',
    eval: '评测基准',
    harness: 'Agent Harness'
  };

  function getDomain() { return DOMAIN_BY_ID[state.domainId] || DOMAINS[0]; }

  function resolveLink(currentDomainId, ref) {
    if (ref.includes('/')) return NODE_BY_KEY[ref] || null;
    return NODE_BY_KEY[`${currentDomainId}/${ref}`] || null;
  }

  function syncHash() {
    const target = state.selectedId ? `#${state.domainId}/${state.selectedId}` : `#${state.domainId}`;
    if (location.hash !== target) history.replaceState(null, '', target);
  }

  function parseHash() {
    const raw = (location.hash || '').replace(/^#/, '').trim();
    if (!raw || raw === 'workspace') return;
    const [dId, nId] = raw.split('/');
    if (DOMAIN_BY_ID[dId]) {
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

  // Render static hero telemetry metrics
  function renderHeroMetrics() {
    const repoCountLabel = `${Math.floor(uniqueRepos.size / 10) * 10}+`;
    if (heroSearchBtnEl) heroSearchBtnEl.textContent = `检索 ${repoCountLabel} 开源项目`;
    const items = [
      { v: String(DOMAINS.length), l: '独立板块' },
      { v: String(totalLayers), l: '架构层级' },
      { v: String(ALL_NODES.length), l: '核心模块' },
      { v: repoCountLabel, l: '开源项目' }
    ];
    heroMetricsEl.innerHTML = items.map(it => `
      <div class="metric-item">
        <span class="metric-val">${it.v}</span>
        <span class="metric-lbl">${it.l}</span>
      </div>
    `).join('');
  }

  // Render top nav sector links + hero 6-sector strip
  function renderSectorNavs() {
    navSectorsEl.innerHTML = '';
    sectorStripEl.innerHTML = '';

    DOMAINS.forEach(d => {
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'nav-link' + (d.id === state.domainId ? ' active' : '');
      link.textContent = SHORT_LABELS[d.id] || d.short;
      link.onclick = () => switchDomain(d.id, true);
      navSectorsEl.appendChild(link);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sector-btn' + (d.id === state.domainId ? ' active' : '');
      card.innerHTML = `
        <span class="sec-meta"><span>${d.num}</span><span>${d.layersLabel}</span></span>
        <span class="sec-name">${SHORT_LABELS[d.id] || d.short}</span>
      `;
      card.onclick = () => switchDomain(d.id, true);
      sectorStripEl.appendChild(card);
    });
  }

  // Render workspace toolbar & trace filters
  function renderToolbar() {
    const d = getDomain();
    wsTitleEl.textContent = d.title;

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
        renderWorkspace();
      };
      traceBarEl.appendChild(btn);
    });
  }

  // Compute unique same-domain edges for SVG topology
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
          // Canonical edge pair to avoid duplicate overlapping curves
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

  // Render SVG Topology Blueprint
  function renderTopology() {
    const d = getDomain();
    const activeLens = d.lenses.find(l => l.id === state.lensId) || d.lenses[0];
    const lensSet = activeLens.ids ? new Set(activeLens.ids) : null;
    const focusId = state.hoveredId || state.selectedId;

    // Directly connected nodes for hover or selection
    const linkedSet = new Set();
    if (focusId) {
      const edges = getDomainEdges(d);
      edges.forEach(e => {
        if (e.from === focusId) linkedSet.add(e.to);
        if (e.to === focusId) linkedSet.add(e.from);
      });
    }

    stageShellEl.className = 'stage-shell' +
      (state.eco === 'nv' ? ' eco-nv-only' : '') +
      (state.eco === 'hw' ? ' eco-hw-only' : '');

    blueprintGridEl.innerHTML = '';
    d.layers.forEach(layer => {
      const band = document.createElement('section');
      band.className = 'layer-band';
      band.innerHTML = `
        <div class="layer-label">
          <span class="layer-id">${layer.id}</span>
          <span class="layer-name">${layer.name}</span>
        </div>
      `;

      const row = document.createElement('div');
      row.className = 'node-row';

      layer.nodes.forEach(node => {
        const el = document.createElement('article');
        el.className = 'arch-node';
        el.dataset.id = node.id;
        el.dataset.eco = node.eco || 'cn';
        el.dataset.cross = node.cross ? 'true' : 'false';
        el.tabIndex = 0;

        if (node.id === state.selectedId) el.classList.add('is-selected');
        else if (linkedSet.has(node.id)) el.classList.add('is-linked');

        if (lensSet) {
          if (lensSet.has(node.id)) el.classList.add('is-trace');
          else el.classList.add('is-dim');
        } else if (focusId && node.id !== focusId && !linkedSet.has(node.id)) {
          el.classList.add('is-dim');
        }

        el.innerHTML = `
          <div class="node-head">
            <div class="node-title">${node.title}</div>
            <span class="node-dot" title="${node.tag}"></span>
          </div>
          <p class="node-summary">${node.sub}</p>
          <div class="node-repos">${node.repos.map(r => `<span class="repo-token">${r}</span>`).join('')}</div>
          <span class="node-affordance" aria-hidden="true">详情 →</span>
        `;

        el.onclick = () => selectNode(node.id, true);
        el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectNode(node.id, true); } };
        el.onmouseenter = () => {
          if (state.hoveredId !== node.id) {
            state.hoveredId = node.id;
            updateInteractiveHighlights();
          }
        };
        el.onmouseleave = () => {
          if (state.hoveredId === node.id) {
            state.hoveredId = null;
            updateInteractiveHighlights();
          }
        };

        row.appendChild(el);
      });

      band.appendChild(row);
      blueprintGridEl.appendChild(band);
    });

    requestAnimationFrame(drawWires);
  }

  // Fast highlight update on hover without tearing down DOM
  function updateInteractiveHighlights() {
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

    blueprintGridEl.querySelectorAll('.arch-node').forEach(el => {
      const id = el.dataset.id;
      el.classList.toggle('is-selected', id === state.selectedId);
      el.classList.toggle('is-linked', id !== state.selectedId && linkedSet.has(id));
      const inLens = !lensSet || lensSet.has(id);
      el.classList.toggle('is-trace', Boolean(lensSet && lensSet.has(id)));
      const dimmed = lensSet ? !inLens : Boolean(focusId && id !== focusId && !linkedSet.has(id));
      el.classList.toggle('is-dim', dimmed);
    });

    drawWires();
  }

  // Draw live cubic-Bezier SVG signal wires between connected nodes
  function drawWires() {
    if (state.view !== 'topology' || window.innerWidth <= 680) {
      wireLayerEl.innerHTML = '';
      return;
    }

    const d = getDomain();
    const edges = getDomainEdges(d);
    const activeLens = d.lenses.find(l => l.id === state.lensId) || d.lenses[0];
    const lensSet = activeLens.ids ? new Set(activeLens.ids) : null;
    const focusId = state.hoveredId || state.selectedId;

    const stageRect = stageShellEl.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    wireLayerEl.setAttribute('viewBox', `0 0 ${stageRect.width} ${stageRect.height}`);

    const rects = {};
    blueprintGridEl.querySelectorAll('.arch-node').forEach(el => {
      if (el.offsetParent === null) return; // hidden by eco filter
      const r = el.getBoundingClientRect();
      rects[el.dataset.id] = {
        x: r.left - stageRect.left,
        y: r.top - stageRect.top,
        w: r.width,
        h: r.height
      };
    });

    const idlePaths = [];
    const activePaths = [];
    const pulses = [];
    const ports = [];

    edges.forEach(e => {
      const a = rects[e.from];
      const b = rects[e.to];
      if (!a || !b) return;

      const sameRow = Math.abs(a.y - b.y) < 24;
      let dPath, x1, y1, x2, y2;

      if (sameRow) {
        const leftBox = a.x < b.x ? a : b;
        const rightBox = a.x < b.x ? b : a;
        x1 = leftBox.x + leftBox.w;
        y1 = leftBox.y + leftBox.h * 0.5;
        x2 = rightBox.x;
        y2 = rightBox.y + rightBox.h * 0.5;
        const mx = (x1 + x2) / 2;
        dPath = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
      } else {
        const topBox = a.y < b.y ? a : b;
        const botBox = a.y < b.y ? b : a;
        x1 = topBox.x + topBox.w * 0.5;
        y1 = topBox.y + topBox.h;
        x2 = botBox.x + botBox.w * 0.5;
        y2 = botBox.y;
        const dy = Math.max(24, (y2 - y1) * 0.48);
        dPath = `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
      }

      const touchesFocus = focusId && (e.from === focusId || e.to === focusId);
      const inLensChain = lensSet && lensSet.has(e.from) && lensSet.has(e.to);

      if (touchesFocus || inLensChain) {
        const cls = touchesFocus ? 'wire-path is-active' : 'wire-path is-hover';
        activePaths.push(`<path class="${cls}" d="${dPath}" />`);
        if (touchesFocus) {
          pulses.push(`<path class="wire-pulse" d="${dPath}" />`);
          ports.push(`<circle class="wire-port" cx="${x1}" cy="${y1}" r="3.2" />`);
          ports.push(`<circle class="wire-port" cx="${x2}" cy="${y2}" r="3.2" />`);
        }
      } else {
        const dimCls = (focusId || lensSet) ? 'wire-path is-dim' : 'wire-path';
        idlePaths.push(`<path class="${dimCls}" d="${dPath}" />`);
      }
    });

    wireLayerEl.innerHTML = idlePaths.join('') + activePaths.join('') + pulses.join('') + ports.join('');
  }

  // Render Editorial Spec Matrix View
  function renderMatrix() {
    const d = getDomain();
    const activeLens = d.lenses.find(l => l.id === state.lensId) || d.lenses[0];
    const lensSet = activeLens.ids ? new Set(activeLens.ids) : null;

    let rowsHtml = '';
    d.layers.forEach(l => {
      l.nodes.forEach(n => {
        if (state.eco === 'nv' && n.eco === 'hw') return;
        if (state.eco === 'hw' && n.eco === 'nv') return;
        if (lensSet && !lensSet.has(n.id)) return;
        rowsHtml += `
          <tr data-id="${n.id}">
            <td class="mx-layer">${l.id} · ${l.name}</td>
            <td>
              <div class="mx-title">${n.title}</div>
              <div class="mx-sub">${n.sub}</div>
            </td>
            <td class="mx-repos">${n.repos.join(' · ')}</td>
          </tr>
        `;
      });
    });

    matrixShellEl.innerHTML = `
      <table class="matrix-table">
        <thead>
          <tr>
            <th style="width:200px;">层级</th>
            <th>工程模块与定位</th>
            <th style="width:320px;">代表开源仓库与技术栈</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;

    matrixShellEl.querySelectorAll('tbody tr').forEach(tr => {
      tr.onclick = () => selectNode(tr.dataset.id, true);
    });
  }

  function renderWorkspace() {
    renderToolbar();
    if (state.view === 'topology') {
      stageShellEl.hidden = false;
      matrixShellEl.hidden = true;
      renderTopology();
    } else {
      stageShellEl.hidden = true;
      matrixShellEl.hidden = false;
      renderMatrix();
    }
  }

  // Render Slide-In Detail Drawer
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

    const relLinks = (node.links || [])
      .map(ref => resolveLink(d.id, ref))
      .filter(Boolean);

    detailDrawerEl.innerHTML = `
      <div class="drw-top">
        <span class="drw-coord">${node.domainNum} ${SHORT_LABELS[node.domainId]} · ${node.layerId} ${node.layerName}</span>
        <div class="drw-btns">
          <button type="button" class="drw-action" id="copyUrlBtn">复制链接</button>
          <button type="button" class="drw-action" id="closeDrawerBtn">关闭</button>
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
        <h4 class="drw-heading">生态对照与代表仓库</h4>
        <p class="drw-text">${node.detail.pair}</p>
        <div class="drw-repos">${node.repos.map(r => `<span class="drw-repo">${r}</span>`).join('')}</div>
      </div>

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

  function selectNode(nodeId, openPanel) {
    state.selectedId = nodeId;
    if (openPanel) state.drawerOpen = true;
    syncHash();
    updateInteractiveHighlights();
    renderDrawer();
  }

  function closeDrawer() {
    state.drawerOpen = false;
    state.selectedId = null;
    syncHash();
    updateInteractiveHighlights();
    renderDrawer();
  }

  function switchDomain(domainId, scrollToWs) {
    if (!DOMAIN_BY_ID[domainId]) return;
    state.domainId = domainId;
    state.lensId = 'all';
    state.selectedId = null;
    state.hoveredId = null;
    state.drawerOpen = false;
    syncHash();
    renderSectorNavs();
    renderWorkspace();
    renderDrawer();
    if (scrollToWs) {
      document.getElementById('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function jumpToNode(domainId, nodeId) {
    const changed = state.domainId !== domainId;
    state.domainId = domainId;
    if (changed) state.lensId = 'all';
    state.selectedId = nodeId;
    state.drawerOpen = true;
    syncHash();
    renderSectorNavs();
    renderWorkspace();
    renderDrawer();
    requestAnimationFrame(() => {
      const targetEl = blueprintGridEl.querySelector(`.arch-node[data-id="${nodeId}"]`);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Controls binding
  viewSwitchEl.querySelectorAll('.seg-btn').forEach(b => {
    b.onclick = () => {
      state.view = b.dataset.view;
      renderWorkspace();
    };
  });
  ecoSwitchEl.querySelectorAll('.seg-btn').forEach(b => {
    b.onclick = () => {
      state.eco = b.dataset.eco;
      renderWorkspace();
    };
  });
  drawerScrimEl.onclick = closeDrawer;

  // Theme toggle
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ai-atlas-v3-theme', theme);
  }
  themeBtnEl.onclick = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
  };

  // Global Command Palette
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
      ? ALL_NODES.filter(n => tokens.every(t => n.searchBlob.includes(t))).slice(0, 18)
      : ALL_NODES.slice(0, 12);
    state.cmdIndex = 0;
    renderCmdList();
  }
  function renderCmdList() {
    if (!state.cmdMatches.length) {
      cmdListEl.innerHTML = `<div class="cmd-empty">未匹配到相关模块或开源仓库</div>`;
      return;
    }
    cmdListEl.innerHTML = '';
    state.cmdMatches.forEach((n, idx) => {
      const row = document.createElement('div');
      row.className = 'cmd-row' + (idx === state.cmdIndex ? ' active' : '');
      row.innerHTML = `
        <div style="min-width:0;">
          <div class="cmd-row-title">${n.title}</div>
          <div class="cmd-row-repos">${n.repos.join(' · ')}</div>
        </div>
        <span class="cmd-row-meta">${SHORT_LABELS[n.domainId]} · ${n.layerId}</span>
      `;
      row.onclick = () => { closeCmd(); jumpToNode(n.domainId, n.id); };
      cmdListEl.appendChild(row);
    });
  }

  cmdTriggerEl.onclick = openCmd;
  heroSearchBtnEl.onclick = openCmd;
  cmdScrimEl.onclick = e => { if (e.target === cmdScrimEl) closeCmd(); };
  cmdInputEl.oninput = e => filterCmd(e.target.value);

  // Subtle nav frost on scroll
  window.addEventListener('scroll', () => {
    topNavEl.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // Recompute SVG wires on resize
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => requestAnimationFrame(drawWires)).observe(blueprintGridEl);
  }
  window.addEventListener('resize', () => requestAnimationFrame(drawWires));

  // Subtle desktop pointer parallax on the floating prism
  if (heroVisualEl && window.matchMedia('(pointer: fine)').matches) {
    document.getElementById('heroStage').addEventListener('mousemove', e => {
      const rect = heroVisualEl.getBoundingClientRect();
      const dx = ((e.clientX - (rect.left + rect.width / 2)) / window.innerWidth) * 14;
      const dy = ((e.clientY - (rect.top + rect.height / 2)) / window.innerHeight) * 10;
      heroVisualEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
  }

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
        jumpToNode(hit.domainId, hit.id);
      }
      return;
    }

    if (inInput) return;

    if (e.key === '/') {
      e.preventDefault();
      openCmd();
    } else if (e.key === 'Escape') {
      if (state.drawerOpen) closeDrawer();
      else if (state.lensId !== 'all') { state.lensId = 'all'; renderWorkspace(); }
    } else if (e.key.toLowerCase() === 't') {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
    } else if (e.key >= '1' && e.key <= '6') {
      const idx = Number(e.key) - 1;
      if (DOMAINS[idx]) switchDomain(DOMAINS[idx].id, false);
    }
  });

  window.addEventListener('hashchange', () => {
    parseHash();
    renderSectorNavs();
    renderWorkspace();
    renderDrawer();
  });

  // Initialize
  applyTheme(localStorage.getItem('ai-atlas-v3-theme') || 'dark');
  renderHeroMetrics();
  parseHash();
  renderSectorNavs();
  renderWorkspace();
  renderDrawer();
  if (state.selectedId) {
    window.addEventListener('load', () => {
      const targetEl = blueprintGridEl.querySelector(`.arch-node[data-id="${state.selectedId}"]`);
      if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - Math.round(window.innerHeight * 0.34);
        window.scrollTo(0, Math.max(0, y));
      }
      requestAnimationFrame(drawWires);
    }, { once: true });
  }
})();
