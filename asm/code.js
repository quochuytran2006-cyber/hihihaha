
const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Vàng 24K', price: 16252000, cate: 'Vàng 24K', image: 'sp-gn0000y003148-nhan-vang-24k-pnj-1.png', detail: 'Nhẫn trái tim Vàng 24K PNJ 0000Y003148.' },
  { id: 2, name: 'Vàng trắng 18K', price: 18337000, cate: 'Vàng 18K', image: 'vong-tay-charm-me-vang-trang-y-18k-pnj-0000w000135-01.png', detail: 'Vòng tay Charm Me Vàng trắng Ý 18K PNJ.' },
  { id: 3, name: 'Dây chuyền 18K', price: 9900000, cate: 'Vàng 18K', image: 'gd0000y000123-day-chuyen-vang-18k-pnj-0001.png', detail: 'Dây chuyền Vàng 18K PNJ 0000Y000123.' },
  { id: 4, name: 'Nhẫn cưới', price: 19900000, cate: 'Nhẫn', image: 'sp-cap-nhan-cuoi-vang-trang-10k-dinh-da-ecz-pnj-vang-son-00146-00106-1.png', detail: 'Cặp nhẫn cưới Vàng trắng 10K đính đá ECZ PNJ Vàng Son.' },
  { id: 5, name: 'Bông tai cưới', price: 24900000, cate: 'Bông tai', image: 'sp-gb0000y003060-bong-tai-vang-24k-pnj-trau-cau-1.png', detail: 'Bông tai cưới Vàng 24K PNJ Trầu Cau 0000Y003060.' },
  { id: 6, name: 'Đồng hồ Tissot', price: 2900000, cate: 'Đồng hồ', image: 'wdf36t02997.000-t063.617.36.037.00-dong-ho-nam-day-da-tissot-1.png', detail: 'Đồng Hồ Nam Dây Da Tissot T-Classic 42mm.' }
];

// --- Khóa lưu localStorage ---
const PRODUCT_KEY = "PRODUCTS_PNJ";
const CART_KEY = "susan_cart_demo_v1";

// --- Đọc sản phẩm từ localStorage hoặc dùng mặc định ---
let PRODUCTS = [];

function loadProducts() {
  const saved = localStorage.getItem(PRODUCT_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      PRODUCTS = parsed
        .filter(p => p && p.name && p.price && p.cate && p.image)
        .map((p, i) => ({
          ...p,
          id: typeof p.id === "number" ? p.id : i + 1, // đảm bảo ID là số
        }));
    } catch {
      PRODUCTS = DEFAULT_PRODUCTS;
    }
  } else {
    PRODUCTS = DEFAULT_PRODUCTS;
    localStorage.setItem(PRODUCT_KEY, JSON.stringify(DEFAULT_PRODUCTS));
  }
}
loadProducts();

// --- Hàm tiện ích ---
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const formatCurrency = (v) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(v);

// --- Làm mới danh sách sản phẩm ---
function refreshProducts() {
  loadProducts();
  renderFilters();
  applyFilters();
}

// --- Quản lý giỏ hàng ---
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
}
function addToCart(id) {
  const cart = getCart();
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) {
    alert(" Lỗi: Sản phẩm không tồn tại!");
    return;
  }

  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.image,
      qty: 1
    });
  }

  saveCart(cart);
  alert(" Đã thêm vào giỏ hàng!");
}

// --- Hiển thị số lượng sản phẩm trong giỏ ---
function renderCartCount() {
  const totalQty = getCart().reduce((sum, i) => sum + i.qty, 0);
  const el = $('#cart-count');
  if (el) el.textContent = totalQty;
}

// --- Tạo thẻ sản phẩm ---
function productCard(p) {
  return `
    <div class="card">
      <img src="${p.image}" alt="${p.name}" onclick="window.location.href='chitiet.html?id=${p.id}'">
      <h4>${p.name}</h4>
      <p class="small">${p.detail}</p>
      <div class="meta">
        <div><strong>${formatCurrency(p.price)}</strong></div>
        <button class="btn add" data-id="${p.id}">Mua</button>
      </div>
    </div>
  `;
}

// --- Hiển thị danh sách sản phẩm ---
function renderProducts(list) {
  const container = $('#products');
  if (!container) return;

  if (!list.length) {
    container.innerHTML = `<p style="text-align:center;color:gray">Không có sản phẩm nào</p>`;
    return;
  }

  container.innerHTML = list.map(productCard).join('');
  $$('.add').forEach(b => b.onclick = () => addToCart(parseInt(b.dataset.id)));
}

// --- Tạo danh mục tự động ---
function renderFilters() {
  const cateSelect = $('#cate');
  if (!cateSelect) return;
  const categories = ["all", ...new Set(PRODUCTS.map(p => p.cate))];
  cateSelect.innerHTML = "";
  categories.forEach(c => {
    const o = document.createElement('option');
    o.value = c;
    o.textContent = c;
    cateSelect.appendChild(o);
  });
}

// --- Lọc & tìm sản phẩm ---
function applyFilters() {
  let list = PRODUCTS.slice();
  const cateVal = $('#cate')?.value || 'all';
  const priceVal = $('#price')?.value || 'all';
  const searchVal = $('#q')?.value?.trim().toLowerCase() || '';

  // Lọc theo danh mục
  if (cateVal !== 'all')
    list = list.filter(p => p.cate === cateVal);

  // Lọc theo giá
  if (priceVal !== 'all') {
    let [min, max] = priceVal.split('-').map(Number);
    list = list.filter(p => p.price >= min * 1000000 && p.price <= max * 1000000);
  }

  // Tìm kiếm theo tên
  if (searchVal)
    list = list.filter(p => p.name.toLowerCase().includes(searchVal));

  renderProducts(list);
}

// --- Khởi tạo ---
function init() {
  renderFilters();
  renderProducts(PRODUCTS);
  renderCartCount();

  $('#cate')?.addEventListener('change', applyFilters);
  $('#price')?.addEventListener('change', applyFilters);
  $('#q')?.addEventListener('input', applyFilters);
  $('#clear')?.addEventListener('click', () => {
    $('#q').value = '';
    $('#cate').value = 'all';
    $('#price').value = 'all';
    applyFilters();
  });

  $('#open-cart')?.addEventListener('click', () => {
    window.location.href = 'giohang.html';
  });
}

// --- Tự cập nhật realtime khi admin thay đổi ---
window.addEventListener("storage", (event) => {
  if (event.key === PRODUCT_KEY) {
    refreshProducts(); // tự động cập nhật danh sách
  }
});

document.addEventListener('DOMContentLoaded', init);
