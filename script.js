const products = [
  { id: 1, name: 'Aero Desk Lamp', category: 'Workspace', price: 389000, rating: 4.8, stock: 18, icon: '💡', color: ['#ff6f3c', '#ffcf5c'], desc: 'Lampu meja minimalis untuk ruang kerja modern dengan pencahayaan lembut.' },
  { id: 2, name: 'Luma Chair', category: 'Furniture', price: 1250000, rating: 4.7, stock: 7, icon: '🪑', color: ['#4ecdc4', '#b8fff7'], desc: 'Kursi ergonomis dengan bentuk compact untuk setup produktif.' },
  { id: 3, name: 'Nova Backpack', category: 'Lifestyle', price: 579000, rating: 4.9, stock: 0, icon: '🎒', color: ['#7a5cff', '#d6ccff'], desc: 'Tas harian dengan kompartemen laptop dan desain urban.' },
  { id: 4, name: 'Milo Mug Set', category: 'Kitchen', price: 159000, rating: 4.6, stock: 24, icon: '☕', color: ['#f7b267', '#fff0db'], desc: 'Set mug ceramic dengan warna hangat untuk coffee corner.' },
  { id: 5, name: 'Focus Timer', category: 'Workspace', price: 219000, rating: 4.5, stock: 11, icon: '⏱️', color: ['#1b1b2f', '#9aa4ff'], desc: 'Timer fokus untuk sesi kerja, belajar, dan productivity sprint.' },
  { id: 6, name: 'Zen Plant Pot', category: 'Decor', price: 99000, rating: 4.4, stock: 5, icon: '🪴', color: ['#51cf66', '#d8ffe0'], desc: 'Pot tanaman dekoratif untuk meja kerja dan ruangan minimalis.' }
];

const productGrid = document.getElementById('productGrid');
const filters = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
let activeCategory = 'All';

function stockClass(stock) {
  if (stock === 0) return 'empty';
  if (stock <= 7) return 'low';
  return '';
}

function stockText(stock) {
  if (stock === 0) return 'Sold Out';
  if (stock <= 7) return 'Low Stock';
  return 'Ready Stock';
}

function renderStats() {
  const categories = new Set(products.map(product => product.category));
  const avg = products.reduce((sum, product) => sum + product.rating, 0) / products.length;
  document.getElementById('totalProducts').textContent = products.length;
  document.getElementById('avgRating').textContent = avg.toFixed(1);
  document.getElementById('stockCount').textContent = products.filter(product => product.stock > 0).length;
  document.getElementById('categoryCount').textContent = categories.size;
}

function renderFilters() {
  const categories = ['All', ...new Set(products.map(product => product.category))];
  filters.innerHTML = categories.map(category => `<button class="filter-btn ${category === activeCategory ? 'active' : ''}" type="button" data-category="${category}">${category}</button>`).join('');
}

function renderProducts() {
  const keyword = searchInput.value.trim().toLowerCase();
  const filtered = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesKeyword = product.name.toLowerCase().includes(keyword) || product.desc.toLowerCase().includes(keyword);
    return matchesCategory && matchesKeyword;
  });

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card" data-id="${product.id}">
      <div class="product-visual" style="--c1:${product.color[0]};--c2:${product.color[1]}">${product.icon}</div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <div class="product-meta">
          <span class="price">${rupiah.format(product.price)}</span>
          <span class="stock ${stockClass(product.stock)}">${stockText(product.stock)}</span>
        </div>
      </div>
    </article>
  `).join('') || '<p class="empty-state">Produk tidak ditemukan.</p>';
}

function openProduct(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  document.getElementById('modalIcon').textContent = product.icon;
  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalName').textContent = product.name;
  document.getElementById('modalDesc').textContent = product.desc;
  document.getElementById('modalPrice').textContent = rupiah.format(product.price);
  document.getElementById('modalRating').textContent = `★ ${product.rating}`;
  document.getElementById('modalStock').textContent = `${product.stock} stock`;
  modal.showModal();
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
});

searchInput.addEventListener('input', renderProducts);
productGrid.addEventListener('click', event => {
  const card = event.target.closest('.product-card');
  if (card) openProduct(card.dataset.id);
});
closeModal.addEventListener('click', () => modal.close());
menuBtn.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(opened));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

renderStats();
renderFilters();
renderProducts();
