/* Dang nhap va dang ky tai khoan demo. */
(function () {
  const adminName = "admin";
  const adminPassword = "12345@";
  const storage = Worknest.STORAGE;

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const username = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const error = document.getElementById("loginError");

      if (username.toLowerCase() === adminName && password === adminPassword) {
        Worknest.write(storage.admin, true);
        window.location.href = "admin.html";
        return;
      }

      const user = Worknest.getUsers().find(function (item) {
        return item.email.toLowerCase() === username.toLowerCase() && item.password === password;
      });

      if (!user) {
        error.classList.remove("hidden");
        return;
      }

      error.classList.add("hidden");
      Worknest.write(storage.session, { name: user.name, email: user.email });
      window.location.href = "index.html";
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("registerName").value.trim();
      const email = document.getElementById("registerEmail").value.trim().toLowerCase();
      const password = document.getElementById("registerPassword").value;
      const confirm = document.getElementById("registerConfirm").value;
      const error = document.getElementById("registerError");
      const users = Worknest.getUsers();

      if (password !== confirm) {
        error.textContent = "Mật khẩu nhập lại chưa khớp.";
        error.classList.remove("hidden");
        return;
      }
      if (users.some(function (user) { return user.email.toLowerCase() === email; })) {
        error.textContent = "Email này đã được đăng ký trên trình duyệt hiện tại.";
        error.classList.remove("hidden");
        return;
      }

      users.push({ name: name, email: email, password: password, createdAt: new Date().toLocaleDateString("vi-VN") });
      Worknest.write(storage.users, users);
      Worknest.write(storage.session, { name: name, email: email });
      window.location.href = "index.html";
    });
  }
})();
