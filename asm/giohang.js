const CART_KEY = 'susan_cart_demo_v1';

const formatCurrency = (value) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

function renderCart() {
  const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  const container = document.getElementById('cart-container');

  if (cart.length === 0) {
    container.innerHTML = `
      <p class="empty-message">Giỏ hàng trống.</p>
      <div style="text-align: center;">
        <a href="sanpham.html" class="back-link">← Quay về trang sản phẩm</a>
      </div>
    `;
    return;
  }

  let total = 0;
  container.innerHTML = '<h2>Danh sách sản phẩm</h2>';

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="item-info">
          <h3>${item.name}</h3>
          <p>${formatCurrency(item.price)}</p>
          <div class="quantity-controls">
            <button class="qty-btn minus" data-index="${index}">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn plus" data-index="${index}">+</button>
          </div>
        </div>
        <button class="remove-btn" data-index="${index}">Xóa</button>
      </div>
    `;
  });

  container.innerHTML += `
    <div class="total">
      <strong>Tổng tiền: ${formatCurrency(total)}</strong>
    </div>
    <div style="text-align:center; margin-top: 20px;">
      <button id="checkout-btn" class="checkout-btn">Thanh toán</button>
      <div style="margin-top:10px;">
        <a href="sanpham.html" class="back-link">← Tiếp tục mua sắm</a>
      </div>
    </div>
  `;

  // Nút xóa
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      removeItem(index);
    });
  });

  // Nút tăng giảm
  document.querySelectorAll('.qty-btn.plus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      updateQuantity(index, 1);
    });
  });

  document.querySelectorAll('.qty-btn.minus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      updateQuantity(index, -1);
    });
  });

  // Nút thanh toán
  document.getElementById('checkout-btn').addEventListener('click', showCheckoutForm);
}

function updateQuantity(index, change) {
  let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  if (cart[index]) {
    cart[index].qty += change;
    if (cart[index].qty < 1) cart[index].qty = 1; // Không cho giảm dưới 1
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  }
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  cart.splice(index, 1);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function showCheckoutForm() {
  const container = document.getElementById('cart-container');
  container.innerHTML = `
    <h2>Thông tin thanh toán</h2>
    <form id="checkout-form" class="checkout-form">
      <label>Họ tên:</label>
      <input type="text" id="name" required placeholder="Nhập họ tên của bạn">

      <label>Số điện thoại:</label>
      <input type="tel" id="phone" required placeholder="Nhập số điện thoại">

      <label>Địa chỉ giao hàng:</label>
      <textarea id="address" required placeholder="Nhập địa chỉ giao hàng"></textarea>

      <button type="submit" class="confirm-btn">Xác nhận thanh toán</button>
    </form>
    <div style="text-align:center; margin-top:15px;">
      <a href="giohang.html" class="back-link">← Quay lại giỏ hàng</a>
    </div>
  `;

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    handleCheckout();
  });
}

function handleCheckout() {
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();

  if (!name || !phone || !address) {
    alert('Vui lòng điền đầy đủ thông tin!');
    return;
  }

  localStorage.removeItem(CART_KEY);

  const container = document.getElementById('cart-container');
  container.innerHTML = `
    <div class="thankyou-message">
      <h2>Cảm ơn bạn, ${name}!</h2>
      <p>Đơn hàng của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ qua số ${phone} để giao hàng đến địa chỉ:</p>
      <p><strong>${address}</strong></p>
      <div style="text-align:center; margin-top:20px;">
        <a href="sanpham.html" class="back-link">← Quay lại trang sản phẩm</a>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', renderCart);
