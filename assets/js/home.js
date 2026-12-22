/* Page data and behaviour. Prices, stock and dispatch dates are sample data copied from the live store on 22 Dec 2026. */
const U = 'https://www.keepandkind.com/products/';
const C = 'https://www.keepandkind.com/collections/';
const P = {
  mandarin: { n: 'Orange Mandarin Charm', p: 17.6, was: 22, h: 'orange-mandarin-charm-new', img: 'assets/img/k_mandarin.webp', w: 'bag' },
  miffy: { n: 'Miffy Fuzzy Keyring in Off White', p: 11.5, h: 'miffy-keyring-bag-charm-in-off-white', img: 'assets/img/k_miffy.webp', w: 'miffy' },
  snoopy: { n: 'Snoopy Fuzzy Lucky Bag Charm', p: 19.95, h: 'snoopy-fuzzy-lucky-keychain', img: 'assets/img/k_snoopy.webp', w: 'snoopy' },
  smile: { n: 'Smiley Keyring in Yellow Corduroy', p: 12.95, h: 'smiley-keyring-bag-charm-in-yellow-corduroy-bon-ton', img: 'assets/img/k_smileykey.webp', w: 'smiley' },
  heart: { n: 'Smiley Fuzzy Heart Keyring in Pink', p: 12.95, h: 'smiley-fuzzy-heart-keyring-bag-charm-in-pink-bon-ton', img: 'assets/img/k_heart.webp', w: 'smiley' },
  degas: { n: 'Miffy Crochet Charm, Degas Dress', p: 19.5, h: 'miffy-handmade-keyring-degas-dress', img: 'assets/img/k_degas.webp', w: 'miffy' },
  leopard: { n: 'Leopard Print Crescent Bag Charm', p: 15.2, was: 19, h: 'baggu-leopard-print-crescent-bag-charm', img: 'assets/img/k_leopard.webp', w: 'bag' },
  mug: { n: 'Snoopy + Peanuts Friends Forever Mug', p: 11.95, h: 'peanuts-friends-forever-mug-magpie', img: 'assets/img/k_mug.webp', w: 'snoopy' },
  lamp: { n: 'Smiley Bundle of Light Lamp', p: 25, h: 'smiley-bundle-of-light-lamp-in-og-yellow-mr-maria', img: 'assets/img/k_lamp.webp', w: 'smiley', brand: 'Mr Maria' },
  umbrella: { n: 'Smiley Umbrella', p: 29.99, h: 'smiley-umbrella-suck-uk', img: 'assets/img/k_umbrella.webp', w: 'smiley' },
  snooplamp: { n: 'Snoopy First Light Lamp', p: 69, h: 'snoopy-first-light-lamp-mr-maria', img: 'assets/img/k_snooplamp.webp', w: 'snoopy' },
  miffylamp: { n: 'Miffy First Light Lamp', p: 69, h: 'miffy-first-light-lamp-mr-maria', img: 'assets/img/k_miffylamp.webp', w: 'miffy' },
  zips: { n: 'Metallic Set of 3 Zip Pockets', p: 19, h: 'metallic-zip-pockets-loqi', img: 'assets/img/k_zips.webp', w: 'bag', brand: 'LOQI' },
  polka: { n: 'Silver Metallic Polka Dot Standard BAGGU', p: 18, h: 'silver-metallic-polka-dot-standard-baggu', img: 'assets/img/k_polka.webp', w: 'bag', brand: 'BAGGU' },
  lowly: { n: 'Richard Scarry Lowly Worm Tote Bag', p: 19.95, h: 'richard-scarry-lowly-worm-tote-bag-magpie', img: 'assets/img/k_lowly.webp', w: 'bag', ar: '493 / 672', ax: '68%', ay: '35%' },
  bianca: { n: 'Burgundy Corduroy Bianca Hobo Bag', p: 63, h: 'burgundy-corduroy-bianca-hobo-bag-hindbag', img: 'assets/img/k_bianca.webp', w: 'bag', brand: 'hindbag', ar: '608 / 672', ax: '89%', ay: '24%' },
  daisy: { n: 'Night Daisy Shopper Tote Bag', p: 75, h: 'night-daisy-shopper-tote-bag-wouf', img: 'assets/img/k_daisy.webp', w: 'bag', brand: 'WOUF', ar: '589 / 672', ax: '65%', ay: '44%' },
  studs: { n: 'Studs Nylon Bowler Bag', p: 53, h: 'studs-nylon-bowler-bag-baggu', img: 'assets/img/k_studs.webp', w: 'bag', brand: 'BAGGU', ar: '442 / 672', ax: '73%', ay: '58%' },
  rosa: { n: 'Black Corduroy Rosa Shoulder Bag', p: 52, h: 'black-corduroy-rosa-shoulder-bag-hindbag', img: 'assets/img/k_rosa.webp', w: 'bag', brand: 'hindbag', ar: '434 / 672', ax: '83%', ay: '45%' },
  coffee: { n: 'Coffee Everyday Cloud Bag', p: 62, h: 'coffee-everyday-cloud-bag-baggu-fa26', img: 'assets/img/k_coffee.webp', w: 'bag', brand: 'BAGGU', ar: '439 / 672', ax: '73%', ay: '50%' }
};
const HANG = [
  ['snoopy', '3%', '9%', '9cqw', 0.05], ['daisy', '14%', '14.5%', '3.4cqw', 0.2], ['mandarin', '30.5%', '9.5%', '11cqw', 0.1], ['lowly', '41.5%', '12%', '2.5cqw', 0.3],
  ['miffy', '55.5%', '7.5%', '9.5cqw', 0.15], ['bianca', '64.5%', '14%', '4.5cqw', 0.35], ['heart', '80%', '8.5%', '7.5cqw', 0.22], ['smile', '90%', '8.5%', '3cqw', 0.4]
];
const PHONE = { snoopy: ['1%', '26%', '64px'], daisy: ['23%', '41%', '28px'], mandarin: ['58%', '23%', '142px'], miffy: ['78%', '21%', '36px'] };
const gbp = (n) => '£' + n.toFixed(2);
const WANT = 60;

