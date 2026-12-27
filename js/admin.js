/* Bang dieu khien quan tri demo. */
(function () {
  const $ = function (selector) { return document.querySelector(selector); };
  const adminName = "admin";
  const adminPassword = "12345@";

  const gate = $("#adminGate");
  const app = $("#adminApp");

  function openDashboard() {
    gate.classList.add("hidden");
    app.classList.remove("hidden");
    renderDashboard();
  }

  function renderDashboard() {
    const jobs = Worknest.getJobs();
    const applications = Worknest.getApplications();
    const users = Worknest.getUsers();

    $("#adminJobCount").textContent = jobs.length;
    $("#adminAppCount").textContent = applications.length;
    $("#adminUserCount").textContent = users.length;

    renderApplications();
    renderJobs();
  }

  function renderApplications() {
    const applications = Worknest.getApplications().slice().reverse();
    const body = $("#adminApplications");

    if (!applications.length) {
      body.innerHTML = '<tr><td colspan="5" class="admin-empty-cell">Chưa có đơn ứng tuyển nào được gửi.</td></tr>';
      return;
    }

    body.innerHTML = applications.map(function (item) {
      return '<tr><td><strong>' + Worknest.escapeHTML(item.name) + '</strong><small>' + Worknest.escapeHTML(item.email) + '</small></td>' +
        '<td>' + Worknest.escapeHTML(item.jobTitle) + '<small>' + Worknest.escapeHTML(item.company) + '</small></td>' +
        '<td>' + Worknest.escapeHTML(item.date) + '</td><td><select class="status-select" data-app-status="' + Worknest.escapeHTML(item.id) + '"><option ' + (item.status === "Mới" ? "selected" : "") + '>Mới</option><option ' + (item.status === "Đang xem xét" ? "selected" : "") + '>Đang xem xét</option><option ' + (item.status === "Phỏng vấn" ? "selected" : "") + '>Phỏng vấn</option><option ' + (item.status === "Đã từ chối" ? "selected" : "") + '>Đã từ chối</option></select></td>' +
        '<td><button class="table-delete" type="button" data-delete-app="' + Worknest.escapeHTML(item.id) + '" aria-label="Xóa đơn">×</button></td></tr>';
    }).join("");
  }

  function renderJobs() {
    const jobs = Worknest.getJobs();
    const extras = Worknest.read(Worknest.STORAGE.extraJobs, []);
    const list = $("#adminJobList");

    list.innerHTML = jobs.map(function (job) {
      const isCustom = extras.some(function (extra) { return extra.id === job.id; });
      return '<article class="admin-job-row"><span class="admin-job-logo" style="--logo-bg:' + job.color + '">' + Worknest.escapeHTML(job.logo) + '</span><div><strong>' + Worknest.escapeHTML(job.title) + '</strong><small>' + Worknest.escapeHTML(job.company) + ' · ' + Worknest.escapeHTML(job.location) + '</small></div><span class="admin-job-salary">' + Worknest.escapeHTML(job.salary) + '</span>' + (isCustom ? '<button class="table-delete" type="button" data-delete-job="' + Worknest.escapeHTML(job.id) + '" aria-label="Xóa vị trí">×</button>' : '<span class="admin-default-tag">MẶC ĐỊNH</span>') + '</article>';
    }).join("");
  }

  if (Worknest.read(Worknest.STORAGE.admin, false) === true) openDashboard();

  $("#adminLoginForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const username = $("#adminUsername").value.trim().toLowerCase();
    const password = $("#adminPassword").value;
    const error = $("#adminLoginError");

    if (username !== adminName || password !== adminPassword) {
      error.classList.remove("hidden");
      return;
    }

    Worknest.write(Worknest.STORAGE.admin, true);
    error.classList.add("hidden");
    openDashboard();
  });

  $("#adminLogout").addEventListener("click", function () {
    localStorage.removeItem(Worknest.STORAGE.admin);
    window.location.href = "index.html";
  });

  $("#toggleJobForm").addEventListener("click", function () {
    const form = $("#adminJobForm");
    form.classList.toggle("hidden");
    this.innerHTML = form.classList.contains("hidden") ? 'Thêm vị trí <span>＋</span>' : 'Đóng biểu mẫu <span>×</span>';
  });

  $("#adminJobForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const extras = Worknest.read(Worknest.STORAGE.extraJobs, []);
    const title = $("#newJobTitle").value.trim();
    const company = $("#newJobCompany").value.trim();
    const location = $("#newJobLocation").value.trim();
    const salary = $("#newJobSalary").value.trim();

    extras.push({
      id: "wn-custom-" + Date.now(), title: title, company: company,
      logo: company.charAt(0).toUpperCase(), location: location,
      mode: $("#newJobMode").value, type: $("#newJobType").value,
      category: $("#newJobCategory").value, salary: salary,
      salaryValue: parseInt(salary.match(/\d+/)?.[0] || "0", 10), posted: 0,
      featured: false, color: "#d8e9ba", summary: $("#newJobSummary").value.trim(),
      description: $("#newJobDescription").value.trim(),
      duties: ["Thực hiện các nhiệm vụ theo mô tả công việc.", "Phối hợp với các thành viên trong nhóm."],
      requirements: ["Có tinh thần học hỏi và trách nhiệm.", "Có kỹ năng phù hợp với vị trí ứng tuyển."]
    });

    Worknest.write(Worknest.STORAGE.extraJobs, extras);
    this.reset();
    this.classList.add("hidden");
    $("#toggleJobForm").innerHTML = 'Thêm vị trí <span>＋</span>';
    renderDashboard();
    window.showToast("Đã thêm vị trí việc làm mẫu.");
  });

  $("#adminApplications").addEventListener("change", function (event) {
    const select = event.target.closest("[data-app-status]");
    if (!select) return;
    const applications = Worknest.getApplications();
    const item = applications.find(function (application) { return application.id === select.dataset.appStatus; });
    if (!item) return;
    item.status = select.value;
    Worknest.write(Worknest.STORAGE.applications, applications);
    window.showToast("Đã cập nhật trạng thái hồ sơ.");
  });

  document.addEventListener("click", function (event) {
    const deleteApp = event.target.closest("[data-delete-app]");
    if (deleteApp) {
      const apps = Worknest.getApplications().filter(function (item) { return item.id !== deleteApp.dataset.deleteApp; });
      Worknest.write(Worknest.STORAGE.applications, apps);
      renderDashboard();
      window.showToast("Đã xóa đơn ứng tuyển.");
    }

    const deleteJob = event.target.closest("[data-delete-job]");
    if (deleteJob) {
      const extras = Worknest.read(Worknest.STORAGE.extraJobs, []).filter(function (job) { return job.id !== deleteJob.dataset.deleteJob; });
      Worknest.write(Worknest.STORAGE.extraJobs, extras);
      renderDashboard();
      window.showToast("Đã xóa vị trí việc làm.");
    }
  });
})();
