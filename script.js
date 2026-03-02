// =============================================
//   VALE DA UVA — script.js
//   Estrutura:
//   1. Dados dos Produtos
//   2. Carrinho (localStorage)
//   3. Renderização de Cards
//   4. Renderização do Carrinho
//   5. Busca
//   6. Navegação entre Páginas
//   7. Login / Tabs
//   8. Toast
//   9. Inicialização
// =============================================


// ---- 1. DADOS DOS PRODUTOS ----
const products = [
  {
    id: 1,
    name: 'Espumante Brut Rosé',
    cat: 'espumante',
    desc: 'Perlage fina, notas florais e frutadas. Perfeito para celebrações.',
    price: 89.90,
    old: null,
    avail: true,
    promo: false,
    feat: true,
    img: null,
    icon: '🍾'
  },
  {
    id: 2,
    name: 'Frisante Moscatel Verde',
    cat: 'frisante',
    desc: 'Levemente gaseificado, adocicado e refrescante. Irresistível.',
    price: 42.50,
    old: 55.00,
    avail: true,
    promo: true,
    feat: true,
    img: null,
    icon: '🥂'
  },
  {
    id: 3,
    name: 'Suco de Uva Integral',
    cat: 'suco',
    desc: '100% natural, sem açúcar ou conservantes. Direto da videira.',
    price: 18.90,
    old: null,
    avail: true,
    promo: false,
    feat: true,
    img: null,
    icon: '🍇'
  },
  {
    id: 4,
    name: 'Espumante Chardonnay',
    cat: 'espumante',
    desc: 'Elegante, com bom equilíbrio entre acidez e cremosidade suave.',
    price: 112.00,
    old: 135.00,
    avail: true,
    promo: true,
    feat: false,
    img: null,
    icon: '🍾'
  },
  {
    id: 5,
    name: 'Frisante Lambrusco',
    cat: 'frisante',
    desc: 'Tinto italiano, levemente doce e muito aromático. Sofisticado.',
    price: 67.00,
    old: null,
    avail: false,   // <-- Indisponível
    promo: false,
    feat: false,
    img: null,
    icon: '🥂'
  },
  {
    id: 6,
    name: 'Suco de Uva Niágara',
    cat: 'suco',
    desc: 'Sabor intenso e característico da uva Niágara Rosada do sul.',
    price: 22.50,
    old: 28.00,
    avail: true,
    promo: true,
    feat: true,
    img: null,
    icon: '🍇'
  },
  {
    id: 7,
    name: 'Espumante Extra Brut',
    cat: 'espumante',
    desc: 'Seco e elegante, perlage persistente. Ideal para frutos do mar.',
    price: 98.00,
    old: null,
    avail: true,
    promo: false,
    feat: false,
    img: null,
    icon: '🍾'
  },
  {
    id: 8,
    name: 'Kit Presente Especial',
    cat: 'kit',
    desc: '2 espumantes + 2 taças personalizadas em caixa de madeira premium.',
    price: 189.90,
    old: 220.00,
    avail: true,
    promo: true,
    feat: true,
    img: null,
    icon: '🎁'
  },
  {
    id: 9,
    name: 'Frisante Moscato Branco',
    cat: 'frisante',
    desc: 'Delicado, notas de pêssego e abricô. Muito refrescante.',
    price: 38.00,
    old: null,
    avail: true,
    promo: false,
    feat: false,
    img: null,
    icon: '🥂'
  },
  {
    id: 10,
    name: 'Suco de Uva Concentrado',
    cat: 'suco',
    desc: 'Versão concentrada para diluir a gosto. Rende o dobro!',
    price: 31.00,
    old: null,
    avail: false,   // <-- Indisponível
    promo: false,
    feat: false,
    img: null,
    icon: '🍇'
  },
];


// ---- 2. CARRINHO (localStorage) ----

// Carrega o carrinho salvo ou inicia vazio
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem('vduCart') || '[]');
} catch (e) {
  cart = [];
}