class HomePage extends TemplateComponent {
  constructor(props) {
    super(props);
    this.state = { bag: 'coffee', charm: 'mandarin', flip: 0, budget: '20', who: 'all', look: 2, ch: 1, cart: {}, open: false, menu: false, paused: false, email: '', emailMsg: '', emailBad: false, now: Date.now() };
    this.R = {};
    this.refFns = {};
    for (const k of ['root', 'rail', 'bagBtn', 'drawer', 'closeBtn', 'flyer']) this.refFns[k] = (el) => { this.R[k] = el; };
  }
  componentDidMount() {
    this.mm = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.clock = setInterval(() => this.setState({ now: Date.now() }), 20000);
    this.startSwing();
  }
  componentWillUnmount() {
    clearInterval(this.clock); cancelAnimationFrame(this.raf); this.off && this.off();
  }
  /* every hanging product is a small pendulum: the pointer pushes it, a drag lets you swing it */
  startSwing() {
    const rail = this.R.rail; if (!rail) return;
    const hero = rail.parentElement; const S = {}; let last = 0, px = null, py = 0, held = null, moved = 0;
    const els = () => [...rail.querySelectorAll('[data-hang]')];
    const step = (t) => {
      const dt = Math.min(0.032, (t - last) / 1000 || 0.016); last = t; let live = false;
      for (const el of els()) {
        const s = S[el.dataset.hang] || (S[el.dataset.hang] = { a: 0, v: 0 });
        if (held === el) { live = true; continue; }
        s.v += (-26 * Math.sin(s.a) - 1.15 * s.v) * dt; s.a += s.v * dt;
        if (Math.abs(s.a) + Math.abs(s.v) > 0.003) live = true; else { s.a = 0; s.v = 0; }
        el.style.transform = 'rotate(' + s.a.toFixed(4) + 'rad)';
      }
      this.raf = live ? requestAnimationFrame(step) : 0;
    };
    const kick = () => { if (!this.raf && !this.mm.matches) { last = performance.now(); this.raf = requestAnimationFrame(step); } };
    const move = (e) => {
      const dx = px === null ? 0 : e.clientX - px; px = e.clientX; py = e.clientY;
      if (this.mm.matches) return;
      if (held) {
        const r = rail.getBoundingClientRect(), cx = r.left + held.offsetLeft + held.offsetWidth / 2; moved += Math.abs(dx);
        const s = S[held.dataset.hang]; const a = Math.max(-1.1, Math.min(1.1, -Math.atan2(px - cx - held._g, Math.max(40, py - r.top))));
        s.v = Math.max(-6, Math.min(6, (a - s.a) * 30)); s.a = a; held.style.transform = 'rotate(' + a + 'rad)'; return;
      }
      if (e.pointerType === 'touch') return;
      for (const el of els()) { const r = el.getBoundingClientRect(); if (px > r.left && px < r.right && py < r.bottom) { const s = S[el.dataset.hang] || (S[el.dataset.hang] = { a: 0, v: 0 }); s.v -= Math.max(-0.5, Math.min(0.5, dx * 0.022)); } }
      kick();
    };
    const down = (e) => { const el = e.target.closest('[data-hang]'); if (!el || this.mm.matches) return; held = el; moved = 0; px = e.clientX; const r = rail.getBoundingClientRect(); held._g = e.clientX - (r.left + el.offsetLeft + el.offsetWidth / 2); S[el.dataset.hang] = S[el.dataset.hang] || { a: 0, v: 0 }; kick(); };
    const up = () => { held = null; };
    const click = (e) => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } moved = 0; };
    hero.addEventListener('pointermove', move); hero.addEventListener('pointerdown', down); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); rail.addEventListener('click', click, true);
    const calm = () => { if (this.mm.matches) { cancelAnimationFrame(this.raf); this.raf = 0; els().forEach((el) => { el.style.transform = ''; }); } };
    this.mm.addEventListener('change', calm);
    const t = setTimeout(() => { els().forEach((el, i) => { S[el.dataset.hang] = { a: 0, v: (i % 2 ? -1 : 1) * (1.1 + (i % 3) * 0.35) }; }); kick(); }, 420);
    this.off = () => { clearTimeout(t); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); rail.removeEventListener('click', click, true); this.mm.removeEventListener('change', calm); };
  }
  put(ids, e) {
    const from = e.currentTarget.getBoundingClientRect(); const to = this.R.bagBtn.getBoundingClientRect(); const f = this.R.flyer;
    this.returnTo = e.currentTarget;
    this.setState((s) => { const cart = { ...s.cart }; ids.forEach((id) => { cart[id] = (cart[id] || 0) + 1; }); return { cart }; });
    if (this.mm.matches || !f.animate) { this.show(); return; }
    f.src = P[ids[ids.length - 1]].img;
    const x0 = from.left + from.width / 2 - 55, y0 = from.top - 70, x1 = to.left + to.width / 2 - 55, y1 = Math.max(-40, to.top + to.height / 2 - 55);
    f.animate([{ transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(.5)', opacity: 0 }, { transform: 'translate(' + x0 + 'px,' + (y0 - 46) + 'px) scale(1.1) rotate(-8deg)', opacity: 1, offset: 0.25 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(.22) rotate(40deg)', opacity: 1 }], { duration: 680, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => this.show();
  }
  show() { this.setState({ open: true }); setTimeout(() => this.R.closeBtn && this.R.closeBtn.focus({ preventScroll: true }), 60); }
  hide() { this.setState({ open: false }); const b = this.returnTo || this.R.bagBtn; if (b) b.focus({ preventScroll: true }); this.returnTo = null; }
  dispatch() {
    const london = (ms) => { const o = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(ms)).forEach((p) => { o[p.type] = p.value; }); return o; };
    const closed = ['2026-12-25', '2026-12-28', '2027-01-01'];
    const works = (o) => !/^S/.test(o.weekday) && !closed.includes(o.year + '-' + o.month + '-' + o.day);
    const o = london(this.state.now); const left = 14 * 60 - (+o.hour * 60 + +o.minute);
    if (works(o) && left > 0) return 'Order in the next ' + (left >= 60 ? Math.floor(left / 60) + 'h ' : '') + (left % 60) + 'm for same-day dispatch';
    for (let i = 1; i < 9; i++) { const d = london(this.state.now + i * 864e5); if (works(d)) return 'Order now for dispatch on ' + d.weekday; }
    return 'Same-day dispatch before 2pm, Mon to Fri';
  }
  renderVals() {
    const s = this.state; const deco = (id) => { const p = P[id]; return { id, name: p.n, img: p.img, url: U + p.h, brand: p.brand, priceText: gbp(p.p), wasText: p.was ? gbp(p.was) : '', addLabel: 'Add ' + p.n + ' to bag', add: (e) => this.put([id], e) }; };
    const ids = Object.keys(s.cart).filter((id) => s.cart[id]); const sub = ids.reduce((t, id) => t + P[id].p * s.cart[id], 0); const pair = P[s.bag].p + P[s.charm].p;
    const pick = (key, id) => () => this.setState((q) => ({ [key]: id, flip: q.flip + 1 }));
    const order = ['mug', 'miffy', 'polka', 'smile', 'mandarin', 'degas', 'snoopy', 'heart', 'leopard', 'zips', 'lamp', 'umbrella', 'lowly', 'studs', 'miffylamp', 'snooplamp', 'bianca', 'rosa', 'coffee', 'daisy'];
    const found = order.filter((id) => P[id].p < +s.budget && (s.who === 'all' || P[id].w === s.who)).slice(0, 6);
    const looks = [['rosa', 'assets/img/l_rosa.webp', '55%', '60%', 'Woman wearing the Black Corduroy Rosa Shoulder Bag across her body'], ['coffee', 'assets/img/l_coffee.webp', '32%', '62%', 'Coffee Everyday Cloud Bag carried on the shoulder'], ['daisy', 'assets/img/l_daisy.webp', '50%', '58%', 'Night Daisy Shopper Tote Bag worn with a yellow cardigan']];
    const chars = [['Snoopy', '#C43C2D', '#FFFDF9', P.snooplamp.img, 'snoopy-peanuts'], ['Miffy', '#F86C2F', '#3D0100', P.miffylamp.img, 'miffy'], ['Smiley', '#FFC62B', '#3D0100', P.lamp.img, 'smiley-faces-happy-places'], ['Moomin', '#9CC3E4', '#6D0201', 'assets/img/k_moomin.webp', 'moomin'], ['Richard Scarry', '#BDBEF6', '#3D0100', P.lowly.img, 'richard-scarrys-busy-town']];
    const fresh = [['studs', 'assets/img/p_studs.webp', 'assets/img/p_studs2.webp', '5.0 (21)'], ['bianca', 'assets/img/p_bianca.webp', 'assets/img/p_bianca2.webp', ''], ['lamp', 'assets/img/p_lamp.webp', 'assets/img/p_lamp2.webp', ''], ['polka', 'assets/img/p_polka.webp', 'assets/img/p_polka2.webp', '5.0 (38)'], ['zips', 'assets/img/p_zips.webp', 'assets/img/p_zips2.webp', '4.5 (2)']];
    const names = [['BAGGU', 'baggu'], ['hindbag', 'hindbag'], ['LOQI', 'loqi'], ['WOUF', 'wouf'], ['Mr Maria', 'mr-maria'], ['Magpie', 'magpie'], ['Pachamama', 'pachamama'], ['SUCK UK', 'suck-uk'], ['Cotton Clara', 'cotton-clara'], ['Gaston Luga', 'gaston-luga'], ['A.Kjærbede', 'a-kjaerbede-sunglasses'], ['My Doris', 'my-doris-bags-accessories']];
    const need = WANT - sub;
    return {
      ...this.refFns,
      openCls: s.open ? 'open' : '', menuCls: s.menu ? 'on' : '', menuOpen: s.menu, toggleMenu: () => this.setState({ menu: !s.menu }),
      openBag: () => { this.returnTo = this.R.bagBtn; this.show(); }, closeBag: () => this.hide(),
      bagKey: (e) => { if (e.key === 'Escape') { this.hide(); return; } if (e.key !== 'Tab') return; const f = [...this.R.drawer.querySelectorAll('a[href],button')]; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } },
      dispatchShort: this.dispatch(),
      hangs: HANG.map(([id, x, w, len, d]) => { const m = PHONE[id]; const q = m || [x, w, len]; return { ...deco(id), cls: m ? '' : 'dsk', x, w, len, mx: q[0], mw: q[1], ml: q[2], delay: d + 's', label: P[id].n + ', ' + gbp(P[id].p) }; }),
      bags: ['coffee', 'daisy', 'bianca', 'studs', 'rosa', 'lowly'].map((id) => ({ ...deco(id), on: s.bag === id, pick: pick('bag', id) })),
      charms: ['mandarin', 'miffy', 'snoopy', 'smile', 'heart', 'degas'].map((id) => ({ ...deco(id), on: s.charm === id, pick: pick('charm', id) })),
      bag: { ...deco(s.bag), ar: P[s.bag].ar, ax: P[s.bag].ax, ay: P[s.bag].ay }, charm: deco(s.charm), charmW: (s.bag === 'bianca' || s.bag === 'daisy' ? 25 : 33) + '%', clipCls: s.flip ? (s.flip % 2 ? 'a' : 'b') : '', spin: s.flip * 22.5 + 'deg',
      pairTotal: gbp(pair), pairShip: pair >= WANT ? 'This pair ships free in the UK.' : gbp(WANT - pair) + ' more for free UK shipping.', addPair: (e) => this.put([s.bag, s.charm], e),
      budget: s.budget, who: s.who, setBudget: (e) => this.setState({ budget: e.target.value }), setWho: (e) => this.setState({ who: e.target.value }),
      gifts: found.map((id, i) => ({ ...deco(id), delay: i * 0.05 + 's' })), noGifts: found.length ? '' : 'Nothing here at that price today. Bag charms and shoppers start just above it, so try under £20.', giftCount: found.length + ' gifts shown',
      looks: looks.map(([id, photo, x, y, alt], i) => ({ ...deco(id), photo, x, y, alt, on: s.look === i, star: s.look === i ? 'st' : '', off: s.look === i ? '' : 'off', label: 'Show ' + P[id].n, toggle: () => this.setState({ look: s.look === i ? -1 : i }) })),
      fresh: fresh.map(([id, a, b, rating]) => ({ ...deco(id), a, b, rating })),
      chars: chars.map(([name, bg, fg, img, c], i) => ({ name, bg, fg, img, url: C + c, cta: 'Shop ' + name, on: s.ch === i, cls: s.ch === i ? 'on' : '', pick: () => { if (this.state.ch !== i) this.setState({ ch: i }); } })),
      brands: [...names, ...names].map(([name, c], i) => ({ name, url: C + c, dup: i >= names.length, tab: i >= names.length ? -1 : 0 })),
      mqCls: s.paused ? 'paused' : '', mqLabel: s.paused ? 'Play brand names' : 'Pause brand names', mqIcon: s.paused ? 'M4 2l10 6-10 6z' : 'M3 2h4v12H3zM9 2h4v12H9z', toggleMq: () => this.setState({ paused: !s.paused }),
      email: s.email, emailMsg: s.emailMsg, emailBad: s.emailBad, setEmail: (e) => this.setState({ email: e.target.value, emailMsg: '', emailBad: false }),
      subscribe: (e) => { e.preventDefault(); const ok = /^\S+@\S+\.\S+$/.test(s.email.trim()); this.setState(ok ? { emailMsg: 'You’re in. Look out for your 10% code by email.', emailBad: false, email: '' } : { emailMsg: 'That email doesn’t look complete. Check for an @ and a domain.', emailBad: true }); },
      count: ids.reduce((t, id) => t + s.cart[id], 0), hasItems: ids.length > 0, isEmpty: !ids.length, subtotal: gbp(sub), shipPct: Math.min(1, sub / WANT), shipMsg: need > 0 ? gbp(need) + ' away from free UK shipping' : 'You’ve got free UK shipping',
      lines: ids.map((id) => ({ ...deco(id), qtyText: s.cart[id] + ' × ' + gbp(P[id].p), total: gbp(P[id].p * s.cart[id]), rmLabel: 'Remove ' + P[id].n, remove: () => this.setState((q) => { const cart = { ...q.cart }; delete cart[id]; return { cart }; }) }))
    };
  }
}

mountTemplate(HomePage);
