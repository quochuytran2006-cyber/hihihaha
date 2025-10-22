// Danh sách sản phẩm
const products = [
    { id:1,name: 'Nhẫn Vàng 24K PNJ', price: 16252000, img: 'sp-gn0000y003148-nhan-vang-24k-pnj-1.png' },
    { id:2,name: 'Nhẫn Vàng 24K PNJ', price: 21395000, img: 'hinh/hinh2.png' },
    { id:3,name: 'Nhẫn Vàng 24K PNJ', price: 16569000, img: 'hinh/hinh3.png' },
    { id:4,name: 'Nhẫn Vàng 14K PNJ', price: 4989000, img: 'hinh/hinh4.png' },
    { id:5,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh5.png' },
    { id:6,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh6.png' },
    { id:7,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh7.png' },
    { id:8,name: 'Nhẫn Vàng 14K PNJ', price: 4989000, img: 'hinh/hinh4.png' },
    { id:9,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh5.png' },
    { id:10,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh6.png' },
    { id:11,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh7.png' },
    { id:12,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh6.png' },
    { id:13,name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh7.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 4989000, img: 'hinh/hinh4.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh5.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh6.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh7.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh6.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh7.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 4989000, img: 'hinh/hinh4.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh5.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh6.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh7.png' },
    { name: 'Nhẫn Vàng 14K PNJ', price: 5000000, img: 'hinh/hinh8.png' }
];

// Định dạng tiền VND
const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

// Hàm hiển thị sản phẩm
const renderProducts = () => {
    const productContainer = document.getElementById('sanphammoi');
    productContainer.innerHTML = products.map((product, index) => `
        <div class="khung" data-index="${index}">
            <div class="sp">
                <div class="image-container">
                <a href="chitiet.html?id="><img src="${product.img}" alt="${product.name}" class="hinh"></a> 
                </div>
                <div class="info">
                    <h3 class="tensp">${product.name}</h3>
                    <p class="gia">${formatCurrency(product.price)}</p>
                    <button class="buy" data-index="${index}">Mua ngay</button>
                </div>
            </div>
        </div>
    `).join(""); // Nối các phần tử thành một chuỗi duy nhất để giảm thao tác DOM
};





// Thêm hiệu ứng hover bằng `mouseover` và `mouseleave`
const addHoverEffect = () => {
    document.querySelectorAll('.khung').forEach((khung) => {
        khung.addEventListener('mouseover', () => {
            khung.style.transform = 'scale(1.05)';
            khung.style.border = '2px solid #ff5f17';
            khung.style.transition = '0.3s ease';
        });

        khung.addEventListener('mouseleave', () => {
            khung.style.transform = 'scale(1)';
            khung.style.border = 'none';
        });
    });
};

// Khởi chạy ứng dụng
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    document.getElementById('sanphammoi').addEventListener('click', handleBuyClick);
    addHoverEffect(); // Thêm hiệu ứng hover
});
let slideIndex = 1;
showSlides(slideIndex);

// Tăng chỉ số slide
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Hiển thị slide cụ thể
function currentSlide(n) {
  showSlides(slideIndex = n);
}

// Hiển thị tất cả các slide
function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  if (n > slides.length) {slideIndex = 1}    // Nếu chỉ số vượt quá số slide, quay lại slide đầu tiên
  if (n < 1) {slideIndex = slides.length}    // Nếu chỉ số nhỏ hơn 1, quay lại slide cuối cùng

  // Ẩn tất cả các slide
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Hiển thị slide hiện tại
  slides[slideIndex - 1].style.display = "block";
}

// Tự động chuyển slide sau mỗi 3 giây
setInterval(function() {
  plusSlides(1);
}, 3000);


// hiệu ứng cuộn trang fade-in
  const elements = document.querySelectorAll(".hidden");

  function handleScroll() {
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        el.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Gọi lần đầu để kiểm tra vị trí ban đầu

  
// --- Lưu sản phẩm gốc vào localStorage (nếu chưa có) ---
const PRODUCT_KEY = "PRODUCTS_PNJ";

if (!localStorage.getItem(PRODUCT_KEY)) {
  localStorage.setItem(PRODUCT_KEY, JSON.stringify(products));
}


