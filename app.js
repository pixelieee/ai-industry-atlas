// AI Industry Atlas v2026.12 — Interactive Systems Workbench Engine
(function () {
  const DATA = window.ATLAS_DATA;
  const DOMAINS = DATA.domains;

  // Build global lookup index across all 6 domains
  const ALL_NODES = [];
  const NODE_BY_KEY = {};
  const DOMAIN_BY_ID = {};

  DOMAINS.forEach(d => {
    DOMAIN_BY_ID[d.id] = d;
    d.layers.forEach(l => {
      l.nodes.forEach(n => {
        const entry = {
          ...n,
          domainId: d.id,
          domainNum: d.num,
          domainShort: d.short,
          domainTitle: d.title,
          layerId: l.id,
          layerName: l.name,
          fullKey: `${d.id}/${n.id}`,
          searchBlob: [n.title, n.sub, n.tag, ...n.repos, l.name, d.title, d.short, n.detail.core, n.detail.pair].join(' ').toLowerCase()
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
    selectedId: 'op-hw-recipe',
    cmdOpen: false,
    cmdIndex: 0,
    cmdMatches: []
  };

  // DOM refs
  const domainNavEl = document.getElementById('domainNav');
  const lensStripEl = document.getElementById('lensStrip');
  const ecoSwitchEl = document.getElementById('ecoSwitch');
  const canvasEl = document.getElementById('canvas');
  const inspectorEl = document.getElementById('inspector');
  const drawerBackdropEl = document.getElementById('drawerBackdrop');
  const themeBtnEl = document.getElementById('themeBtn');
  const cmdTriggerEl = document.getElementById('cmdTrigger');
  const cmdBackdropEl = document.getElementById('cmdBackdrop');
  const cmdInputEl = document.getElementById('cmdInput');
  const cmdResultsEl = document.getElementById('cmdResults');

  // Helpers
  function getDomain() { return DOMAIN_BY_ID[state.domainId] || DOMAINS[0]; }

  function getDomainNodes(domain) {
    const out = [];
    domain.layers.forEach(l => l.nodes.forEach(n => out.push(NODE_BY_KEY[`${domain.id}/${n.id}`])));
    return out;
  }

  function resolveLink(currentDomainId, ref) {
    if (ref.includes('/')) return NODE_BY_KEY[ref] || null;
    return NODE_BY_KEY[`${currentDomainId}/${ref}`] || null;
  }

  function getLedClass(node) {
    if (node.cross) return 'led-cross';
    if (node.eco === 'nv') return 'led-nv';
    if (node.eco === 'hw') return 'led-hw';
    return 'led-accent';
  }

  function syncHash() {
    const target = `#${state.domainId}/${state.selectedId}`;
    if (location.hash !== target) history.replaceState(null, '', target);
  }

  function parseHash() {
    const raw = (location.hash || '').replace(/^#/, '').trim();
    if (!raw) return;
    const [dId, nId] = raw.split('/');
    if (DOMAIN_BY_ID[dId]) {
      state.domainId = dId;
      state.lensId = 'all';
      if (nId && NODE_BY_KEY[`${dId}/${nId}`]) {
        state.selectedId = nId;
      } else {
        state.selectedId = DOMAIN_BY_ID[dId].defaultNode;
      }
    }
  }

  // Rendering: Top Domain Nav
  function renderDomainNav() {
    domainNavEl.innerHTML = '';
    DOMAINS.forEach((d, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'domain-tab' + (d.id === state.domainId ? ' active' : '');
      btn.innerHTML = `<span class="tab-key">[${idx + 1}]</span><span>${d.short}</span>`;
      btn.title = `${d.num} · ${d.title} (${d.layersLabel})`;
      btn.onclick = () => switchDomain(d.id);
      domainNavEl.appendChild(btn);
    });
  }

  // Rendering: Subbar Lenses + Eco Switch
  function renderSubbar() {
    const d = getDomain();
    const totalCount = getDomainNodes(d).length;

    lensStripEl.innerHTML = `<span class="strip-label">LENS</span>`;
    d.lenses.forEach(l => {
      const count = l.ids ? l.ids.length : totalCount;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lens-btn' + (l.id === state.lensId ? ' active' : '');
      btn.dataset.accent = l.accent || 'indigo';
      btn.innerHTML = `<span>${l.label}</span><span class="cnt">${count}</span>`;
      btn.onclick = () => {
        state.lensId = l.id;
        if (l.ids && !l.ids.includes(state.selectedId)) {
          state.selectedId = l.ids[0];
        }
        renderAll();
      };
      lensStripEl.appendChild(btn);
    });

    if (d.hasEcoFilter) {
      ecoSwitchEl.style.display = 'inline-flex';
      ecoSwitchEl.querySelectorAll('.eco-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.eco === state.eco);
      });
    } else {
      ecoSwitchEl.style.display = 'none';
      state.eco = 'both';
    }
  }

  // Rendering: Left Blueprint Canvas
  function renderCanvas() {
    const d = getDomain();
    const activeLens = d.lenses.find(l => l.id === state.lensId) || d.lenses[0];
    const lensSet = activeLens.ids ? new Set(activeLens.ids) : null;
    const selectedNode = NODE_BY_KEY[`${d.id}/${state.selectedId}`];

    // Compute directly linked nodes within the same domain
    const sameDomainLinked = new Set();
    if (selectedNode && selectedNode.links) {
      selectedNode.links.forEach(ref => {
        const target = resolveLink(d.id, ref);
        if (target && target.domainId === d.id && target.id !== selectedNode.id) {
          sameDomainLinked.add(target.id);
        }
      });
    }

    canvasEl.className = 'canvas' +
      (state.eco === 'nv' ? ' eco-nv-only' : '') +
      (state.eco === 'hw' ? ' eco-hw-only' : '');

    const legendHtml = d.hasEcoFilter
      ? `<div class="legend-inline">
           <span class="led-item"><span class="led led-nv"></span>CUDA</span>
           <span class="led-item"><span class="led led-hw"></span>ASCEND CANN</span>
           <span class="led-item"><span class="led led-cross"></span>CLOUD / K8S / DISK / DB / SRE</span>
           <span class="led-item"><span class="led led-accent"></span>CORE / SELECTED</span>
         </div>`
      : `<div class="legend-inline">
           <span class="led-item"><span class="led led-cross"></span>CLOUD / STORAGE / DB / SRE CROSS</span>
           <span class="led-item"><span class="led led-accent"></span>DOMAIN MODULE</span>
         </div>`;

    let html = `
      <div class="domain-banner">
        <div>
          <div class="banner-eyebrow">SECTOR ${d.num} · ${d.layersLabel} ARCHITECTURE BLUEPRINT</div>
          <h1 class="banner-title">${d.title}</h1>
          <p class="banner-sub">${d.subtitle}</p>
        </div>
        ${legendHtml}
      </div>
      <div class="stack-blueprint" id="stackBlueprint"></div>
    `;
    canvasEl.innerHTML = html;

    const stackEl = document.getElementById('stackBlueprint');
    d.layers.forEach(layer => {
      const rail = document.createElement('section');
      rail.className = 'layer-rail';
      rail.innerHTML = `
        <div class="layer-axis">
          <div class="layer-code">${layer.id}</div>
          <div class="layer-title">${layer.name}</div>
          <div class="layer-caption">${layer.desc}</div>
        </div>
      `;

      const grid = document.createElement('div');
      grid.className = 'module-grid';

      layer.nodes.forEach(node => {
        const tile = document.createElement('article');
        tile.className = 'mod-tile';
        tile.dataset.id = node.id;
        tile.dataset.eco = node.eco || 'cn';
        tile.dataset.cross = node.cross ? 'true' : 'false';

        if (node.id === state.selectedId) {
          tile.classList.add('selected');
        } else if (sameDomainLinked.has(node.id)) {
          tile.classList.add('linked-rel');
        }

        if (lensSet) {
          if (lensSet.has(node.id)) {
            tile.classList.add('lens-hit');
            tile.dataset.lensAccent = activeLens.accent || 'indigo';
          } else {
            tile.classList.add('dimmed');
          }
        }

        tile.innerHTML = `
          <div class="mod-head">
            <div class="mod-name">${node.title}</div>
            <span class="mod-tag"><span class="led ${getLedClass(node)}"></span>${node.tag}</span>
          </div>
          <div class="mod-desc">${node.sub}</div>
          <div class="repo-row">${node.repos.map(r => `<span class="repo-chip">${r}</span>`).join('')}</div>
        `;

        tile.onclick = () => {
          state.selectedId = node.id;
          syncHash();
          renderCanvas();
          renderInspector();
          if (window.innerWidth <= 1080) openDrawer();
        };

        grid.appendChild(tile);
      });

      rail.appendChild(grid);
      stackEl.appendChild(rail);
    });
  }

  // Rendering: Right Sticky Inspector
  function renderInspector() {
    const d = getDomain();
    const node = NODE_BY_KEY[`${d.id}/${state.selectedId}`] || getDomainNodes(d)[0];
    if (!node) return;

    const relLinks = (node.links || [])
      .map(ref => resolveLink(d.id, ref))
      .filter(Boolean);

    inspectorEl.innerHTML = `
      <div class="ins-top">
        <div class="ins-crumb-row">
          <span class="ins-crumb">${node.domainNum} ${node.domainShort} / ${node.layerId} · ${node.layerName}</span>
          <div style="display:flex;gap:6px;align-items:center;">
            <button type="button" class="ins-copy-btn" id="copyLinkBtn">Copy URL</button>
            <button type="button" class="drawer-close" id="drawerCloseBtn">ESC</button>
          </div>
        </div>
        <h2 class="ins-title">${node.title}</h2>
        <p class="ins-subtitle">${node.sub}</p>
      </div>

      <div class="ins-section">
        <div class="ins-sec-label">01 // Architecture & Mechanism</div>
        <p class="ins-body">${node.detail.core}</p>
      </div>

      <div class="ins-section">
        <div class="ins-sec-label">02 // Stack & Ecosystem Matrix</div>
        <p class="ins-body">${node.detail.pair}</p>
        <div class="repo-row">${node.repos.map(r => `<span class="repo-chip">${r}</span>`).join('')}</div>
      </div>

      <div class="ins-section">
        <div class="ins-sec-label">03 // Key Engineering Telemetry (KPIs)</div>
        <ul class="kpi-list">
          ${node.detail.kpi.map(k => `<li>${k}</li>`).join('')}
        </ul>
      </div>

      <div class="ins-section">
        <div class="ins-sec-label">04 // Production Pitfalls & Cross-Domain Notes</div>
        <div class="pitfall-box">${node.detail.pitfall}</div>
      </div>

      ${relLinks.length ? `
      <div class="ins-section">
        <div class="ins-sec-label">05 // Connected Nodes (Jump Graph)</div>
        <div class="rel-links" id="relLinksBox"></div>
      </div>` : ''}
    `;

    const copyBtn = document.getElementById('copyLinkBtn');
    if (copyBtn) {
      copyBtn.onclick = () => {
        const url = `${location.origin}${location.pathname}#${node.fullKey}`;
        navigator.clipboard?.writeText(url).catch(() => {});
        copyBtn.textContent = 'Copied ✓';
        setTimeout(() => { copyBtn.textContent = 'Copy URL'; }, 1400);
      };
    }

    const closeBtn = document.getElementById('drawerCloseBtn');
    if (closeBtn) closeBtn.onclick = closeDrawer;

    const relBox = document.getElementById('relLinksBox');
    if (relBox) {
      relLinks.forEach(target => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rel-link-btn';
        const isCrossDom = target.domainId !== node.domainId;
        btn.innerHTML = `<span class="rel-dom">${isCrossDom ? `${target.domainShort}·` : ''}${target.layerId}</span><span>${target.title}</span>`;
        btn.onclick = () => jumpToNode(target.domainId, target.id);
        relBox.appendChild(btn);
      });
    }
  }

  function renderAll() {
    renderDomainNav();
    renderSubbar();
    renderCanvas();
    renderInspector();
    syncHash();
  }

  function switchDomain(domainId, nodeId) {
    if (!DOMAIN_BY_ID[domainId]) return;
    state.domainId = domainId;
    state.lensId = 'all';
    state.selectedId = (nodeId && NODE_BY_KEY[`${domainId}/${nodeId}`]) ? nodeId : DOMAIN_BY_ID[domainId].defaultNode;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function jumpToNode(domainId, nodeId) {
    const changedDomain = state.domainId !== domainId;
    state.domainId = domainId;
    if (changedDomain) state.lensId = 'all';
    state.selectedId = nodeId;
    renderAll();
    requestAnimationFrame(() => {
      const tile = canvasEl.querySelector(`.mod-tile[data-id="${nodeId}"]`);
      if (tile) tile.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Mobile Drawer controls
  function openDrawer() {
    inspectorEl.classList.add('drawer-open');
    drawerBackdropEl.classList.add('open');
  }
  function closeDrawer() {
    inspectorEl.classList.remove('drawer-open');
    drawerBackdropEl.classList.remove('open');
  }
  drawerBackdropEl.onclick = closeDrawer;

  // Theme toggle (Default: Obsidian Dark; Toggleable to Warm Editorial Light)
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ai-atlas-theme', theme);
    themeBtnEl.textContent = theme === 'light' ? 'DARK [T]' : 'PAPER [T]';
  }
  themeBtnEl.onclick = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
  };

  // Ecosystem switch
  ecoSwitchEl.querySelectorAll('.eco-btn').forEach(b => {
    b.onclick = () => {
      state.eco = b.dataset.eco;
      renderSubbar();
      renderCanvas();
    };
  });

  // Global Command Palette (Cmd/Ctrl+K or /)
  function openCmd() {
    state.cmdOpen = true;
    cmdBackdropEl.classList.add('open');
    cmdInputEl.value = '';
    updateCmdResults('');
    setTimeout(() => cmdInputEl.focus(), 10);
  }
  function closeCmd() {
    state.cmdOpen = false;
    cmdBackdropEl.classList.remove('open');
  }
  function updateCmdResults(query) {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/) : [];
    state.cmdMatches = tokens.length
      ? ALL_NODES.filter(n => tokens.every(t => n.searchBlob.includes(t))).slice(0, 18)
      : ALL_NODES.slice(0, 12);
    state.cmdIndex = 0;
    renderCmdList();
  }
  function renderCmdList() {
    if (!state.cmdMatches.length) {
      cmdResultsEl.innerHTML = `<div class="cmd-empty">No modules or repos matched "${cmdInputEl.value}"</div>`;
      return;
    }
    cmdResultsEl.innerHTML = '';
    state.cmdMatches.forEach((n, i) => {
      const row = document.createElement('div');
      row.className = 'cmd-item' + (i === state.cmdIndex ? ' active' : '');
      row.innerHTML = `
        <div class="cmd-item-main">
          <div class="cmd-item-title">${n.title}</div>
          <div class="cmd-item-sub">${n.repos.join(' · ')}</div>
        </div>
        <span class="cmd-item-meta">${n.domainShort} / ${n.layerId}</span>
      `;
      row.onclick = () => {
        closeCmd();
        jumpToNode(n.domainId, n.id);
      };
      cmdResultsEl.appendChild(row);
    });
  }

  cmdTriggerEl.onclick = openCmd;
  cmdBackdropEl.onclick = e => { if (e.target === cmdBackdropEl) closeCmd(); };
  cmdInputEl.oninput = e => updateCmdResults(e.target.value);

  // Keyboard Ergonomics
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
      closeDrawer();
      if (state.lensId !== 'all') { state.lensId = 'all'; renderAll(); }
    } else if (e.key.toLowerCase() === 't') {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
    } else if (e.key >= '1' && e.key <= '6') {
      const idx = Number(e.key) - 1;
      if (DOMAINS[idx]) switchDomain(DOMAINS[idx].id);
    } else if (e.key === 'j' || e.key === 'k') {
      const nodes = getDomainNodes(getDomain());
      const curIdx = nodes.findIndex(n => n.id === state.selectedId);
      const nextIdx = e.key === 'j'
        ? (curIdx + 1) % nodes.length
        : (curIdx - 1 + nodes.length) % nodes.length;
      if (nodes[nextIdx]) jumpToNode(state.domainId, nodes[nextIdx].id);
    }
  });

  window.addEventListener('hashchange', () => {
    parseHash();
    renderAll();
  });

  // Init
  const savedTheme = localStorage.getItem('ai-atlas-theme') || 'dark';
  applyTheme(savedTheme);
  parseHash();
  renderAll();
})();
