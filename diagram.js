(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PortfolioDiagram = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const KINDS = {
    ai: { label: 'AI Core', fill: '#5c1737', stroke: '#e8b4c0', text: '#fdf7f8', badge: '#c26c83' },
    data: { label: 'Data', fill: '#2e0a1b', stroke: '#d78ea0', text: '#faedf0', badge: '#8c2d56' },
    svc: { label: 'Service', fill: '#380f21', stroke: '#f5d9df', text: '#ffffff', badge: '#6b2041' },
    watch: { label: 'Monitoring', fill: '#1a050e', stroke: '#34d399', text: '#ecfdf5', badge: '#059669' },
  };

  const EDGE_STYLES = {
    f: { label: 'Flow', dash: '', twoWay: false, stroke: '#e8b4c0' },
    c: { label: 'Control', dash: '6 4', twoWay: false, stroke: '#d78ea0' },
    b: { label: 'Bidirectional', dash: '', twoWay: true, stroke: '#f5d9df' },
  };

  const NODE_W = 148;
  const NODE_H = 56;
  const PAD_X = 36;
  const PAD_Y = 32;
  const GAP_X = 68;
  const GAP_Y = 34;

  function rankNodes(nodes, edges) {
    const ids = nodes.map((n) => n.id);
    const inDeg = new Map(ids.map((id) => [id, 0]));
    const adj = new Map(ids.map((id) => [id, []]));

    for (const e of edges || []) {
      if (!adj.has(e.from) || !inDeg.has(e.to) || e.from === e.to) continue;
      adj.get(e.from).push(e.to);
      inDeg.set(e.to, inDeg.get(e.to) + 1);
    }

    const rank = new Map(ids.map((id) => [id, 0]));
    const queue = ids.filter((id) => inDeg.get(id) === 0);
    const visited = new Set();

    while (queue.length) {
      const u = queue.shift();
      visited.add(u);
      const rU = rank.get(u);
      for (const v of adj.get(u)) {
        if (rank.get(v) < rU + 1) rank.set(v, rU + 1);
        inDeg.set(v, inDeg.get(v) - 1);
        if (inDeg.get(v) === 0) queue.push(v);
      }
    }

    // Fallback for any cycle members
    let fallbackRank = 0;
    for (const id of ids) {
      if (!visited.has(id)) {
        rank.set(id, fallbackRank);
        fallbackRank = (fallbackRank + 1) % Math.max(1, ids.length);
      }
    }

    const layers = new Map();
    for (const n of nodes) {
      const r = rank.get(n.id) || 0;
      if (!layers.has(r)) layers.set(r, []);
      layers.get(r).push(n);
    }

    // Simple neighbor-barycenter ordering across layers
    const maxRank = Math.max(0, ...layers.keys());
    const preds = new Map(ids.map((id) => [id, []]));
    for (const e of edges || []) {
      if (preds.has(e.to)) preds.get(e.to).push(e.from);
    }

    const orderIndex = new Map();
    const firstLayer = layers.get(0) || [];
    firstLayer.forEach((n, idx) => orderIndex.set(n.id, idx));

    for (let r = 1; r <= maxRank; r++) {
      const layer = layers.get(r) || [];
      layer.sort((a, b) => {
        const pa = preds.get(a.id).map((id) => orderIndex.get(id)).filter((v) => v !== undefined);
        const pb = preds.get(b.id).map((id) => orderIndex.get(id)).filter((v) => v !== undefined);
        const ba = pa.length ? pa.reduce((s, v) => s + v, 0) / pa.length : 0;
        const bb = pb.length ? pb.reduce((s, v) => s + v, 0) / pb.length : 0;
        return ba - bb;
      });
      layer.forEach((n, idx) => orderIndex.set(n.id, idx));
    }

    return { rank, layers, maxRank };
  }

  function computeLayout(diagram) {
    const nodes = Array.isArray(diagram?.nodes) ? diagram.nodes : [];
    const edges = Array.isArray(diagram?.edges) ? diagram.edges : [];
    const mode = diagram?.mode === 'spec' ? 'spec' : 'auto';
    const direction = diagram?.direction === 'TB' ? 'TB' : 'LR';

    const positions = new Map();
    const { layers, maxRank } = rankNodes(nodes, edges);

    // Compute auto positions first (also used as fallback for spec nodes missing x/y)
    for (let r = 0; r <= maxRank; r++) {
      const layer = layers.get(r) || [];
      layer.forEach((n, idx) => {
        const autoX =
          direction === 'LR'
            ? PAD_X + r * (NODE_W + GAP_X)
            : PAD_X + idx * (NODE_W + GAP_X);
        const autoY =
          direction === 'LR'
            ? PAD_Y + idx * (NODE_H + GAP_Y)
            : PAD_Y + r * (NODE_H + GAP_Y);

        const x = mode === 'spec' && Number.isFinite(Number(n.x)) ? Number(n.x) : autoX;
        const y = mode === 'spec' && Number.isFinite(Number(n.y)) ? Number(n.y) : autoY;
        positions.set(n.id, { x, y, w: NODE_W, h: NODE_H });
      });
    }

    let maxX = 480;
    let maxY = 220;
    for (const pos of positions.values()) {
      if (pos.x + pos.w + PAD_X > maxX) maxX = pos.x + pos.w + PAD_X;
      if (pos.y + pos.h + PAD_Y > maxY) maxY = pos.y + pos.h + PAD_Y;
    }

    return {
      mode,
      direction,
      width: Math.ceil(maxX),
      height: Math.ceil(maxY),
      positions,
    };
  }

  function pathFor(fromPos, toPos, direction) {
    if (!fromPos || !toPos) return { d: '', mx: 0, my: 0 };

    let x1, y1, x2, y2, cx1, cy1, cx2, cy2;
    if (direction === 'TB') {
      x1 = fromPos.x + fromPos.w / 2;
      y1 = fromPos.y + fromPos.h;
      x2 = toPos.x + toPos.w / 2;
      y2 = toPos.y;
      const dy = Math.max(36, Math.abs(y2 - y1) * 0.55);
      cx1 = x1;
      cy1 = y1 + (y2 >= y1 ? dy : -dy);
      cx2 = x2;
      cy2 = y2 - (y2 >= y1 ? dy : -dy);
    } else {
      const forward = toPos.x + toPos.w / 2 >= fromPos.x + fromPos.w / 2;
      x1 = forward ? fromPos.x + fromPos.w : fromPos.x;
      y1 = fromPos.y + fromPos.h / 2;
      x2 = forward ? toPos.x : toPos.x + toPos.w;
      y2 = toPos.y + toPos.h / 2;
      const dx = Math.max(40, Math.abs(x2 - x1) * 0.55);
      cx1 = x1 + (forward ? dx : -dx);
      cy1 = y1;
      cx2 = x2 - (forward ? dx : -dx);
      cy2 = y2;
    }

    const d = `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    return { d, mx, my };
  }

  function svgEl(doc, tag, attrs) {
    const el = doc.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) el.setAttribute(k, String(v));
      }
    }
    return el;
  }

  function renderSvg(doc, diagram, opts = {}) {
    const layout = computeLayout(diagram);
    const nodes = Array.isArray(diagram?.nodes) ? diagram.nodes : [];
    const edges = Array.isArray(diagram?.edges) ? diagram.edges : [];
    const interactive = Boolean(opts.interactive);

    const svg = svgEl(doc, 'svg', {
      viewBox: `0 0 ${layout.width} ${layout.height}`,
      width: '100%',
      height: 'auto',
      class: 'pd-svg',
      role: 'img',
      'aria-label': 'Architecture diagram',
    });

    // Defs for arrowheads
    const defs = svgEl(doc, 'defs');
    for (const [styleKey, meta] of Object.entries(EDGE_STYLES)) {
      const markerEnd = svgEl(doc, 'marker', {
        id: `pd-arrow-end-${styleKey}`,
        viewBox: '0 0 10 10',
        refX: '8.5',
        refY: '5',
        markerWidth: '6',
        markerHeight: '6',
        orient: 'auto-start-reverse',
      });
      markerEnd.appendChild(svgEl(doc, 'path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: meta.stroke }));
      defs.appendChild(markerEnd);
    }
    svg.appendChild(defs);

    const edgeLayer = svgEl(doc, 'g', { class: 'pd-edges' });
    const nodeLayer = svgEl(doc, 'g', { class: 'pd-nodes' });

    const edgeRefs = [];
    edges.forEach((edge, idx) => {
      const fromPos = layout.positions.get(edge.from);
      const toPos = layout.positions.get(edge.to);
      if (!fromPos || !toPos) return;

      const styleKey = EDGE_STYLES[edge.style] ? edge.style : 'f';
      const meta = EDGE_STYLES[styleKey];
      const { d, mx, my } = pathFor(fromPos, toPos, layout.direction);
      const pathId = `pd-edge-${idx}-${edge.from}-${edge.to}`.replace(/[^a-zA-Z0-9_-]/g, '_');

      const g = svgEl(doc, 'g', { class: 'pd-edge-group' });
      const path = svgEl(doc, 'path', {
        id: pathId,
        d,
        fill: 'none',
        stroke: meta.stroke,
        'stroke-width': '2',
        'stroke-dasharray': meta.dash || undefined,
        'marker-end': `url(#pd-arrow-end-${styleKey})`,
        'marker-start': meta.twoWay ? `url(#pd-arrow-end-${styleKey})` : undefined,
        opacity: '0.88',
      });
      g.appendChild(path);

      // Animated packet(s)
      const dot1 = svgEl(doc, 'circle', { r: '3', fill: '#ffffff' });
      const anim1 = svgEl(doc, 'animateMotion', { dur: '2.4s', repeatCount: 'indefinite', path: d });
      dot1.appendChild(anim1);
      g.appendChild(dot1);

      let dot2 = null;
      let anim2 = null;
      if (meta.twoWay) {
        dot2 = svgEl(doc, 'circle', { r: '2.5', fill: '#e8b4c0' });
        anim2 = svgEl(doc, 'animateMotion', {
          dur: '2.4s',
          repeatCount: 'indefinite',
          keyPoints: '1;0',
          keyTimes: '0;1',
          calcMode: 'linear',
          path: d,
        });
        dot2.appendChild(anim2);
        g.appendChild(dot2);
      }

      let labelEl = null;
      if (edge.label) {
        labelEl = svgEl(doc, 'text', {
          x: mx,
          y: my - 6,
          'text-anchor': 'middle',
          fill: '#f5d9df',
          'font-size': '10',
          'font-family': 'Inter, system-ui, sans-serif',
        });
        labelEl.textContent = edge.label;
        g.appendChild(labelEl);
      }

      edgeLayer.appendChild(g);
      edgeRefs.push({ edge, path, anim1, anim2, labelEl });
    });

    nodes.forEach((node) => {
      const pos = layout.positions.get(node.id);
      if (!pos) return;
      const kind = KINDS[node.kind] ? node.kind : 'svc';
      const theme = KINDS[kind];

      const g = svgEl(doc, 'g', {
        class: interactive ? 'pd-node pd-node-draggable' : 'pd-node',
        'data-node-id': node.id,
        transform: `translate(${pos.x}, ${pos.y})`,
        style: interactive ? 'cursor: grab' : undefined,
      });

      g.appendChild(
        svgEl(doc, 'rect', {
          x: 0,
          y: 0,
          width: pos.w,
          height: pos.h,
          rx: 12,
          fill: theme.fill,
          stroke: theme.stroke,
          'stroke-width': '1.75',
        })
      );

      // Kind pill
      g.appendChild(
        svgEl(doc, 'rect', {
          x: 8,
          y: 7,
          width: 48,
          height: 14,
          rx: 7,
          fill: theme.badge,
        })
      );
      const badgeText = svgEl(doc, 'text', {
        x: 32,
        y: 17,
        'text-anchor': 'middle',
        fill: '#ffffff',
        'font-size': '8.5',
        'font-weight': '700',
        'font-family': 'Inter, system-ui, sans-serif',
      });
      badgeText.textContent = theme.label.toUpperCase();
      g.appendChild(badgeText);

      const titleText = svgEl(doc, 'text', {
        x: 10,
        y: 37,
        fill: theme.text,
        'font-size': '12',
        'font-weight': '700',
        'font-family': 'Inter, system-ui, sans-serif',
      });
      titleText.textContent = String(node.label || node.id).slice(0, 20);
      g.appendChild(titleText);

      if (node.sub) {
        const subText = svgEl(doc, 'text', {
          x: 10,
          y: 49,
          fill: '#e8b4c0',
          'font-size': '9',
          'font-family': 'Inter, system-ui, sans-serif',
        });
        subText.textContent = String(node.sub).slice(0, 24);
        g.appendChild(subText);
      }

      if (interactive && typeof opts.onDragStart === 'function') {
        g.addEventListener('pointerdown', (ev) => {
          ev.preventDefault();
          opts.onDragStart(ev, node, g, layout, edgeRefs, svg);
        });
      }

      nodeLayer.appendChild(g);
    });

    svg.appendChild(edgeLayer);
    svg.appendChild(nodeLayer);
    return { svg, layout, edgeRefs };
  }

  return {
    KINDS,
    EDGE_STYLES,
    NODE_W,
    NODE_H,
    rankNodes,
    computeLayout,
    pathFor,
    renderSvg,
  };
});
