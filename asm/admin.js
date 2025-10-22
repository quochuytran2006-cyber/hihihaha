
const PRODUCT_KEY = "PRODUCTS_PNJ";

const table = document.getElementById("productTable");
const form = document.getElementById("productForm");
const uploadImage = document.getElementById("uploadImage");
const hiddenImage = document.getElementById("image");

// --- Lấy & lưu sản phẩm ---
function getProducts() {
  const data = JSON.parse(localStorage.getItem(PRODUCT_KEY)) || [];
  return data.filter(p => p && p.name && p.price && p.cate && p.image);
}
// lưu vào LocalStorage
function saveProducts(list) {
  localStorage.setItem(PRODUCT_KEY, JSON.stringify(list));
  renderProducts();
}

// --- Hiển thị danh sách ---
function renderProducts() {
  const list = getProducts();
  if (!list || list.length === 0) {
    table.innerHTML = `<tr><td colspan="6" style="text-align:center;color:gray">Chưa có sản phẩm nào</td></tr>`;
    return;
  }

  table.innerHTML = list.map((p, i) => `
    <tr>
      <td>${p.id || i + 1}</td>
      <td>${p.name || "Không tên"}</td>
      <td>${p.price ? p.price.toLocaleString("vi-VN") + " đ" : "—"}</td>
      <td>${p.cate || "—"}</td>
      <td>
        ${p.image 
          ? `<img src="${p.image}" width="60" height="60" style="object-fit:cover;border-radius:6px">`
          : "Không có ảnh"}
      </td>
      <td>
        <button class="btn btn-edit" onclick="editProduct(${i})">Sửa</button>
        <button class="btn btn-delete" onclick="deleteProduct(${i})">Xóa</button>
      </td>
    </tr>
  `).join("");
}

// --- Biến lưu chỉ số đang sửa ---
let editingIndex = null;

// --- Xử lý chọn ảnh từ máy tính ---
if (uploadImage) {
  uploadImage.addEventListener("click", () => {
    uploadImage.value = "";   
  });

  uploadImage.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert(" Vui lòng chọn đúng định dạng hình ảnh (jpg, png, ...)");
      this.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      hiddenImage.value = e.target.result;

      // Tạo hoặc cập nhật ảnh xem trước
      let preview = document.getElementById("previewImg");
      if (!preview) {
        preview = document.createElement("img");
        preview.id = "previewImg";
        preview.style = `
          margin-top:8px;
          max-height:100px;
          border-radius:6px;
          display:block;
          border:1px solid #ccc;
        `;
        uploadImage.insertAdjacentElement("afterend", preview);
      }
      preview.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// --- Thêm hoặc cập nhật sản phẩm ---
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const cate = document.getElementById("cate").value.trim();
  const image = hiddenImage.value.trim();
  const detail = document.getElementById("detail").value.trim();

  if (!name || !price || !cate || !image || !detail) {
    alert(" Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  let list = getProducts();

  if (editingIndex !== null) {
    // Cập nhật sản phẩm
    list[editingIndex] = {
      ...list[editingIndex],
      name,
      price,
      cate,
      image,
      img: image,
      detail
    };
    alert(" Đã cập nhật sản phẩm thành công!");
    editingIndex = null;
    form.querySelector("button[type='submit']").textContent = "Thêm sản phẩm";
  } else {
    // Thêm sản phẩm mới
    const newId = Date.now() + Math.floor(Math.random() * 1000);
    const newProduct = { id: newId, name, price, cate, image, img: image, detail };
    list.push(newProduct);
    alert(" Đã thêm sản phẩm mới!");
  }

  saveProducts(list);
  form.reset();

  // Xóa ảnh preview khi reset
  const preview = document.getElementById("previewImg");
  if (preview) preview.remove();
});

// --- Chỉnh sửa sản phẩm ---
function editProduct(index) {
  const list = getProducts();
  const p = list[index];
  if (!p) return;

  document.getElementById("name").value = p.name;
  document.getElementById("price").value = p.price;
  document.getElementById("cate").value = p.cate;
  hiddenImage.value = p.image;
  document.getElementById("detail").value = p.detail;

  // Hiển thị ảnh preview khi sửa
  let preview = document.getElementById("previewImg");
  if (!preview) {
    preview = document.createElement("img");
    preview.id = "previewImg";
    preview.style = `
      margin-top:8px;
      max-height:100px;
      border-radius:6px;
      display:block;
      border:1px solid #ccc;
    `;
    uploadImage.insertAdjacentElement("afterend", preview);
  }
  preview.src = p.image;

  editingIndex = index;
  form.querySelector("button[type='submit']").textContent = "Lưu thay đổi";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// --- Xóa sản phẩm ---
function deleteProduct(index) {
  if (!confirm("Bạn có chắc muốn xóa sản phẩm này không?")) return;
  const list = getProducts();
  list.splice(index, 1);
  saveProducts(list);
  alert(" Đã xóa sản phẩm!");
}

// --- Khởi tạo ---
document.addEventListener("DOMContentLoaded", renderProducts);
