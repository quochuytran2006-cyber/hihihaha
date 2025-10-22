function changeImage(thumb) {
  const src = thumb.src;
  document.getElementById("mainPreview").src = src;
  document.querySelectorAll(".thumbnails img").forEach(img => img.classList.remove("active"));
  thumb.classList.add("active");
}

function showTab(index) {
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.tab-content');
  tabs.forEach((tab, i) => tab.classList.toggle('active', i === index));
  contents.forEach((content, i) => content.classList.toggle('active', i === index));
}

// --- Hiệu ứng thông báo đã thêm giỏ hàng ---
function showAddToCartMessage() {
  // Xóa popup cũ nếu có
  const old = document.querySelector(".cart-popup");
  if (old) old.remove();

  // Tạo popup mới
  const popup = document.createElement("div");
  popup.className = "cart-popup";
  popup.innerHTML = " Đã thêm sản phẩm vào giỏ hàng!";
  document.body.appendChild(popup);

  // Hiện popup rồi ẩn sau 3 giây
  setTimeout(() => popup.classList.add("show"), 100);
  setTimeout(() => popup.classList.remove("show"), 2500);
  setTimeout(() => popup.remove(), 3000);
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id")) || 1;
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) return;

  // Nút Mua ngay
  document.querySelector(".buy-now").addEventListener("click", () => {
    addToCart(product.id);
    renderCartCount();
    showAddToCartMessage();
    setTimeout(() => (window.location.href = "giohang.html"), 1000);
  });

  // Nút Thêm vào giỏ hàng
  document.querySelector(".add-cart").addEventListener("click", () => {
    addToCart(product.id);
    renderCartCount();
    showAddToCartMessage();
  });

  // Nút gọi ngay
  document.querySelector(".call-now").addEventListener("click", () => {
    alert(" Gọi ngay tổng đài miễn phí để được tư vấn!");
  });

  renderCartCount();
});
