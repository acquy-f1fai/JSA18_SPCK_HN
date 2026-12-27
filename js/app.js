(() => {
  "use strict";

  const STORAGE = {
    saved: "worknest_saved_jobs_v2",
    applications: "worknest_applications_v2",
    profile: "worknest_profile_v2",
  };

  const jobs = [
    {
      id: "wn-001",
      title: "Product Designer",
      company: "Northstar Studio",
      logo: "N",
      location: "Ho Chi Minh City",
      mode: "Remote",
      type: "Full-time",
      category: "Design",
      salary: "18–25M VND",
      salaryValue: 25,
      posted: 8,
      featured: true,
      color: "#d8e9ba",
      description:
        "Help shape digital products that feel clear, useful and human. You will work closely with product and engineering to turn complex ideas into simple experiences.",
      responsibilities: [
        "Create flows, wireframes and high-fidelity UI concepts.",
        "Collaborate with product managers and engineers.",
        "Use feedback and research to improve the experience.",
      ],
      requirements: [
        "A portfolio showing thoughtful design decisions.",
        "Comfort with Figma and design systems.",
        "Clear communication and curiosity.",
      ],
    },
    {
      id: "wn-002",
      title: "Frontend Developer",
      company: "Common Ground",
      logo: "C",
      location: "Da Nang",
      mode: "Hybrid",
      type: "Full-time",
      category: "Technology",
      salary: "20–30M VND",
      salaryValue: 30,
      posted: 2,
      featured: true,
      color: "#d8d0f7",
      description:
        "Build accessible, responsive interfaces for products used every day. You will work with a small team that values good engineering and considered details.",
      responsibilities: [
        "Build and maintain responsive user interfaces.",
        "Work with design and API teams to deliver features.",
        "Write readable code and take part in reviews.",
      ],
      requirements: [
        "Solid HTML, CSS and JavaScript fundamentals.",
        "Experience with a modern frontend framework is helpful.",
        "Care for performance and accessibility.",
      ],
    },
    {
      id: "wn-003",
      title: "Content & Social Intern",
      company: "Sunday People",
      logo: "S",
      location: "Ho Chi Minh City",
      mode: "On-site",
      type: "Internship",
      category: "Marketing",
      salary: "5–7M VND",
      salaryValue: 7,
      posted: 1,
      featured: true,
      color: "#f0d5c8",
      description:
        "Support a small creative team with social content, campaign ideas and community storytelling. A good place to learn how a brand finds its voice.",
      responsibilities: [
        "Help plan and publish social content.",
        "Research trends and organise content ideas.",
        "Assist with campaign reports and community replies.",
      ],
      requirements: [
        "Strong writing and organisation skills.",
        "Interest in social media and creative communication.",
        "A curious, collaborative attitude.",
      ],
    },
    {
      id: "wn-004",
      title: "Junior Data Analyst",
      company: "Metric House",
      logo: "M",
      location: "Ha Noi",
      mode: "Hybrid",
      type: "Full-time",
      category: "Technology",
      salary: "12–18M VND",
      salaryValue: 18,
      posted: 4,
      featured: false,
      color: "#c8e6e2",
      description:
        "Turn raw information into useful stories. Work with analysts and business teams to organise datasets, build reports and answer practical questions.",
      responsibilities: [
        "Clean and organise data for analysis.",
        "Create dashboards and recurring reports.",
        "Summarise findings for non-technical teams.",
      ],
      requirements: [
        "Comfort with spreadsheets and basic SQL.",
        "Analytical thinking and attention to detail.",
        "Willingness to learn visualisation tools.",
      ],
    },
    {
      id: "wn-005",
      title: "Brand & Visual Designer",
      company: "Paperplane Creative",
      logo: "P",
      location: "Remote",
      mode: "Remote",
      type: "Contract",
      category: "Design",
      salary: "15–22M VND",
      salaryValue: 22,
      posted: 6,
      featured: false,
      color: "#e8e5b9",
      description:
        "Create visual systems and campaign assets for brands with something to say. This role combines identity work, digital design and a little experimentation.",
      responsibilities: [
        "Develop visual concepts and brand assets.",
        "Design digital campaign materials.",
        "Prepare files and document visual guidelines.",
      ],
      requirements: [
        "A portfolio with identity or campaign work.",
        "Good typography and layout fundamentals.",
        "Ability to manage feedback and deadlines.",
      ],
    },
    {
      id: "wn-006",
      title: "Marketing Assistant",
      company: "Brightside Labs",
      logo: "B",
      location: "Ho Chi Minh City",
      mode: "On-site",
      type: "Part-time",
      category: "Marketing",
      salary: "7–10M VND",
      salaryValue: 10,
      posted: 3,
      featured: false,
      color: "#d7d0f0",
      description:
        "Support campaigns, research and everyday marketing operations. Great for someone who enjoys connecting ideas with people.",
      responsibilities: [
        "Assist with campaign coordination.",
        "Prepare research and competitor notes.",
        "Help maintain content calendars.",
      ],
      requirements: [
        "Clear communication and organisation.",
        "Interest in digital marketing.",
        "Comfort using spreadsheets and presentations.",
      ],
    },
    {
      id: "wn-007",
      title: "People Operations Coordinator",
      company: "Open Field",
      logo: "O",
      location: "Da Nang",
      mode: "Hybrid",
      type: "Full-time",
      category: "Business",
      salary: "11–16M VND",
      salaryValue: 16,
      posted: 5,
      featured: false,
      color: "#e9d8ba",
      description:
        "Help create a thoughtful employee experience through clear processes, welcoming communication and reliable operational support.",
      responsibilities: [
        "Coordinate interview and onboarding schedules.",
        "Keep people records organised.",
        "Support internal events and team communication.",
      ],
      requirements: [
        "Strong organisation and follow-through.",
        "Good written and spoken communication.",
        "Discretion and attention to detail.",
      ],
    },
    {
      id: "wn-008",
      title: "UX Research Assistant",
      company: "Kindred Product Co.",
      logo: "K",
      location: "Remote",
      mode: "Remote",
      type: "Internship",
      category: "Design",
      salary: "6–9M VND",
      salaryValue: 9,
      posted: 7,
      featured: false,
      color: "#c9dce8",
      description:
        "Support research that helps teams understand what people need. Learn how to prepare studies, organise insights and share findings clearly.",
      responsibilities: [
        "Support interview and usability-test preparation.",
        "Organise notes and research findings.",
        "Help turn insights into clear summaries.",
      ],
      requirements: [
        "Interest in people, products and problem-solving.",
        "Careful note-taking and communication.",
        "Basic familiarity with design tools is a plus.",
      ],
    },
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];
  const safeParse = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const saveData = (key, value) =>
    localStorage.setItem(key, JSON.stringify(value));
  const getSaved = () => safeParse(STORAGE.saved, []);
  const getApplications = () => safeParse(STORAGE.applications, []);
  const getProfile = () => safeParse(STORAGE.profile, null);
  let activeFilter = "";
  let activityTab = "applications";
  let currentCVText = "";
  let toastTimer;

  const escapeHTML = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const notify = (message) => {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };
  const openOverlay = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };
  const closeOverlay = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (!$(".overlay.open")) document.body.classList.remove("modal-open");
  };
  const closeAllOverlays = () =>
    $$(".overlay.open").forEach((el) => closeOverlay(el.id));
  const findJob = (id) => jobs.find((job) => job.id === id);

  function updateCounts() {
    const saved = getSaved();
    const apps = getApplications();
    $("#navCount").textContent = saved.length + apps.length;
    $("#applicationCount").textContent = apps.length;
    $("#savedCount").textContent = saved.length;
  }

  function renderJobs() {
    const keyword = $("#keywordInput").value.trim().toLowerCase();
    const location = $("#locationInput").value;
    const type = $("#typeInput").value;
    const sort = $("#sortSelect").value;
    let result = jobs.filter((job) => {
      const text =
        `${job.title} ${job.company} ${job.category} ${job.description}`.toLowerCase();
      const keywordMatch = !keyword || text.includes(keyword);
      const locationMatch =
        !location ||
        (location === "Remote"
          ? job.mode === "Remote"
          : job.location === location);
      const typeMatch = !type || job.type === type;
      const filterMatch =
        !activeFilter ||
        (activeFilter === "Internship"
          ? job.type === "Internship"
          : job.mode === activeFilter);
      return keywordMatch && locationMatch && typeMatch && filterMatch;
    });
    if (sort === "newest") result.sort((a, b) => a.posted - b.posted);
    else if (sort === "salary")
      result.sort((a, b) => b.salaryValue - a.salaryValue);
    else
      result.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) || a.posted - b.posted,
      );

    $("#allCount").textContent = String(jobs.length).padStart(2, "0");
    $("#resultsLabel").textContent =
      `Showing ${result.length} ${result.length === 1 ? "opportunity" : "opportunities"}`;
    $("#jobList").innerHTML = result
      .map((job) => {
        const saved = getSaved().includes(job.id);
        return `<article class="job-card" data-job-id="${job.id}" tabindex="0" role="button" aria-label="View ${escapeHTML(job.title)} at ${escapeHTML(job.company)}" style="--logo-bg:${job.color}">
        <div class="job-logo">${escapeHTML(job.logo)}</div>
        <div class="job-main"><h3>${escapeHTML(job.title)}</h3><span class="job-company">${escapeHTML(job.company)} · ${escapeHTML(job.location)}</span><div class="job-tags"><span class="job-tag">${escapeHTML(job.mode)}</span><span class="job-tag">${escapeHTML(job.type)}</span><span class="job-tag">${escapeHTML(job.category)}</span></div></div>
        <div class="job-meta"><strong>${escapeHTML(job.salary)}</strong><span>${job.posted === 1 ? "Posted yesterday" : `Posted ${job.posted} days ago`}</span></div>
        <div class="job-meta"><strong>${escapeHTML(job.type)}</strong><span>${escapeHTML(job.mode)} work</span></div>
        <div class="job-arrow"><span class="arrow-circle">↗</span></div>
        <button class="save-job ${saved ? "saved" : ""}" data-save-id="${job.id}" aria-label="${saved ? "Remove saved job" : "Save job"}" title="${saved ? "Remove saved job" : "Save job"}">${saved ? "♥" : "♡"}</button>
      </article>`;
      })
      .join("");
    $("#emptyState").classList.toggle("hidden", result.length !== 0);
    $("#jobList").classList.toggle("hidden", result.length === 0);
    if (window.gsap && window.ScrollTrigger) {
      gsap.fromTo(
        ".job-card",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.055,
          ease: "power2.out",
          clearProps: "all",
        },
      );
    }
  }

  function openJob(id) {
    const job = findJob(id);
    if (!job) return;
    const saved = getSaved().includes(id);
    $("#jobDetailsContent").innerHTML = `
      <div class="drawer-logo" style="--logo-bg:${job.color}">${escapeHTML(job.logo)}</div>
      <span class="eyebrow">${escapeHTML(job.category)} / OPPORTUNITY ${job.id.toUpperCase()}</span>
      <h2 id="drawerTitle">${escapeHTML(job.title)}</h2><div class="drawer-company">${escapeHTML(job.company)} · ${escapeHTML(job.location)}</div>
      <div class="drawer-meta"><span>${escapeHTML(job.mode)}</span><span>${escapeHTML(job.type)}</span><span>${escapeHTML(job.category)}</span></div>
      <div class="drawer-salary">${escapeHTML(job.salary)} <span style="float:right;color:#85867c;font-size:9px">SAMPLE SALARY RANGE</span></div>
      <div class="drawer-section"><h3>About this role</h3><p>${escapeHTML(job.description)}</p></div>
      <div class="drawer-section"><h3>What you'll do</h3><ul>${job.responsibilities.map((x) => `<li>${escapeHTML(x)}</li>`).join("")}</ul></div>
      <div class="drawer-section"><h3>What helps you thrive</h3><ul>${job.requirements.map((x) => `<li>${escapeHTML(x)}</li>`).join("")}</ul></div>
      <div class="drawer-actions"><button class="button button-lime" data-apply-id="${job.id}">Apply for this role <span>↗</span></button><button class="button button-outline" data-drawer-save="${job.id}">${saved ? "♥ Saved" : "♡ Save"}</button></div>
      <p style="font:8px var(--mono);color:#8b8c82;margin-top:18px">DEMO LISTING · SAMPLE COMPANY AND ROLE DETAILS</p>`;
    openOverlay("jobOverlay");
  }

  function toggleSave(id) {
    const saved = getSaved();
    const next = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];
    saveData(STORAGE.saved, next);
    updateCounts();
    renderJobs();
    const job = findJob(id);
    notify(
      next.includes(id)
        ? `${job?.title ?? "Job"} saved to your list.`
        : "Removed from saved jobs.",
    );
    if ($("#jobOverlay").classList.contains("open")) openJob(id);
    if (
      $("#activityOverlay").classList.contains("open") &&
      activityTab === "saved"
    )
      renderActivity();
  }

  function startApplication(id) {
    const job = findJob(id);
    if (!job) return;
    closeOverlay("jobOverlay");
    $("#applyJobId").value = id;
    $("#applyJobName").textContent = `${job.title} · ${job.company}`;
    $("#applicationForm").reset();
    $("#resumeFileName").textContent =
      "PDF or DOCX · file stays on this device in this demo";
    $("#applicationForm").classList.remove("hidden");
    $("#applicationSuccess").classList.add("hidden");
    const profile = getProfile();
    if (profile) {
      $("#applicantName").value = profile.name || "";
      $("#applicantEmail").value = profile.email || "";
    }
    openOverlay("applyOverlay");
  }

  function renderActivity() {
    const content = $("#activityContent");
    const apps = getApplications();
    const saved = getSaved().map(findJob).filter(Boolean);
    if (activityTab === "applications") {
      content.innerHTML = apps.length
        ? apps
            .slice()
            .reverse()
            .map((app) => {
              const job = findJob(app.jobId);
              return `<div class="activity-row"><div class="activity-row-main"><strong>${escapeHTML(app.jobTitle || job?.title || "Job application")}</strong><small>${escapeHTML(app.company || job?.company || "")} · Submitted ${escapeHTML(app.date)}</small></div><span class="activity-status">${escapeHTML(app.status || "Received")}</span></div>`;
            })
            .join("")
        : `<div class="activity-empty"><strong>No applications yet.</strong>Your next move can start with one good match.</div>`;
    } else {
      content.innerHTML = saved.length
        ? saved
            .map(
              (job) =>
                `<div class="activity-row"><div class="activity-row-main"><strong>${escapeHTML(job.title)}</strong><small>${escapeHTML(job.company)} · ${escapeHTML(job.location)}</small></div><div class="activity-row-actions"><button data-open-saved="${job.id}">View role</button><button data-remove-saved="${job.id}">Remove</button></div></div>`,
            )
            .join("")
        : `<div class="activity-empty"><strong>No saved roles yet.</strong>Tap the heart on any job to keep it here.</div>`;
    }
    updateCounts();
  }

  function showProfile() {
    const profile = getProfile();
    $("#profileForm").reset();
    $("#profileSaved").classList.add("hidden");
    if (profile) {
      $("#profileName").value = profile.name || "";
      $("#profileEmail").value = profile.email || "";
      $("#profileRole").value = profile.role || "";
      $("#profileLocation").value = profile.location || "";
      $("#profileAbout").value = profile.about || "";
      $("#profileLink").value = profile.link || "";
    }
    openOverlay("profileOverlay");
  }

  // Search and filtering
  $("#searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    renderJobs();
    document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
  });
  ["keywordInput", "locationInput", "typeInput", "sortSelect"].forEach((id) =>
    document
      .getElementById(id)
      .addEventListener(id === "keywordInput" ? "input" : "change", renderJobs),
  );
  $("#typeFilters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    $$(".filter-pill").forEach((el) =>
      el.classList.toggle("active", el === button),
    );
    renderJobs();
  });
  $$(".popular-searches button").forEach((button) =>
    button.addEventListener("click", () => {
      $("#keywordInput").value = button.dataset.search;
      renderJobs();
      document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
    }),
  );
  $("#clearFilters").addEventListener("click", resetSearch);
  $("#resetSearch").addEventListener("click", resetSearch);
  $("#showAllJobs").addEventListener("click", (event) => {
    event.preventDefault();
    resetSearch();
  });
  $("#loadMoreButton").addEventListener("click", () => {
    resetSearch();
    notify("You are viewing all sample opportunities.");
  });
  function resetSearch() {
    $("#keywordInput").value = "";
    $("#locationInput").value = "";
    $("#typeInput").value = "";
    $("#sortSelect").value = "featured";
    activeFilter = "";
    $$(".filter-pill").forEach((el, i) =>
      el.classList.toggle("active", i === 0),
    );
    renderJobs();
    document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
  }

  // Job rows: open details, save button
  $("#jobList").addEventListener("click", (event) => {
    const save = event.target.closest("[data-save-id]");
    if (save) {
      event.stopPropagation();
      toggleSave(save.dataset.saveId);
      return;
    }
    const card = event.target.closest("[data-job-id]");
    if (card) openJob(card.dataset.jobId);
  });
  $("#jobList").addEventListener("keydown", (event) => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target.matches("[data-job-id]")
    ) {
      event.preventDefault();
      openJob(event.target.dataset.jobId);
    }
  });
  $("#jobDetailsContent").addEventListener("click", (event) => {
    const apply = event.target.closest("[data-apply-id]");
    if (apply) startApplication(apply.dataset.applyId);
    const save = event.target.closest("[data-drawer-save]");
    if (save) toggleSave(save.dataset.drawerSave);
  });
  $("#fields").addEventListener("click", (event) => {
    const card = event.target.closest("[data-category]");
    if (!card) return;
    $("#keywordInput").value = card.dataset.category;
    resetFiltersExceptKeyword();
    renderJobs();
    document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
  });
  function resetFiltersExceptKeyword() {
    $("#locationInput").value = "";
    $("#typeInput").value = "";
    $("#sortSelect").value = "featured";
    activeFilter = "";
    $$(".filter-pill").forEach((el, i) =>
      el.classList.toggle("active", i === 0),
    );
  }

  // Application form, stored locally in this browser only.
  $("#resumeFile").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    $("#resumeFileName").textContent = file
      ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} MB selected`
      : "PDF or DOCX · file stays on this device in this demo";
  });
  $("#applicationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const id = $("#applyJobId").value;
    const job = findJob(id);
    if (!job) return;
    const file = $("#resumeFile").files?.[0];
    const app = {
      id: `app-${Date.now()}`,
      jobId: id,
      jobTitle: job.title,
      company: job.company,
      name: $("#applicantName").value.trim(),
      email: $("#applicantEmail").value.trim(),
      phone: $("#applicantPhone").value.trim(),
      experience: $("#applicantExperience").value,
      message: $("#applicantMessage").value.trim(),
      resumeName: file?.name || "",
      date: new Date().toLocaleDateString(),
      status: "Received",
    };
    const applications = getApplications();
    applications.push(app);
    saveData(STORAGE.applications, applications);
    updateCounts();
    $("#applicationForm").classList.add("hidden");
    $("#applicationSuccess").classList.remove("hidden");
  });
  $("#successActivityButton").addEventListener("click", () => {
    closeOverlay("applyOverlay");
    activityTab = "applications";
    setActivityTabs();
    renderActivity();
    openOverlay("activityOverlay");
  });

  // Profile
  $("#profileButton").addEventListener("click", showProfile);
  $("#joinButton").addEventListener("click", showProfile);
  $("#buildProfileButton").addEventListener("click", showProfile);
  $("#profileForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const profile = {
      name: $("#profileName").value.trim(),
      email: $("#profileEmail").value.trim(),
      role: $("#profileRole").value.trim(),
      location: $("#profileLocation").value.trim(),
      about: $("#profileAbout").value.trim(),
      link: $("#profileLink").value.trim(),
    };
    saveData(STORAGE.profile, profile);
    $("#profileSaved").classList.remove("hidden");
    notify("Profile saved on this device.");
  });

  // Activity tabs and rows
  const openActivity = () => {
    activityTab = "applications";
    setActivityTabs();
    renderActivity();
    openOverlay("activityOverlay");
  };
  const setActivityTabs = () =>
    $$("[data-activity-tab]").forEach((button) =>
      button.classList.toggle(
        "active",
        button.dataset.activityTab === activityTab,
      ),
    );
  $("#activityNav").addEventListener("click", openActivity);
  $("#footerActivity").addEventListener("click", openActivity);
  $(".activity-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-activity-tab]");
    if (!button) return;
    activityTab = button.dataset.activityTab;
    setActivityTabs();
    renderActivity();
  });
  $("#activityContent").addEventListener("click", (event) => {
    const view = event.target.closest("[data-open-saved]");
    if (view) {
      closeOverlay("activityOverlay");
      openJob(view.dataset.openSaved);
      return;
    }
    const remove = event.target.closest("[data-remove-saved]");
    if (remove) toggleSave(remove.dataset.removeSaved);
  });

  // Quick CV builder and text download
  $("#cvButton").addEventListener("click", () => {
    const profile = getProfile();
    $("#cvForm").reset();
    $("#cvResult").classList.add("hidden");
    if (profile) {
      $("#cvName").value = profile.name || "";
      $("#cvEmail").value = profile.email || "";
      $("#cvHeadline").value = profile.role || "";
      $("#cvExperience").value = profile.about || "";
    }
    openOverlay("cvOverlay");
  });
  $("#cvForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const name = $("#cvName").value.trim();
    const email = $("#cvEmail").value.trim();
    const headline = $("#cvHeadline").value.trim();
    const skills = $("#cvSkills").value.trim();
    const experience = $("#cvExperience").value.trim();
    currentCVText = `${name.toUpperCase()}\n${headline}\n${email}\n\nPROFILE\n${experience || "Add a short professional introduction."}\n\nSKILLS\n${skills || "Add your key skills."}\n\nEDUCATION & EXPERIENCE\n${experience || "Add your education, projects or experience."}\n\nGenerated with Worknest CV Starter.`;
    $("#cvPreview").textContent = currentCVText;
    $("#cvResult").classList.remove("hidden");
  });
  $("#downloadCV").addEventListener("click", () => {
    if (!currentCVText) return;
    const blob = new Blob([currentCVText], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "worknest-cv.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify("Your CV text file is ready.");
  });

  // Overlay closing + keyboard support
  $$("[data-close]").forEach((button) =>
    button.addEventListener("click", () => closeOverlay(button.dataset.close)),
  );
  $$(".overlay").forEach((overlay) =>
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closeOverlay(overlay.id);
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllOverlays();
  });

  // Mobile navigation
  $("#mobileMenuToggle").addEventListener("click", () => {
    const nav = $("#mainNav");
    const open = nav.classList.toggle("open");
    $("#mobileMenuToggle").setAttribute("aria-expanded", String(open));
    $("#mobileMenuToggle").textContent = open ? "×" : "☰";
  });
  $$("#mainNav a").forEach((link) =>
    link.addEventListener("click", () => {
      $("#mainNav").classList.remove("open");
      $("#mobileMenuToggle").setAttribute("aria-expanded", "false");
      $("#mobileMenuToggle").textContent = "☰";
    }),
  );

  /* =========================================
   SWASH-INSPIRED KINETIC TYPOGRAPHY
========================================= */

  (() => {
    const wordStage = document.getElementById("wordStage");

    if (!wordStage) return;

    const words = ["moves", "fits", "grows", "inspires"];

    let currentIndex = 0;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Split text into animated characters
    function renderWord(word) {
      wordStage.innerHTML = Array.from(word)
        .map(
          (char, index) =>
            '<span class="swash-char" style="--char-index:' +
            index +
            '" aria-hidden="true">' +
            char +
            "</span>",
        )
        .join("");

      wordStage.setAttribute("aria-label", word);
    }

    // Initial word
    renderWord(words[0]);

    // Respect accessibility settings
    if (reduceMotion) return;

    // Change headline word
    function changeWord() {
      if (document.hidden) return;

      const nextIndex = (currentIndex + 1) % words.length;

      const nextWord = words[nextIndex];

      // GSAP animation
      if (window.gsap) {
        gsap.to(wordStage, {
          y: 25,
          autoAlpha: 0,
          filter: "blur(10px)",

          duration: 0.3,
          ease: "power2.in",

          onComplete: () => {
            currentIndex = nextIndex;

            renderWord(nextWord);

            gsap.fromTo(
              wordStage,

              {
                y: -25,
                autoAlpha: 0,
                filter: "blur(10px)",
              },

              {
                y: 0,
                autoAlpha: 1,
                filter: "blur(0px)",

                duration: 0.7,
                ease: "expo.out",
              },
            );
          },
        });
      }

      // CSS fallback
      else {
        wordStage.classList.add("swash-exit");

        setTimeout(() => {
          currentIndex = nextIndex;

          renderWord(nextWord);

          wordStage.classList.remove("swash-exit");
          wordStage.classList.add("swash-enter");

          setTimeout(() => {
            wordStage.classList.remove("swash-enter");
          }, 750);
        }, 300);
      }
    }

    // Repeat the animation
    window.setInterval(changeWord, 3400);
  })();

  // Optional GSAP enhancement. The page remains usable without the CDN.
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!reduceMotion && window.gsap) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-copy > *", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.12,
    });
    gsap.from(".hero-art", {
      y: 28,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.25,
    });
    if (window.ScrollTrigger) {
      gsap.utils
        .toArray(".reveal")
        .forEach((el) =>
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }),
        );
      gsap.to(".art-center strong", {
        y: -10,
        rotate: -3,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }
    $$(".magnetic").forEach((button) => {
      if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
        button.addEventListener("pointermove", (event) => {
          const r = button.getBoundingClientRect();
          const x = (event.clientX - r.left - r.width / 2) * 0.12;
          const y = (event.clientY - r.top - r.height / 2) * 0.12;
          gsap.to(button, { x, y, duration: 0.25, ease: "power2.out" });
        });
        button.addEventListener("pointerleave", () =>
          gsap.to(button, {
            x: 0,
            y: 0,
            duration: 0.4,
            ease: "elastic.out(1,.4)",
          }),
        );
      }
    });
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
  // Native observer fallback and lightweight scroll progress.
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    $$(".reveal").forEach((el) => observer.observe(el));
  }
  const progress = $("#scrollProgress");
  window.addEventListener(
    "scroll",
    () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    },
    { passive: true },
  );

  renderJobs();
  updateCounts();
})();

/* =====================================
   3D POSTER ORBIT ENGINE
===================================== */

(() => {
  const orbit = document.querySelector(".swash-poster-orbit");

  if (!orbit) return;

  const posters = [...orbit.querySelectorAll(".swash-poster")];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const total = posters.length;

  const TAU = Math.PI * 2;

  let animationId = null;
  let currentTime = 0;

  function render(time) {
    const mobile = window.innerWidth <= 760;

    // Orbit dimensions
    const radiusX = mobile ? 145 : 410;
    const radiusY = mobile ? 185 : 260;
    const depth = mobile ? 75 : 175;

    // Continuous rotation
    const rotation = reducedMotion ? 0 : time * 0.00013;

    posters.forEach((poster, index) => {
      const angle = (index / total) * TAU + rotation;

      // 3D elliptical coordinates
      const x = Math.sin(angle) * radiusX;
      const y = -Math.cos(angle) * radiusY;
      const z = Math.cos(angle) * depth;

      // Depth from 0 to 1
      const depthRatio = (z + depth) / (depth * 2);

      // Perspective
      const scale = 0.68 + depthRatio * 0.36;

      // Card orientation
      const rotateY = -Math.sin(angle) * 48;
      const rotateZ = Math.sin(angle) * 8;

      // Distance-based appearance
      const opacity = 0.48 + depthRatio * 0.52;

      const blur = (1 - depthRatio) * 0.6;

      // Render card
      poster.style.transform = `
        translate3d(${x}px, ${y}px, ${z}px)
        rotateY(${rotateY}deg)
        rotateZ(${rotateZ}deg)
        scale(${scale})
      `;

      poster.style.opacity = opacity;

      poster.style.filter = `blur(${blur}px)`;

      // Cards in front render above cards behind
      poster.style.zIndex = Math.round(100 + z);
    });
  }

  function animate(timestamp) {
    if (document.hidden) {
      animationId = null;
      return;
    }

    currentTime = reducedMotion ? 0 : timestamp;

    render(currentTime);

    animationId = requestAnimationFrame(animate);
  }

  function start() {
    if (animationId !== null || reducedMotion) {
      if (reducedMotion) render(0);
      return;
    }

    animationId = requestAnimationFrame(animate);
  }

  function stop() {
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  start();
})();
