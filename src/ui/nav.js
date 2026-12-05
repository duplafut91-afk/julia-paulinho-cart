// Navegação de menus por controle/teclado/mouse (navegação espacial)
export class Navigator {
  constructor(input, audio) {
    this.input = input; this.audio = audio;
    this.root = null; this.items = []; this.focused = null;
    this.onBack = null;
    this.locked = false;
  }

  setRoot(root, { onBack = null, focus = null } = {}) {
    this.root = root;
    this.onBack = onBack;
    if (this.focused) this.focused.classList.remove('focus');
    this.focused = null;
    if (!root) { this.items = []; this.input.consumeAll(); return; }
    this.refresh();
    const first = focus ? root.querySelector(focus) : root.querySelector('[data-autofocus]') || this.items[0];
    this.focus(first, false);
    this.input.consumeAll();
  }

  refresh() {
    if (!this.root) { this.items = []; return; }
    this.items = Array.from(this.root.querySelectorAll('.focusable')).filter((el) => el.offsetParent !== null && !el.disabled);
    for (const el of this.items) {
      if (el._navBound) continue;
      el._navBound = true;
      el.addEventListener('mouseenter', () => this.focus(el, false));
    }
    if (this.focused && !this.items.includes(this.focused)) this.focus(this.items[0], false);
  }

  focus(el, sound = true) {
    if (!el) return;
    if (this.focused) this.focused.classList.remove('focus');
    this.focused = el;
    el.classList.add('focus');
    el.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    if (sound) this.audio.sfx('menuMove');
    if (el._onFocus) el._onFocus();
  }

  move(dx, dy) {
    const cur = this.focused;
    if (!cur) { this.focus(this.items[0]); return; }
    const r = cur.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let best = null, bs = Infinity;
    for (const el of this.items) {
      if (el === cur) continue;
      const q = el.getBoundingClientRect();
      const x = q.left + q.width / 2, y = q.top + q.height / 2;
      const vx = x - cx, vy = y - cy;
      const along = vx * dx + vy * dy;
      if (along <= 4) continue;
      const ortho = Math.abs(vx * dy - vy * dx);
      const score = along + ortho * 2.5;
      if (score < bs) { bs = score; best = el; }
    }
    if (best) this.focus(best);
  }

  update() {
    if (!this.root || this.locked) return;
    const inp = this.input;
    const f = this.focused;
    const isOpt = f && f.dataset.kind === 'opt';
    if (inp.repeat('menuUp')) this.move(0, -1);
    else if (inp.repeat('menuDown')) this.move(0, 1);
    else if (inp.repeat('menuLeft')) { if (isOpt) { f._change(-1); this.audio.sfx('menuMove'); } else this.move(-1, 0); }
    else if (inp.repeat('menuRight')) { if (isOpt) { f._change(1); this.audio.sfx('menuMove'); } else this.move(1, 0); }
    if (inp.justPressed('confirm') && f) {
      inp.consume('confirm');
      if (isOpt) { f._change(1); this.audio.sfx('menuMove'); } else { this.audio.sfx('menuSelect'); f.click(); }
    } else if (inp.justPressed('back') && this.onBack) {
      inp.consume('back');
      this.audio.sfx('menuBack');
      this.onBack();
    }
  }
}

// ---------- fábrica de elementos ----------
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v !== false && v !== null && v !== undefined) el.setAttribute(k, v);
  }
  for (const c of children.flat()) if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
}

export function button(label, onClick, { cls = '', sub = null, autofocus = false } = {}) {
  const b = h('button', { class: `btn focusable ${cls}`, 'data-autofocus': autofocus ? '1' : null }, h('span', {}, label, sub ? h('small', {}, sub) : null));
  b.addEventListener('click', onClick);
  return b;
}

// Opção ajustável com ←/→ (lista de valores ou slider)
export function option(label, { get, set, values = null, format = null, min = 0, max = 1, step = 0.1, slider = false }) {
  const val = h('span', { class: 'val' });
  const el = h('div', { class: 'opt focusable', 'data-kind': 'opt' }, h('span', {}, label), val);
  const render = () => {
    const v = get();
    if (slider) {
      const frac = (v - min) / (max - min);
      val.innerHTML = `<span class="arrow">◀</span><span class="slider"><i style="width:${Math.round(frac * 100)}%"></i></span><span>${format ? format(v) : Math.round(frac * 100) + '%'}</span><span class="arrow">▶</span>`;
    } else {
      val.innerHTML = `<span class="arrow">◀</span><span>${format ? format(v) : v}</span><span class="arrow">▶</span>`;
    }
  };
  el._change = (dir) => {
    const v = get();
    if (values) {
      const i = values.indexOf(v);
      set(values[(i + dir + values.length) % values.length]);
    } else {
      set(Math.round(Math.min(max, Math.max(min, v + dir * step)) * 1000) / 1000);
    }
    render();
  };
  el.addEventListener('click', (e) => {
    // clique na metade esquerda do valor diminui; na direita aumenta
    const r = val.getBoundingClientRect();
    el._change(e.clientX < r.left + r.width / 2 ? -1 : 1);
  });
  el.addEventListener('contextmenu', (e) => { e.preventDefault(); el._change(-1); });
  el._render = render;
  render();
  return el;
}
