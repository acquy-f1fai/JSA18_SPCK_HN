/* Hieu ung rieng cho landing page. */
(function () {
  const wordStage = document.getElementById("wordStage");
  const posters = Array.from(document.querySelectorAll(".swash-poster"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (wordStage && !reducedMotion) {
    const words = ["phù hợp", "bứt phá", "vừa vặn"];
    let index = 0;

    setInterval(function () {
      if (document.hidden) return;
      index = (index + 1) % words.length;
      wordStage.classList.add("word-changing");
      setTimeout(function () {
        wordStage.textContent = words[index];
        wordStage.classList.remove("word-changing");
      }, 250);
    }, 3200);
  }

  if (posters.length) {
    const total = posters.length;
    let frame = null;

    function draw(time) {
      const mobile = window.innerWidth <= 760;
      const radiusX = mobile ? 145 : 410;
      const radiusY = mobile ? 185 : 260;
      const depth = mobile ? 75 : 175;
      const rotation = reducedMotion ? 0 : time * 0.00013;

      posters.forEach(function (poster, index) {
        const angle = (index / total) * Math.PI * 2 + rotation;
        const x = Math.sin(angle) * radiusX;
        const y = -Math.cos(angle) * radiusY;
        const z = Math.cos(angle) * depth;
        const depthRatio = (z + depth) / (depth * 2);
        const scale = 0.68 + depthRatio * 0.36;

        poster.style.transform = "translate3d(" + x + "px," + y + "px," + z + "px) rotateY(" + (-Math.sin(angle) * 48) + "deg) rotateZ(" + (Math.sin(angle) * 8) + "deg) scale(" + scale + ")";
        poster.style.opacity = 0.48 + depthRatio * 0.52;
        poster.style.zIndex = Math.round(100 + z);
      });

      if (!reducedMotion && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function start() {
      if (frame === null && !reducedMotion) frame = requestAnimationFrame(draw);
      if (reducedMotion) draw(0);
    }

    function stop() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else start();
    });
    start();
  }

  const progress = document.getElementById("scrollProgress");
  if (progress) {
    window.addEventListener("scroll", function () {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
    }, { passive: true });
  }

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(function (item) {
      observer.observe(item);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  const featuredJobs = document.getElementById("featuredJobs");
  if (featuredJobs && window.Worknest) {
    const jobs = Worknest.getJobs().filter(function (job) { return job.featured; }).slice(0, 3);
    featuredJobs.innerHTML = jobs.map(function (job) {
      return '<a class="featured-job-card" href="job-detail.html?id=' + encodeURIComponent(job.id) + '">' +
        '<span class="featured-job-logo" style="--logo-bg:' + job.color + '">' + Worknest.escapeHTML(job.logo) + '</span>' +
        '<span class="featured-job-info"><strong>' + Worknest.escapeHTML(job.title) + '</strong><small>' + Worknest.escapeHTML(job.company) + ' · ' + Worknest.escapeHTML(job.location) + '</small><em>' + Worknest.escapeHTML(job.salary) + '</em></span><span class="featured-job-arrow">↗</span></a>';
    }).join("");
  }

  const searchForm = document.getElementById("homeSearchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const keyword = document.getElementById("homeKeyword").value.trim();
      const location = document.getElementById("homeLocation").value;
      window.location.href = "jobs.html?q=" + encodeURIComponent(keyword) + "&location=" + encodeURIComponent(location);
    });
  }

  document.querySelectorAll("[data-category-link]").forEach(function (card) {
    card.addEventListener("click", function () {
      window.location.href = "jobs.html?category=" + encodeURIComponent(card.dataset.categoryLink);
    });
  });
})();
