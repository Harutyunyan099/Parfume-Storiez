// ============================================================
//  DAVI PARFUME — script.js
// ============================================================

// ── CONFIG ──────────────────────────────────────────────────
const WHATSAPP_NUMBER = '37400000000'; // ← փոխիր քո համարով
const TELEGRAM_USERNAME = 'daviparfume'; // ← փոխիր քո @-ով

// ── PERFUME DATA ─────────────────────────────────────────────
const perfumes = {
  men: [
    {
      id: 'bleu-chanel',
      brand: 'CHANEL',
      name: 'Bleu de Chanel',
      volume: '100ml EDP',
      price: 45000,
      badge: 'Bestseller',
      image: 'https://www.chanel.com/images//t_one/w_0.51,h_0.51,c_crop/q_auto:good,f_auto,fl_lossy,dpr_1.1/w_620/bleu-de-chanel-parfum-spray-1-7fl-oz--packshot-default-107170-9564893118494.jpg',
      rating: 5,
      description: 'Ազատ ու ժամանակակից տղամարդու կերպարը։ Bleu de Chanel-ն արտառոց ոճ ու անտառային ջինջ հոտ է՝ ստեղծված անկախ, ինքնավստահ անհատի համար։',
      topNotes: ['Կիտրուս', 'Bergamot', 'Grapefruit'],
      heartNotes: ['Jasmine', 'Ginger', 'Nutmeg'],
      baseNotes: ['Sandalwood', 'Patchouli', 'Cedar'],
    },
    {
      id: 'sauvage-dior',
      brand: 'DIOR',
      name: 'Sauvage EDP',
      volume: '100ml EDP',
      price: 52000,
      badge: 'New',
      image: 'https://thefragrancesecrets.com/cdn/shop/files/auvage_EDP_100ml_spray_bottle_by_Dior_-_Fragrance_Secrets.png?v=1746265227&width=416',
      rating: 5,
      description: 'Վայրի, ազատ, անծայրածիր — ոգեշնchված ջերմ անապատային լանդшафтից։ Sauvage-ն ուժ ու ջինջ բնական հոտ է՝ Dior-ի ամենavil sold-ը։',
      topNotes: ['Bergamot', 'Pink Pepper', 'Reggio Bergamot'],
      heartNotes: ['Lavender', 'Vetiver', 'Patchouli'],
      baseNotes: ['Ambroxan', 'Cedar', 'Labdanum'],
    },
    {
      id: 'noir-extreme',
      brand: 'TOM FORD',
      name: 'Noir Extreme',
      volume: '100ml EDP',
      price: 68000,
      badge: 'Luxury',
      image: 'https://sdcdn.io/tf/tf_sku_T2TM01_2000x2000_0.png',
      rating: 5,
      description: 'Ոսկե, արևելյան, ճոխ։ Tom Ford Noir Extreme-ն ջերմ, ինտենsive, spicy-oriental, ստեղծված հզոր ու կայацած տղամарда homo.',
      topNotes: ['Neroli', 'Cardamom', 'Mandarin'],
      heartNotes: ['Rose', 'Jasmine', 'Nutmeg'],
      baseNotes: ['Oud', 'Sandalwood', 'Vanilla', 'Amber'],
    },
    {
      id: 'creed-aventus',
      brand: 'CREED',
      name: 'Aventus',
      volume: '100ml EDP',
      price: 120000,
      badge: 'Iconic',
      image: 'https://cdn.shopify.com/s/files/1/0730/0929/9798/products/Creed-Aventus-Cologne-Eau-de-Parfum-100ml.png?v=1686154616',
      rating: 5,
      description: 'Ոգеշnchված Նапоlea Բոնaparte-ից, ոճային ու ազато կյաnkum բuyrе: Pineapple, birch, ambergris — հաղтowned ոrе.',
      topNotes: ['Pineapple', 'Bergamot', 'Apple', 'Blackcurrant'],
      heartNotes: ['Birch', 'Patchouli', 'Jasmine'],
      baseNotes: ['Musk', 'Oak Moss', 'Ambergris', 'Vanilla'],
    },
    {
      id: 'ysl-y-edp',
      brand: 'YVES SAINT LAURENT',
      name: 'Y EDP',
      volume: '100ml EDP',
      price: 38000,
      badge: '',
      image: 'https://scentmore.dk/cdn/shop/products/y-353922.webp?v=1705391042&width=625',
      rating: 4,
      description: 'Ազато, ոча ու ժամаnakame: YSL Y EDP-ն fresh-woody-aromatic, ռоmanтик ու unkwn ժамаnakame tghеmarda hamarne.',
      topNotes: ['Bergamot', 'Ginger', 'Apple'],
      heartNotes: ['Sage', 'Geranium', 'Juniper'],
      baseNotes: ['Cedar', 'Ambergris', 'Tonka Bean'],
    },
    {
      id: 'acqua-profumo',
      brand: 'GIORGIO ARMANI',
      name: 'Acqua di Giò Profumo',
      volume: '75ml EDP',
      price: 42000,
      badge: '',
      image: 'https://www.lifepharmacy.co.nz/cdn/shop/files/gxh_20022543-0.png?v=1724982878',
      rating: 4,
      description: 'Ծovaya, tskhoty, aznvakan: Acqua di Giò Profumo-n Panarea klsruh vogeшnchvats — sea notes, incense, patchouli.',
      topNotes: ['Sea Notes', 'Bergamot', 'Mandarin'],
      heartNotes: ['Rosemary', 'Incense', 'Geranium'],
      baseNotes: ['Patchouli', 'Mineral Notes', 'Musk'],
    },
  ],
  women: [
    {
      id: 'chanel-no5',
      brand: 'CHANEL',
      name: 'N°5 Parfum',
      volume: '100ml Parfum',
      price: 85000,
      badge: 'Legendary',
      image: 'https://www.chanel.com/images/t_one/w_0.51,h_0.51,c_crop/q_auto:good,f_autoplus,fl_lossy,dpr_1.1/w_1240/n-5-eau-de-parfum-spray-1-2fl-oz--packshot-default-125230-9564841148446.jpg',
      rating: 5,
      description: 'Aшхarhе amenajanachvats otsganelikе: Chanel N°5-n feminuyutyun u fransiiakan uchе kenacanocnox gluxgorcoc е, stexcvatz 1921 t.-in.',
      topNotes: ['Aldehyde', 'Neroli', 'Ylang Ylang', 'Bergamot'],
      heartNotes: ['Rose', 'Jasmine', 'Lily of Valley', 'Iris'],
      baseNotes: ['Sandalwood', 'Vetiver', 'Amber', 'Vanilla', 'Musk'],
    },
    {
      id: 'miss-dior',
      brand: 'DIOR',
      name: 'Miss Dior EDP',
      volume: '100ml EDP',
      price: 56000,
      badge: 'Romantic',
      image: 'https://www.myperfumeshop.ae/cdn/shop/products/dior-miss-dior-edt-perfume-for-her-601486.png?v=1613397657&width=2048',
      rating: 5,
      description: 'Tsakhlkayin, tazh, azat: Miss Dior EDP-n zamanakakic knoji romantik, uzhegh u ankanakh voge артаhayutyun е.',
      topNotes: ['Bergamot', 'Mandarin', 'Peony'],
      heartNotes: ['Damascus Rose', 'Jasmine'],
      baseNotes: ['Patchouli', 'Musk', 'Vetiver'],
    },
    {
      id: 'black-opium',
      brand: 'YVES SAINT LAURENT',
      name: 'Black Opium',
      volume: '90ml EDP',
      price: 48000,
      badge: 'Seductive',
      image: 'https://www.yslbeauty.com/dw/image/v2/BDCR_PRD/on/demandware.static/-/Sites-ysl-master-catalog/default/dw31700bf0/square/Fragrance/For%20Her/Black_Opium/3365440787919_black-opium-eau-de-parfum_50ml_Alt1.png',
      rating: 5,
      description: 'Krqot, raqavats, intense: Black Opium-n giшerayin rok voji vogeшnchvats — sev surj, vanil, chermak tsakhikner.',
      topNotes: ['Pink Pepper', 'Orange Blossom', 'Pear'],
      heartNotes: ['Coffee', 'White Flowers', 'Jasmine'],
      baseNotes: ['Vanilla', 'Patchouli', 'Cedarwood', 'Cashmeran'],
    },
    {
      id: 'gucci-bloom',
      brand: 'GUCCI',
      name: 'Bloom EDP',
      volume: '100ml EDP',
      price: 44000,
      badge: '',
      image: 'https://cdn.salla.sa/nymGz/55fbcf6e-1a7f-4399-a840-a5b3a435c086-1000x1000-GxZmbh8xG3zf1mZuAzjaKhSkbzW2AwTlIzDRwJqE.png',
      rating: 4,
      description: 'Gucci Bloom-n tsakhikayin, khdabuyr, bunakan: Stexcvats Alasdair Nicoll-i koymic, vogeшnchvats Florentsiai kenayi tsakhike partezits.',
      topNotes: ['Rangoon Creeper'],
      heartNotes: ['Jasmine', 'Tuberose'],
      baseNotes: ['Sandalwood', 'Musk', 'Orris'],
    },
    {
      id: 'coco-mademoiselle',
      brand: 'CHANEL',
      name: 'Coco Mademoiselle EDP',
      volume: '100ml EDP',
      price: 62000,
      badge: 'Classic',
      image: 'https://www.chanel.com/images/t_one/w_0.51,h_0.51,c_crop/q_auto:good,f_autoplus,fl_lossy,dpr_1.1/w_1240/coco-mademoiselle-eau-de-parfum-spray-3-4fl-oz--packshot-default-116520-9564892495902.jpg',
      rating: 5,
      description: 'Ochayan, inknavustah, feminin: Coco Mademoiselle-n Chanel-i romantik bayts zamanakakic koghme е — azat u aktiv knoji hamarne.',
      topNotes: ['Orange', 'Bergamot', 'Mandarin', 'Grapefruit'],
      heartNotes: ['Rose', 'Jasmine', 'Mimosa'],
      baseNotes: ['Patchouli', 'Vetiver', 'Vanilla', 'White Musk'],
    },
    {
      id: 'la-vie-est-belle',
      brand: 'LANCÔME',
      name: 'La Vie Est Belle',
      volume: '75ml EDP',
      price: 36000,
      badge: '',
      image: 'https://static.wixstatic.com/media/81a610_da18e0f97a3942fda3b8f19acd1a0dd3~mv2.png/v1/fill/w_480,h_480,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81a610_da18e0f97a3942fda3b8f19acd1a0dd3~mv2.png',
      rating: 4,
      description: '"Kyankn geletsik e" — Lancôme-i amenasireli stexcagorcutyune: Iris, praline, vanilla — urax, jerm, anuш.',
      topNotes: ['Cassis', 'Pear'],
      heartNotes: ['Iris', 'Jasmine', 'Orange Blossom'],
      baseNotes: ['Praline', 'Vanilla', 'Sandalwood', 'Patchouli'],
    },
  ],
  unisex: [
    {
      id: 'tom-ford-black-orchid',
      brand: 'TOM FORD',
      name: 'Black Orchid',
      volume: '100ml EDP',
      price: 75000,
      badge: 'Iconic',
      image: 'https://sdcdn.io/tf/tfb_sku_T00501_2000x2000_0.png',
      rating: 5,
      description: 'Mut, tsakhikayin, mystik: Tom Ford Black Orchid-n stexcvats e ankakhuts, inknavustah, mut romantik maردue hamarne. Ezakei u anmoranali.',
      topNotes: ['Black Truffle', 'Bergamot', 'Ylang Ylang', 'Blackcurrant'],
      heartNotes: ['Black Orchid', 'Spicy Notes', 'Gardenia'],
      baseNotes: ['Sandalwood', 'Vanilla', 'Patchouli', 'Dark Chocolate'],
    },
    {
      id: 'baccarat-rouge',
      brand: 'MAISON FRANCIS KURKDJIAN',
      name: 'Baccarat Rouge 540',
      volume: '70ml EDP',
      price: 160000,
      badge: 'Ultra Luxury',
      image: 'https://www.franciskurkdjian.com/dw/image/v2/BJSB_PRD/on/demandware.static/-/Sites-mfk-master-catalog/default/dw1d8e6384/BACCARAT_ROUGE_540/FRAGRANCE/3700559605905_BR540_EXT_70ML_3.png?sw=500&sh=500&sfrm=png&q=85&strip=true',
      rating: 5,
      description: 'Baccarat Rouge 540-n stexcvats e Baccarat-i 250-amyaki kapaktsutyan — amber, floral, woody. Amenashah u anzeugakan otsganelike.',
      topNotes: ['Jasmine', 'Saffron'],
      heartNotes: ['Amberwood', 'Ambergris'],
      baseNotes: ['Fir Resin', 'Cedar'],
    },
    {
      id: 'santal-33',
      brand: 'LE LABO',
      name: 'Santal 33',
      volume: '100ml EDP',
      price: 95000,
      badge: 'Cult',
      image: 'https://aromadrop.mu/cdn/shop/products/santal_33.png?v=1681652592',
      rating: 5,
      description: 'Le Labo Santal 33-n tskhoty, kayu, pharayin: Vogeшnchvats amеrikyan arevmtyan azat voghits. Aмenaa janachvats otelifere arvestasernerin mayr.',
      topNotes: ['Cardamom', 'Iris', 'Violet'],
      heartNotes: ['Ambrox', 'Papyrus', 'Australian Sandalwood'],
      baseNotes: ['Cedarwood', 'Leather', 'Musk'],
    },
    {
      id: 'eros-flame',
      brand: 'VERSACE',
      name: 'Eros Flame',
      volume: '100ml EDP',
      price: 46000,
      badge: '',
      image: 'https://mynextfragrance.com/cdn/shop/files/VersaceErosFlameEDT.png?v=1762198192',
      rating: 4,
      description: 'Krqi, kirki u jermutyan hote: Versace Eros Flame-n vogeшnchvats hunakan Eros-i krqits u karakits — jerm, tsakhikayin, tskhoty.',
      topNotes: ['Lemon', 'Mandarin', 'Rosemary'],
      heartNotes: ['Geranium', 'Rose', 'Pepper'],
      baseNotes: ['Sandalwood', 'Tonka Bean', 'Vanilla'],
    },
    {
      id: 'gypsy-water',
      brand: 'BYREDO',
      name: 'Gypsy Water',
      volume: '100ml EDP',
      price: 88000,
      badge: 'Artistic',
      image: 'https://www.myperfumeshop.qa/cdn/shop/products/byredo-gypsy-water-edp-perfume-for-her-282357.png?v=1612617934&width=2048',
      rating: 5,
      description: 'Byredo Gypsy Water-n vogeшnchvats roman zhoghovurdi azat, champarordakan kyankits: Bergamot, pine, vanilla — tsakhki u tskhui parourum.',
      topNotes: ['Bergamot', 'Lemon', 'Pepper'],
      heartNotes: ['Juniper Berries', 'Orris', 'Pine Needles'],
      baseNotes: ['Vanilla', 'Amber', 'Sandalwood', 'Incense'],
    },
    {
      id: 'burberry-hero',
      brand: 'BURBERRY',
      name: 'Hero EDP',
      volume: '100ml EDP',
      price: 40000,
      badge: '',
      image: 'https://cdnintl2.primor.eu/media/catalog/product/cache/f8158826193ba5faa8b862a9bd1eb9e9/3/6/3616304679452_12b2.png',
      rating: 4,
      description: 'Burberry Hero EDP-n tsarayin, tskhoty, jinj: Champarordoghi azat voghits vogeшnchvats, cedar-i u incense-i jerm grkoum.',
      topNotes: ['Bergamot', 'Black Pepper'],
      heartNotes: ['Cedar', 'Incense'],
      baseNotes: ['Musk', 'Amber'],
    },
  ],
};