let pendingId = null; // ID do item aguardando confirmação de remoção

// Salva o carrinho no localStorage e atualiza o badge
function saveCart() {
  localStorage.setItem('vduCart', JSON.stringify(cart));
  updateBadge();
}

// Atualiza o número no ícone do carrinho
function updateBadge() {
  document.getElementById('cartBadge').textContent =
    cart.reduce((s, i) => s + i.qty, 0);
}

// Adiciona produto ao carrinho
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || !p.avail) return;

  const ex = cart.find(i => i.id === id);
  if (ex) {
    ex.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart();
  showToast('"' + p.name + '" adicionado! 🛒');
}

// Altera a quantidade de um item (+1 ou -1)
function changeQty(id, d) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);

  saveCart();
  renderCart();
}

// Abre modal de confirmação antes de remover
function askRemove(id) {
  pendingId = id;
  document.getElementById('overlay').classList.add('open');
  document.getElementById('confirmBtn').onclick = () => {
    cart = cart.filter(i => i.id !== pendingId);
    saveCart();
    renderCart();
    closeModal();
    showToast('Item removido! 🗑️');
  };
}

// Fecha o modal
function closeModal() {
  document.getElementById('overlay').classList.remove('open');
}


// ---- 3. RENDERIZAÇÃO DE CARDS ----

// Retorna o label legível da categoria
function catLabel(c) {
  return { frisante: 'Frisante', espumante: 'Espumante', suco: 'Suco de Uva', kit: 'Kit Presente' }[c] || c;
}

// Monta o HTML de um card de produto
function buildCard(p) {
  const priceBlock = p.old
    ? `<div class="prod-price">
         <span class="old">R$ ${p.old.toFixed(2)}</span>
         R$ ${p.price.toFixed(2)}
       </div>`
    : `<div class="prod-price">R$ ${p.price.toFixed(2)}</div>`;

  return `
    <div class="product-card ${p.avail ? '' : 'unavailable'}">
      <div class="prod-img">
        ${p.img ? `<img src="${p.img}" alt="${p.name}">` : ''}
        ${!p.img ? p.icon : ''}
        ${!p.avail ? '<span class="b-unavail">Indisponível</span>' : ''}
        ${p.promo && p.avail ? '<span class="b-promo">PROMO</span>' : ''}
      </div>
      <div class="prod-info">
        <div class="prod-cat">${catLabel(p.cat)}</div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-desc">${p.desc}</div>
        <div class="prod-foot">
          ${priceBlock}
          <button class="add-btn" onclick="addToCart(${p.id})" ${p.avail ? '' : 'disabled'}>
            ${p.avail ? '+ Carrinho' : 'Indisponível'}
          </button>
        </div>
      </div>
    </div>`;
}

// Renderiza produtos em destaque (Home)
function renderFeatured() {
  document.getElementById('featuredGrid').innerHTML =
    products.filter(p => p.feat).map(buildCard).join('');
}

// Renderiza produtos em promoção (Home)
function renderPromo() {
  document.getElementById('promoGrid').innerHTML =
    products.filter(p => p.promo).map(buildCard).join('');
}

// Filtro atual da página de produtos
let curFilter = 'todos';

// Renderiza todos os produtos com filtro opcional
function renderAll(f) {
  curFilter = f;
  const list = f === 'todos' ? products : products.filter(p => p.cat === f);
  document.getElementById('allGrid').innerHTML = list.length
    ? list.map(buildCard).join('')
    : '<p style="color:var(--gray);padding:24px">Nenhum produto encontrado.</p>';
}

// Botões de filtro na página de produtos
function filterProducts(f, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAll(f);
}


