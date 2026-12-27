/* Trang chi tiet cong viec va gui don ung tuyen. */
(function () {
  const params = new URLSearchParams(window.location.search);
  const job = Worknest.findJob(params.get("id"));
  const container = document.getElementById("jobDetailContent");

  if (!job) {
    container.innerHTML = '<div class="empty-state detail-empty"><span class="empty-icon">⌕</span><h3>Không tìm thấy công việc.</h3><p>Vị trí này có thể đã bị gỡ khỏi danh sách.</p><a class="button button-dark" href="jobs.html">Quay lại tìm việc <span>↗</span></a></div>';
    return;
  }

  const safe = Worknest.escapeHTML;
  const saved = Worknest.getSaved().includes(job.id);
  const listItems = function (items) {
    return (items || []).map(function (item) { return "<li>" + safe(item) + "</li>"; }).join("");
  };

  container.innerHTML = '<div class="detail-layout">' +
    '<article class="detail-main-content"><div class="detail-company-row"><span class="detail-company-logo" style="--logo-bg:' + job.color + '">' + safe(job.logo) + '</span><div><strong>' + safe(job.company) + '</strong><small>' + safe(job.location) + ' · Tin tuyển dụng minh họa</small></div></div>' +
    '<span class="eyebrow">' + safe(job.category) + ' / ' + safe(job.type) + '</span><h1>' + safe(job.title) + '</h1><p class="detail-summary">' + safe(job.summary || job.description) + '</p>' +
    '<div class="detail-tags"><span>' + safe(job.mode) + '</span><span>' + safe(job.type) + '</span><span>' + safe(job.category) + '</span></div>' +
    '<section class="detail-section"><span class="eyebrow">01 / GIỚI THIỆU VỊ TRÍ</span><h2>Về công việc này</h2><p>' + safe(job.description) + '</p></section>' +
    '<section class="detail-section"><span class="eyebrow">02 / TRÁCH NHIỆM</span><h2>Bạn sẽ làm gì?</h2><ul>' + listItems(job.duties) + '</ul></section>' +
    '<section class="detail-section"><span class="eyebrow">03 / YÊU CẦU</span><h2>Điều chúng tôi tìm kiếm</h2><ul>' + listItems(job.requirements) + '</ul></section>' +
    '<div class="detail-disclaimer">LƯU Ý: ĐÂY LÀ TIN TUYỂN DỤNG MẪU TRONG BẢN DEMO, KHÔNG PHẢI VỊ TRÍ ĐANG TUYỂN DỤNG THẬT.</div></article>' +
    '<aside class="detail-aside"><div class="apply-card"><span class="eyebrow">TỔNG QUAN CÔNG VIỆC</span><div class="apply-salary"><small>MỨC LƯƠNG THAM KHẢO</small><strong>' + safe(job.salary) + '</strong></div><div class="apply-info-row"><span>Địa điểm</span><strong>' + safe(job.location) + '</strong></div><div class="apply-info-row"><span>Hình thức</span><strong>' + safe(job.mode) + '</strong></div><div class="apply-info-row"><span>Loại công việc</span><strong>' + safe(job.type) + '</strong></div><button class="button button-lime apply-now-button" id="showApplyForm" type="button">Ứng tuyển vị trí này <span>↗</span></button><button class="button button-outline save-detail-button" id="saveDetailJob" type="button">' + (saved ? "♥ Đã lưu công việc" : "♡ Lưu công việc") + '</button><p>Thông tin được lưu trên thiết bị này trong bản demo.</p></div><div class="detail-aside-note"><span>✳</span><strong>Hãy đọc kỹ mô tả.</strong><p>Đối chiếu yêu cầu, hình thức làm việc và mức lương trước khi gửi hồ sơ.</p></div></aside></div>' +
    '<section class="apply-form-section hidden" id="applyFormSection"><div><span class="eyebrow">GỬI HỒ SƠ / WORKNEST</span><h2>Một bước<br><em>tiến về phía trước.</em></h2><p>Điền thông tin bên dưới để lưu đơn ứng tuyển vào bản demo.</p></div><form id="applicationForm" class="stacked-form"><input type="hidden" id="applyJobId" value="' + safe(job.id) + '"><label>Họ và tên<input id="applicantName" required maxlength="80" placeholder="Tên của bạn"></label><label>Email<input id="applicantEmail" type="email" required placeholder="ban@example.com"></label><label>Số điện thoại<input id="applicantPhone" type="tel" maxlength="24" placeholder="Số điện thoại"></label><label>Kinh nghiệm<select id="applicantExperience"><option>Chưa có kinh nghiệm</option><option>Thực tập / Sinh viên</option><option>Dưới 1 năm</option><option>1–3 năm</option><option>Trên 3 năm</option></select></label><label>Giới thiệu ngắn<textarea id="applicantMessage" rows="4" maxlength="1200" required placeholder="Vì sao bạn quan tâm đến vị trí này?"></textarea></label><label class="file-drop"><input id="applicantCV" type="file" accept=".pdf,.doc,.docx"><span class="file-symbol">＋</span><span><strong>Chọn CV (không bắt buộc)</strong><small id="cvFileName">PDF hoặc DOCX · không tải lên máy chủ</small></span><span class="file-browse">Chọn tệp</span></label><label class="consent-check"><input type="checkbox" id="applicationConsent" required><span>Tôi hiểu đây là bản demo và thông tin chỉ được lưu trong trình duyệt hiện tại.</span></label><button class="button button-dark form-submit" type="submit">Gửi đơn ứng tuyển <span>↗</span></button><p class="form-error hidden" id="applicationError" role="alert"></p></form></section>';

  document.getElementById("showApplyForm").addEventListener("click", function () {
    const formSection = document.getElementById("applyFormSection");
    formSection.classList.remove("hidden");
    formSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("saveDetailJob").addEventListener("click", function () {
    const nowSaved = Worknest.toggleSaved(job.id);
    this.textContent = nowSaved ? "♥ Đã lưu công việc" : "♡ Lưu công việc";
    window.showToast(nowSaved ? "Đã lưu công việc." : "Đã bỏ lưu công việc.");
  });

  document.getElementById("applicantCV").addEventListener("change", function () {
    const file = this.files[0];
    document.getElementById("cvFileName").textContent = file ? file.name + " · " + (file.size / 1024 / 1024).toFixed(2) + " MB" : "PDF hoặc DOCX · không tải lên máy chủ";
  });

  document.getElementById("applicationForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const file = document.getElementById("applicantCV").files[0];
    const applications = Worknest.getApplications();
    applications.push({
      id: "app-" + Date.now(), jobId: job.id, jobTitle: job.title, company: job.company,
      name: document.getElementById("applicantName").value.trim(),
      email: document.getElementById("applicantEmail").value.trim(),
      phone: document.getElementById("applicantPhone").value.trim(),
      experience: document.getElementById("applicantExperience").value,
      message: document.getElementById("applicantMessage").value.trim(),
      resumeName: file ? file.name : "", date: new Date().toLocaleDateString("vi-VN"), status: "Mới"
    });
    Worknest.write(Worknest.STORAGE.applications, applications);
    form.reset();
    document.getElementById("cvFileName").textContent = "PDF hoặc DOCX · không tải lên máy chủ";
    window.showToast("Đã lưu đơn ứng tuyển trong bản demo.");
    form.innerHTML = '<div class="application-success"><span>✓</span><h3>Hồ sơ đã được ghi nhận.</h3><p>Đơn ứng tuyển mẫu đã được lưu trên thiết bị này. Bạn có thể quay lại danh sách việc làm.</p><a class="button button-dark" href="jobs.html">Khám phá việc làm khác <span>↗</span></a></div>';
  });
})();
