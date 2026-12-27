/* Trang danh sach viec lam: tim kiem, loc va luu cong viec. */
(function () {
  const $ = function (selector) { return document.querySelector(selector); };
  const params = new URLSearchParams(window.location.search);

  const keywordInput = $("#jobKeyword");
  const locationInput = $("#jobLocation");
  const modeInput = $("#jobMode");
  const typeInput = $("#jobType");
  const categoryInput = $("#jobCategory");
  const sortInput = $("#jobSort");
  const list = $("#jobsCardList");
  const empty = $("#jobsEmpty");

  keywordInput.value = params.get("q") || "";
  locationInput.value = params.get("location") || "";
  categoryInput.value = params.get("category") || "";

  function makeCard(job) {
    const saved = Worknest.getSaved().includes(job.id);
    return '<article class="job-result-card">' +
      '<div class="job-result-top"><span class="job-logo" style="--logo-bg:' + job.color + '">' + Worknest.escapeHTML(job.logo) + '</span><span class="job-result-label">' + (job.featured ? 'NỔI BẬT' : 'CƠ HỘI MỚI') + '</span>' +
      '<button class="save-job ' + (saved ? 'saved' : '') + '" type="button" data-save-job="' + Worknest.escapeHTML(job.id) + '" aria-label="Lưu việc làm">' + (saved ? '♥' : '♡') + '</button></div>' +
      '<a class="job-result-title" href="job-detail.html?id=' + encodeURIComponent(job.id) + '">' + Worknest.escapeHTML(job.title) + '</a>' +
      '<p class="job-result-company">' + Worknest.escapeHTML(job.company) + ' <span>·</span> ' + Worknest.escapeHTML(job.location) + '</p>' +
      '<p class="job-result-summary">' + Worknest.escapeHTML(job.summary || job.description) + '</p>' +
      '<div class="job-result-tags"><span>' + Worknest.escapeHTML(job.mode) + '</span><span>' + Worknest.escapeHTML(job.type) + '</span><span>' + Worknest.escapeHTML(job.category) + '</span></div>' +
      '<div class="job-result-bottom"><strong>' + Worknest.escapeHTML(job.salary) + '</strong><a href="job-detail.html?id=' + encodeURIComponent(job.id) + '">Xem chi tiết ↗</a></div>' +
      '</article>';
  }

  function render() {
    const keyword = keywordInput.value.trim().toLocaleLowerCase("vi");
    const location = locationInput.value;
    const mode = modeInput.value;
    const type = typeInput.value;
    const category = categoryInput.value;
    const sort = sortInput.value;

    let jobs = Worknest.getJobs().filter(function (job) {
      const searchable = [job.title, job.company, job.location, job.category, job.summary, job.description].join(" ").toLocaleLowerCase("vi");
      const isLocation = !location || (location === "Từ xa" ? job.mode === "Từ xa" : job.location === location);
      return (!keyword || searchable.includes(keyword)) && isLocation && (!mode || job.mode === mode) && (!type || job.type === type) && (!category || job.category === category);
    });

    if (sort === "newest") jobs.sort(function (a, b) { return a.posted - b.posted; });
    if (sort === "salary") jobs.sort(function (a, b) { return b.salaryValue - a.salaryValue; });
    if (sort === "featured") jobs.sort(function (a, b) { return Number(b.featured) - Number(a.featured) || a.posted - b.posted; });

    $("#jobResultCount").textContent = "Tìm thấy " + jobs.length + " vị trí phù hợp";
    list.innerHTML = jobs.map(makeCard).join("");
    empty.classList.toggle("hidden", jobs.length > 0);
    list.classList.toggle("hidden", jobs.length === 0);
  }

  function resetFilters() {
    keywordInput.value = "";
    locationInput.value = "";
    modeInput.value = "";
    typeInput.value = "";
    categoryInput.value = "";
    sortInput.value = "featured";
    render();
  }

  [keywordInput, locationInput, modeInput, typeInput, categoryInput, sortInput].forEach(function (input) {
    input.addEventListener(input === keywordInput ? "input" : "change", render);
  });

  $("#searchJobsButton").addEventListener("click", render);
  $("#clearJobFilters").addEventListener("click", resetFilters);
  $("#resetJobsButton").addEventListener("click", resetFilters);

  list.addEventListener("click", function (event) {
    const button = event.target.closest("[data-save-job]");
    if (!button) return;
    const nowSaved = Worknest.toggleSaved(button.dataset.saveJob);
    button.classList.toggle("saved", nowSaved);
    button.textContent = nowSaved ? "♥" : "♡";
    window.showToast(nowSaved ? "Đã lưu công việc." : "Đã bỏ lưu công việc.");
  });

  render();
})();
