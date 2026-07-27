document.addEventListener("DOMContentLoaded", () => {
  // Accessibility: skip-to-content link (WCAG 2.4.1) — inserted first so it's the first tab stop
  const mainEl = document.querySelector("main");
  if (mainEl) {
    if (!mainEl.id) mainEl.id = "main-content";
    if (!document.querySelector(".skip-link")) {
      const skip = document.createElement("a");
      skip.href = "#" + mainEl.id;
      skip.className = "skip-link";
      skip.textContent = "Skip to content";
      document.body.insertBefore(skip, document.body.firstChild);
    }
  }

  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const preferenceKeys = {
    simple: "yes-simple-view",
    largeText: "yes-large-text",
    reducedMotion: "yes-reduced-motion"
  };

  function applyPreferenceClasses() {
    document.body.classList.toggle("simple-view", localStorage.getItem(preferenceKeys.simple) === "true");
    document.body.classList.toggle("large-text", localStorage.getItem(preferenceKeys.largeText) === "true");
    document.body.classList.toggle("reduced-motion", localStorage.getItem(preferenceKeys.reducedMotion) === "true");
  }

  function buildPreferenceControls() {
    const panel = document.createElement("aside");
    panel.className = "access-tools";
    panel.setAttribute("aria-label", "Display preferences");
    panel.innerHTML = `
      <button class="access-tools__toggle" type="button" aria-expanded="false">View options</button>
      <div class="access-tools__panel" hidden>
        <label><input type="checkbox" data-pref="simple"> Simple view</label>
        <label><input type="checkbox" data-pref="largeText"> Larger text</label>
        <label><input type="checkbox" data-pref="reducedMotion"> Reduce motion</label>
      </div>
    `;
    document.body.appendChild(panel);

    const toggle = panel.querySelector(".access-tools__toggle");
    const controls = panel.querySelector(".access-tools__panel");
    toggle.addEventListener("click", () => {
      const open = controls.hidden;
      controls.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    panel.querySelectorAll("[data-pref]").forEach((input) => {
      const key = preferenceKeys[input.dataset.pref];
      input.checked = localStorage.getItem(key) === "true";
      input.addEventListener("change", () => {
        localStorage.setItem(key, input.checked ? "true" : "false");
        applyPreferenceClasses();
      });
    });
  }

  applyPreferenceClasses();
  buildPreferenceControls();

  if (nav) {
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      nav.classList.toggle("scrolled", y > 20);
      // Auto-hide: tuck away when scrolling down, reveal when scrolling up or near top.
      if (y > 220 && y > lastY + 4) nav.classList.add("nav-tuck");
      else if (y < lastY - 4 || y < 220) nav.classList.remove("nav-tuck");
      lastY = y;
    }, { passive: true });
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
    });
  }

  const subject = new URLSearchParams(window.location.search).get("subject");
  const subjectInput = document.querySelector("[data-subject-input]");
  if (subject && subjectInput) {
    const hasOption = Array.from(subjectInput.options || []).some((option) => option.value === subject);
    if (!hasOption && subjectInput.tagName === "SELECT") {
      subjectInput.add(new Option(subject, subject));
    }
    subjectInput.value = subject;
  }

  const emailForm = document.querySelector("[data-email-form]");
  if (emailForm) {
    emailForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(emailForm);
      const to = emailForm.dataset.contactEmail || "hello@yes.com";
      const entries = Array.from(formData.entries())
        .filter(([, value]) => String(value || "").trim())
        .map(([key, value]) => {
          const field = emailForm.querySelector(`[name="${CSS.escape(key)}"]`);
          const label = field?.closest(".form-row, .form-field")?.querySelector("label")?.textContent?.replace("*", "").trim();
          const title = label || key.replace(/[-_]/g, " ");
          return `${title}: ${value}`;
        });
      const topic = formData.get("subject") || "Question for YES";
      const body = [
        "This message was prepared from the YES website.",
        "",
        ...entries,
        "",
        "No pressure note: sending this does not commit me to attend, RSVP, disclose a diagnosis, or explain more than I want to."
      ].join("\n");
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
      const note = emailForm.querySelector("[data-form-note]");
      if (note) note.textContent = "Your email app should open with a draft. If it does not, email hello@yes.com directly.";
    });
  }
});
