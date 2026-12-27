/* Du lieu dung chung cho cac trang Worknest. */
(function () {
  const jobs = [
    {
      id: "wn-001", title: "Nhà thiết kế sản phẩm", company: "Northstar Studio", logo: "N",
      location: "TP. Hồ Chí Minh", mode: "Từ xa", type: "Toàn thời gian", category: "Thiết kế",
      salary: "18–25 triệu/tháng", salaryValue: 25, posted: 8, featured: true, color: "#d8e9ba",
      summary: "Thiết kế trải nghiệm số rõ ràng, hữu ích và gần gũi với người dùng.",
      description: "Bạn sẽ làm việc cùng nhóm sản phẩm và kỹ thuật để biến những ý tưởng phức tạp thành trải nghiệm số đơn giản, dễ sử dụng.",
      duties: ["Thiết kế luồng trải nghiệm, wireframe và giao diện hoàn chỉnh.", "Phối hợp với quản lý sản phẩm và lập trình viên.", "Tiếp nhận phản hồi và cải thiện trải nghiệm người dùng."],
      requirements: ["Có portfolio thể hiện tư duy thiết kế.", "Biết sử dụng Figma và hiểu về design system.", "Giao tiếp rõ ràng, chủ động học hỏi."]
    },
    {
      id: "wn-002", title: "Lập trình viên Frontend", company: "Common Ground", logo: "C",
      location: "Đà Nẵng", mode: "Kết hợp", type: "Toàn thời gian", category: "Công nghệ",
      salary: "20–30 triệu/tháng", salaryValue: 30, posted: 2, featured: true, color: "#d8d0f7",
      summary: "Xây dựng giao diện web thân thiện, dễ tiếp cận và hoạt động tốt trên mọi thiết bị.",
      description: "Tham gia xây dựng giao diện cho các sản phẩm số được sử dụng hằng ngày. Nhóm đề cao chất lượng code, khả năng phối hợp và sự chỉn chu trong từng chi tiết.",
      duties: ["Xây dựng và duy trì giao diện web responsive.", "Phối hợp với nhóm thiết kế và API để phát triển tính năng.", "Viết code dễ đọc và tham gia review code."],
      requirements: ["Nắm chắc HTML, CSS và JavaScript.", "Biết một framework frontend là lợi thế.", "Quan tâm đến hiệu năng và khả năng truy cập."]
    },
    {
      id: "wn-003", title: "Thực tập sinh Content & Social", company: "Sunday People", logo: "S",
      location: "TP. Hồ Chí Minh", mode: "Tại văn phòng", type: "Thực tập", category: "Marketing",
      salary: "5–7 triệu/tháng", salaryValue: 7, posted: 1, featured: true, color: "#f0d5c8",
      summary: "Hỗ trợ đội ngũ sáng tạo với nội dung mạng xã hội và ý tưởng chiến dịch.",
      description: "Đồng hành cùng một đội ngũ sáng tạo trong việc phát triển nội dung, nghiên cứu xu hướng và xây dựng cộng đồng. Đây là vị trí phù hợp để học hỏi về cách một thương hiệu giao tiếp với mọi người.",
      duties: ["Hỗ trợ lên kế hoạch và đăng tải nội dung.", "Nghiên cứu xu hướng và sắp xếp ý tưởng.", "Hỗ trợ báo cáo chiến dịch và phản hồi cộng đồng."],
      requirements: ["Có khả năng viết và sắp xếp công việc tốt.", "Quan tâm đến mạng xã hội và truyền thông sáng tạo.", "Ham học hỏi và có tinh thần hợp tác."]
    },
    {
      id: "wn-004", title: "Chuyên viên phân tích dữ liệu", company: "Metric House", logo: "M",
      location: "Hà Nội", mode: "Kết hợp", type: "Toàn thời gian", category: "Công nghệ",
      salary: "12–18 triệu/tháng", salaryValue: 18, posted: 4, featured: false, color: "#c8e6e2",
      summary: "Biến dữ liệu thô thành thông tin dễ hiểu để hỗ trợ quyết định.",
      description: "Làm việc cùng các chuyên viên phân tích và nhóm kinh doanh để tổ chức dữ liệu, xây dựng báo cáo và trả lời những câu hỏi thực tế.",
      duties: ["Làm sạch và sắp xếp dữ liệu.", "Tạo dashboard và báo cáo định kỳ.", "Tóm tắt kết quả cho các nhóm không chuyên kỹ thuật."],
      requirements: ["Sử dụng được bảng tính và SQL cơ bản.", "Có tư duy phân tích và chú ý đến chi tiết.", "Sẵn sàng học các công cụ trực quan hóa dữ liệu."]
    },
    {
      id: "wn-005", title: "Thiết kế thương hiệu & hình ảnh", company: "Paperplane Creative", logo: "P",
      location: "Từ xa", mode: "Từ xa", type: "Hợp đồng", category: "Thiết kế",
      salary: "15–22 triệu/tháng", salaryValue: 22, posted: 6, featured: false, color: "#e8e5b9",
      summary: "Phát triển hệ thống hình ảnh và tài sản truyền thông cho thương hiệu.",
      description: "Sáng tạo hệ thống nhận diện và hình ảnh chiến dịch cho những thương hiệu có câu chuyện riêng. Công việc kết hợp thiết kế nhận diện, thiết kế số và thử nghiệm ý tưởng mới.",
      duties: ["Phát triển ý tưởng hình ảnh và tài sản thương hiệu.", "Thiết kế ấn phẩm cho chiến dịch số.", "Chuẩn bị file và tài liệu hướng dẫn nhận diện."],
      requirements: ["Có portfolio về nhận diện hoặc chiến dịch.", "Nắm được typography và bố cục.", "Biết tiếp nhận phản hồi và quản lý thời hạn."]
    },
    {
      id: "wn-006", title: "Trợ lý Marketing", company: "Brightside Labs", logo: "B",
      location: "TP. Hồ Chí Minh", mode: "Tại văn phòng", type: "Bán thời gian", category: "Marketing",
      salary: "7–10 triệu/tháng", salaryValue: 10, posted: 3, featured: false, color: "#d7d0f0",
      summary: "Hỗ trợ chiến dịch, nghiên cứu thị trường và công việc marketing hằng ngày.",
      description: "Hỗ trợ triển khai chiến dịch, nghiên cứu và các hoạt động marketing thường nhật. Vị trí phù hợp với người thích kết nối ý tưởng và con người.",
      duties: ["Hỗ trợ điều phối các chiến dịch.", "Chuẩn bị nghiên cứu và ghi chú đối thủ.", "Cập nhật lịch nội dung và tiến độ công việc."],
      requirements: ["Giao tiếp và sắp xếp công việc rõ ràng.", "Quan tâm đến marketing số.", "Sử dụng được bảng tính và công cụ thuyết trình."]
    },
    {
      id: "wn-007", title: "Điều phối vận hành nhân sự", company: "Open Field", logo: "O",
      location: "Đà Nẵng", mode: "Kết hợp", type: "Toàn thời gian", category: "Kinh doanh",
      salary: "11–16 triệu/tháng", salaryValue: 16, posted: 5, featured: false, color: "#e9d8ba",
      summary: "Xây dựng trải nghiệm nhân viên thông qua quy trình rõ ràng và giao tiếp tốt.",
      description: "Hỗ trợ trải nghiệm nhân viên bằng những quy trình rõ ràng, giao tiếp thân thiện và hoạt động vận hành ổn định.",
      duties: ["Điều phối lịch phỏng vấn và hội nhập nhân viên.", "Sắp xếp và cập nhật hồ sơ nhân sự.", "Hỗ trợ sự kiện nội bộ và truyền thông nhóm."],
      requirements: ["Có khả năng tổ chức và theo sát công việc.", "Giao tiếp tốt bằng văn bản và lời nói.", "Cẩn thận và có ý thức bảo mật thông tin."]
    },
    {
      id: "wn-008", title: "Trợ lý nghiên cứu UX", company: "Kindred Product Co.", logo: "K",
      location: "Từ xa", mode: "Từ xa", type: "Thực tập", category: "Thiết kế",
      salary: "6–9 triệu/tháng", salaryValue: 9, posted: 7, featured: false, color: "#c9dce8",
      summary: "Hỗ trợ nghiên cứu để hiểu rõ hơn nhu cầu và hành vi người dùng.",
      description: "Hỗ trợ nhóm nghiên cứu tìm hiểu nhu cầu của người dùng. Bạn sẽ học cách chuẩn bị buổi nghiên cứu, tổ chức thông tin và trình bày kết quả rõ ràng.",
      duties: ["Chuẩn bị phỏng vấn và bài kiểm tra khả năng sử dụng.", "Tổ chức ghi chú và kết quả nghiên cứu.", "Tóm tắt insight thành nội dung dễ hiểu."],
      requirements: ["Quan tâm đến con người, sản phẩm và giải quyết vấn đề.", "Ghi chép cẩn thận và giao tiếp tốt.", "Biết công cụ thiết kế cơ bản là một lợi thế."]
    }
  ];

  const STORAGE = {
    extraJobs: "worknest_extra_jobs_v1",
    saved: "worknest_saved_jobs_v3",
    applications: "worknest_applications_v3",
    users: "worknest_users_v3",
    session: "worknest_session_v3",
    admin: "worknest_admin_session_v3"
  };

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch (error) { return fallback; }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getJobs() {
    return jobs.concat(read(STORAGE.extraJobs, []));
  }

  function findJob(id) {
    return getJobs().find(function (job) { return job.id === id; });
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function getSaved() { return read(STORAGE.saved, []); }
  function getApplications() { return read(STORAGE.applications, []); }
  function getUsers() { return read(STORAGE.users, []); }
  function getSession() { return read(STORAGE.session, null); }

  function toggleSaved(id) {
    const saved = getSaved();
    const next = saved.includes(id) ? saved.filter(function (item) { return item !== id; }) : saved.concat(id);
    write(STORAGE.saved, next);
    return next.includes(id);
  }

  window.Worknest = {
    jobs: jobs,
    STORAGE: STORAGE,
    read: read,
    write: write,
    getJobs: getJobs,
    findJob: findJob,
    escapeHTML: escapeHTML,
    getSaved: getSaved,
    toggleSaved: toggleSaved,
    getApplications: getApplications,
    getUsers: getUsers,
    getSession: getSession
  };
})();