// ── FIND ──────────────────────────────────────────────────────
function findPerfume(id) {
  return [...perfumes.men, ...perfumes.women, ...perfumes.unisex].find(p => p.id === id);
}

// ── PRELOADER ────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    renderAll();
    initScrollReveal();
    initCounters();
  }, 2400);
});

// ── NAVBAR ───────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// ── RENDER ───────────────────────────────────────────────────
function renderAll() {
  renderGrid('menGrid', perfumes.men);
  renderGrid('womenGrid', perfumes.women);
  renderGrid('unisexGrid', perfumes.unisex);
}

function renderGrid(containerId, items) {
  document.getElementById(containerId).innerHTML = items.map((p, i) => `
    <div class="perfume-card" style="animation-delay:${i * 0.08}s">
      <div class="card-image" onclick="openModal('${p.id}')">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<div class="card-badge">${p.badge}</div>` : ''}
        <button class="card-quick" onclick="event.stopPropagation(); openBuyModal('${p.id}')">
          <i class="fas fa-shopping-bag"></i>
        </button>
      </div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name" onclick="openModal('${p.id}')" style="cursor:pointer">${p.name}</div>
        <div class="card-size">${p.volume}</div>
        <div class="card-notes">
          ${p.topNotes.slice(0, 3).map(n => `<span class="note-tag">${n}</span>`).join('')}
        </div>
        <div class="card-footer">
          <div class="card-price">${p.price.toLocaleString()} <span>֏</span></div>
          <button class="card-buy" onclick="openBuyModal('${p.id}')">
            <i class="fas fa-shopping-bag"></i> Գնել
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── PERFUME MODAL ────────────────────────────────────────────
function openModal(id) {
  const p = findPerfume(id);
  if (!p) return;
  const stars = Array(p.rating).fill('<i class="fas fa-star"></i>').join('') +
    Array(5 - p.rating).fill('<i class="far fa-star"></i>').join('');
  document.getElementById('modalInner').innerHTML = `
    <div class="modal-img-side">
      <img src="${p.image}" alt="${p.name}" />
    </div>
    <div class="modal-details">
      <div class="modal-brand">${p.brand}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-vol">${p.volume}</div>
      <div class="modal-rating">${stars}</div>
      <div class="modal-price">${p.price.toLocaleString()} ֏</div>
      <div class="modal-desc">${p.description}</div>
      <div class="notes-section">
        <div class="notes-title">✦ Արոմայի Բուրաստան</div>
        <div class="notes-group">
          <div class="notes-label">🌿 Վերին նոտաներ</div>
          <div class="notes-tags">${p.topNotes.map(n => `<span>${n}</span>`).join('')}</div>
        </div>
        <div class="notes-group">
          <div class="notes-label">🌸 Սրտի նոտաներ</div>
          <div class="notes-tags">${p.heartNotes.map(n => `<span>${n}</span>`).join('')}</div>
        </div>
        <div class="notes-group">
          <div class="notes-label">🌳 Հիмqayin նоtaner</div>
          <div class="notes-tags">${p.baseNotes.map(n => `<span>${n}</span>`).join('')}</div>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-gold" onclick="closeModal(); openBuyModal('${p.id}')">
          <i class="fas fa-shopping-bag"></i> Գնել Հիմа
        </button>
        <button class="btn btn-outline" onclick="closeModal()">Փакел</button>
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('active');
  document.getElementById('modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.getElementById('modal').classList.remove('active');
  document.body.style.overflow = '';
}

// ── BUY MODAL ────────────────────────────────────────────────
function openBuyModal(id) {
  const p = findPerfume(id);
  if (!p) return;

  const waText = encodeURIComponent(`Բarev, uzum em patavirel:\n*${p.brand} — ${p.name}*\n${p.volume}\nGin: ${p.price.toLocaleString()} ֏`);
  const tgText = encodeURIComponent(`Բarev, uzum em patavirel: ${p.brand} — ${p.name} (${p.volume}) — ${p.price.toLocaleString()} ֏`);

  const waLink = `[wa.me](https://wa.me/${WHATSAPP_NUMBER}?text=${waText})`;
  const tgLink = `[t.me](https://t.me/${TELEGRAM_USERNAME}?text=${tgText})`;

  document.getElementById('buyModalInner').innerHTML = `
    <div class="buy-icon"><i class="fas fa-shopping-bag"></i></div>
    <div class="buy-title">Պատվիրել</div>
    <div class="buy-subtitle">Ընտրել միջոց —<br/>կավնվեք մեզ հետ</div>
    <div class="buy-product-name">${p.brand} — ${p.name}</div>
    <div class="buy-buttons">
      <a href="${waLink}" target="_blank" class="buy-btn buy-btn-wa">
        <i class="fab fa-whatsapp"></i> WhatsApp - ով պատվիրել
      </a>
      <div class="buy-divider">կապ</div>
      <a href="${tgLink}" target="_blank" class="buy-btn buy-btn-tg">
        <i class="fab fa-telegram"></i> Telegram - ով պատվիրել
      </a>
    </div>
  `;
  document.getElementById('buyOverlay').classList.add('active');
  document.getElementById('buyModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeBuyModal() {
  document.getElementById('buyOverlay').classList.remove('active');
  document.getElementById('buyModal').classList.remove('active');
  document.body.style.overflow = '';
}

// ── SCROLL REVEAL ─────────────────────────────────────────────
function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ── COUNTERS ──────────────────────────────────────────────────
function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      let cur = 0;
      const step = target / 55;
      const t = setInterval(() => {
        cur += step;
        if (cur >= target) { el.textContent = target.toLocaleString(); clearInterval(t); }
        else el.textContent = Math.floor(cur).toLocaleString();
      }, 28);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(el => obs.observe(el));
}

// ── KEYBOARD ──────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeBuyModal(); }
});

// ── TOAST ─────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
