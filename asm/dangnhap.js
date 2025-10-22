let isLogin = true;
const STORAGE_KEY = "userList";

function toggleForm() {
  isLogin = !isLogin;
  document.getElementById("form-title").textContent = isLogin ? "Đăng nhập" : "Đăng ký";
  document.querySelector("button").textContent = isLogin ? "Đăng nhập" : "Đăng ký";
  document.querySelector(".toggle").textContent = isLogin
    ? "Chưa có tài khoản? Đăng ký"
    : "Đã có tài khoản? Đăng nhập";

  document.getElementById("error-message").textContent = "";
  document.getElementById("success-message").textContent = "";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("confirm-password-container").style.display = isLogin ? "none" : "block";
}

function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function handleSubmit() {
  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirm-password")
    ? document.getElementById("confirm-password").value.trim()
    : null;
  const error = document.getElementById("error-message");
  const success = document.getElementById("success-message");

  error.textContent = "";
  success.textContent = "";

  if (!username || !password || (!isLogin && !confirmPassword)) {
    error.textContent = " Vui lòng nhập đầy đủ thông tin!";
    return;
  }

  if (username.length < 4 && username !== "admin") {
    error.textContent = " Tên đăng nhập phải có ít nhất 4 ký tự!";
    return;
  }

  const users = getUsers();

  if (isLogin) {
    //  Kiểm tra nếu là admin
    if (username === "admin" && password === "123") {
      success.textContent = "Đăng nhập quản trị thành công!";
      setTimeout(() => {
        window.location.href = "admin.html";
      }, 1000);
      return;
    }

    // Đăng nhập người dùng thường
    if (users[username] && users[username] === password) {
      success.textContent = " Đăng nhập thành công!";
      setTimeout(() => {
        localStorage.setItem("currentUser", username);
        window.location.href = "index.html";
      }, 1000);
    } else {
      error.textContent = " Sai tên đăng nhập hoặc mật khẩu!";
    }
  } else {
    // Đăng ký tài khoản mới
    if (users[username]) {
      error.textContent = " Tên đăng nhập đã tồn tại!";
    } else if (password.length < 3) {
      error.textContent = " Mật khẩu phải có ít nhất 3 ký tự!";
    } else if (password !== confirmPassword) {
      error.textContent = " Mật khẩu xác nhận không khớp!";
    } else {
      users[username] = password;
      saveUsers(users);
      success.textContent = " Đăng ký thành công! Bạn có thể đăng nhập ngay.";
      setTimeout(() => toggleForm(), 1500);
    }
  }
}