// ---- 4. RENDERIZAÇÃO DO CARRINHO ----
function renderCart() {
  const el = document.getElementById('cartContent');

  // Carrinho vazio
  if (!cart.length) {
    el.innerHTML = `
      <div class="empty-cart">
        <div class="e-icon">🛒</div>
        <h3>Carrinho vazio</h3>
        <p>Adicione produtos para começar!</p>
        <button class="go-btn" onclick="showPage('produtos')">Ver Produtos</button>
      </div>`;
    return;
  }

  // Cálculos
  const sub = cart.reduce((s, i) => {
    const p = products.find(x => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  const ship  = sub >= 150 ? 0 : 15.90;
  const total = sub + ship;

  // HTML dos itens
  const itemsHtml = cart.map(i => {
    const p = products.find(x => x.id === i.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="c-thumb">
          ${p.img ? `<img src="${p.img}" alt="${p.name}">` : ''}
          ${!p.img ? p.icon : ''}
        </div>
        <div class="c-info">
          <div class="c-cat">${catLabel(p.cat)}</div>
          <div class="c-name">${p.name}</div>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <span class="qty-n">${i.qty}</span>
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
          </div>
        </div>
        <div class="c-price">R$ ${(p.price * i.qty).toFixed(2)}</div>
        <button class="rm-btn" onclick="askRemove(${p.id})" title="Remover">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4h6v2"/>
          </svg>
        </button>
      </div>`;
  }).join('');

  const shipHtml = ship === 0
    ? '<span style="color:var(--green);font-weight:700">Grátis 🎉</span>'
    : 'R$ ' + ship.toFixed(2);

  const nudge = sub > 0 && sub < 150
    ? `<div style="font-size:.77rem;color:var(--green);margin:-6px 0 10px;text-align:right">
         Faltam R$ ${(150 - sub).toFixed(2)} para frete grátis
       </div>`
    : '';

  const totalItens = cart.reduce((s, i) => s + i.qty, 0);

  el.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${itemsHtml}</div>
      <div class="cart-summary">
        <h3>Resumo do Pedido</h3>
        <div class="s-row">
          <span>Subtotal (${totalItens} itens)</span>
          <span>R$ ${sub.toFixed(2)}</span>
        </div>
        <div class="s-row">
          <span>Frete</span>
          <span>${shipHtml}</span>
        </div>
        ${nudge}
        <div class="s-total">
          <span>Total</span>
          <span>R$ ${total.toFixed(2)}</span>
        </div>
        <button class="chk-btn" onclick="showToast('Pedido finalizado! Em breve entraremos em contato. 🍾')">
          Finalizar Compra
        </button>
        <button class="cont-btn" onclick="showPage('produtos')">← Continuar Comprando</button>
      </div>
    </div>`;
}


// ---- 5. BUSCA ----
function handleSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!q) { renderAll(curFilter); return; }

  showPage('produtos');
  const items = products.filter(p =>
    p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
  );
  document.getElementById('allGrid').innerHTML = items.length
    ? items.map(buildCard).join('')
    : '<p style="color:var(--gray);padding:24px">Nenhum produto encontrado.</p>';
}


// ---- 6. NAVEGAÇÃO ENTRE PÁGINAS ----
function showPage(name) {
  // Esconde todas as páginas
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Remove active de todos os links do nav
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));

  // Mostra a página solicitada
  document.getElementById('page-' + name).classList.add('active');

  // Marca o link correspondente no nav
  const idx = { home: 0, produtos: 1, carrinho: 2, login: 3 }[name];
  if (idx !== undefined) {
    document.querySelectorAll('nav a')[idx].classList.add('active');
  }

  // Renderiza conteúdo dinâmico conforme a página
  if (name === 'produtos') renderAll(curFilter);
  if (name === 'carrinho') renderCart();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// ---- 7. LOGIN / TABS ----
function switchTab(tab, btn) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('formLogin').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('formRegister').style.display = tab === 'register' ? 'block' : 'none';
}


// ---- 8. TOAST (notificação) ----
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}


// ---- 9. INICIALIZAÇÃO ----
// Executa ao carregar a página
renderFeatured();
renderPromo();
updateBadge();
