// FURnature site interactions
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Year in footer
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Loader
  const loader = $("[data-loader]");
  window.addEventListener("load", () => {
    if (!loader) return;
    loader.classList.add("hidden");
    window.setTimeout(() => loader.remove(), 500);
  });

  // Nav scroll styling (optional)
  const nav = $("#site-nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  const toggleBtn = $(".nav-toggle");
  const navLinks = $(".nav-links");
  const closeNav = () => {
    if (!toggleBtn || !navLinks) return;
    toggleBtn.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  };
  const openNav = () => {
    if (!toggleBtn || !navLinks) return;
    toggleBtn.setAttribute("aria-expanded", "true");
    navLinks.classList.add("open");
  };

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      expanded ? closeNav() : openNav();
    });

    // Close when clicking a link
    $$("a", navLinks).forEach((a) => a.addEventListener("click", closeNav));

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (navLinks.contains(target) || toggleBtn.contains(target)) return;
      closeNav();
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  // Reveal on scroll
  const revealEls = $$(".reveal");
  if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.18 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  // Toast helper
  let toastEl = $(".toast");
  const toast = (msg) => {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    window.clearTimeout(toastEl._t);
    toastEl._t = window.setTimeout(() => toastEl.classList.remove("visible"), 2200);
  };

  // Add to cart buttons
  $$("[data-add-to-cart]").forEach((btn) => {
    btn.addEventListener("click", () => toast("Added to cart ✓"));
  });

  // Newsletter form (if present)
  const newsletterForm = $(".newsletter__form");
  if (newsletterForm) {
    const msgEl = $(".form-message", newsletterForm.parentElement || document);
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (msgEl) msgEl.textContent = "Thanks! We’ll be in touch soon.";
      toast("Subscribed ✓");
      const input = $("input", newsletterForm);
      if (input) input.value = "";
    });
  }

  // Contact form (if present)
  const contactForm = $(".contact-form");
  if (contactForm) {
    // Initialize EmailJS (you'll need to replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key)
    if (typeof emailjs !== 'undefined') {
      emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
    }
    
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const name = $("#name")?.value || "";
      const email = $("#email")?.value || "";
      const message = $("#message")?.value || "";
      const formMessage = $(".form-message", contactForm.parentElement || document);
      
      // Validate form
      if (!name || !email || !message) {
        if (formMessage) formMessage.textContent = "Please fill in all fields.";
        toast("Please fill in all fields");
        return;
      }
      
      // Check if form action is Formspree
      const formAction = contactForm.getAttribute("action");
      const isFormspree = formAction && formAction.includes("formspree.io");
      
      if (isFormspree) {
        // Formspree will handle submission
        if (formMessage) formMessage.textContent = "Sending message...";
        contactForm.submit();
        return;
      }
      
      // If EmailJS is configured, use it
      if (typeof emailjs !== 'undefined') {
        try {
          const serviceId = "YOUR_SERVICE_ID";
          const templateId = "YOUR_TEMPLATE_ID";
          const publicKey = "YOUR_PUBLIC_KEY";
          
          if (serviceId !== "YOUR_SERVICE_ID" && templateId !== "YOUR_TEMPLATE_ID") {
            await emailjs.send(serviceId, templateId, {
              from_name: name,
              from_email: email,
              message: message,
              to_email: "mayworking80@gmail.com"
            }, publicKey);
            
            if (formMessage) formMessage.textContent = "Message sent successfully! We'll reply within 24 hours.";
      toast("Message sent ✓");
            contactForm.reset();
            return;
          }
        } catch (error) {
          console.error("EmailJS error:", error);
        }
      }
      
      // Fallback: Use mailto link (works immediately, no setup needed)
      const subject = encodeURIComponent(`Contact Form Message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoLink = `mailto:mayworking80@gmail.com?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      if (formMessage) formMessage.textContent = "Opening your email client... Please send the message to mayworking80@gmail.com";
      toast("Opening email client...");
      contactForm.reset();
    });
  }

  // Lazy-load QR images that use data-src
  const qrImgs = $$("img[data-qr][data-src]");
  if (qrImgs.length) {
    const qrIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const img = entry.target;
          const src = img.getAttribute("data-src");
          if (src) img.setAttribute("src", src);
          qrIO.unobserve(img);
        });
      },
      { rootMargin: "200px" }
    );
    qrImgs.forEach((img) => qrIO.observe(img));
  }

  // Shop filters + sorting
  const grid = $("[data-product-grid]");
  if (grid) {
    const state = { material: "all", usage: "all", sort: "newest" };

    const applyFilters = () => {
      const items = $$("[data-material][data-usage]", grid);
      items.forEach((card) => {
        const material = card.getAttribute("data-material") || "";
        const usage = card.getAttribute("data-usage") || "";
        const okMaterial = state.material === "all" || material === state.material;
        const okUsage = state.usage === "all" || usage === state.usage;
        card.style.display = okMaterial && okUsage ? "" : "none";
      });

      // Sorting: works on visible + hidden, then filtering keeps them hidden
      const sorted = items.slice().sort((a, b) => {
        const pa = Number(a.getAttribute("data-price") || 0);
        const pb = Number(b.getAttribute("data-price") || 0);
        const na = Number(a.getAttribute("data-newest") || 0);
        const nb = Number(b.getAttribute("data-newest") || 0);

        if (state.sort === "low-high") return pa - pb;
        if (state.sort === "high-low") return pb - pa;
        // newest (higher number = newer)
        return nb - na;
      });

      sorted.forEach((el) => grid.appendChild(el));
    };

    $$("[data-filter-group]").forEach((group) => {
      const key = group.getAttribute("data-filter-group");
      if (!key) return;
      $$("button[data-filter-value]", group).forEach((btn) => {
        btn.addEventListener("click", () => {
          $$("button", group).forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state[key] = btn.getAttribute("data-filter-value") || "all";
          applyFilters();
        });
      });
    });

    const sortSelect = $("[data-sort]");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        applyFilters();
      });
    }

    applyFilters();
  }

  // Product page: swap main image when clicking thumbnails or gallery images
  const mainImg = $("#product-main-image");
  if (mainImg) {
    const setMain = (src) => {
      if (!src) return;
      mainImg.setAttribute("src", src);
      // Update active thumb
      $$(".product-thumb").forEach((btn) => {
        const bsrc = btn.getAttribute("data-image");
        btn.classList.toggle("active", bsrc === src);
      });
    };

    $$(".product-thumb[data-image]").forEach((btn) => {
      btn.addEventListener("click", () => setMain(btn.getAttribute("data-image")));
    });

    $$("img[data-swap-main]").forEach((img) => {
      img.style.cursor = "pointer";
      img.addEventListener("click", () => setMain(img.getAttribute("src")));
    });

    // Mark initial thumb active
    const initial = mainImg.getAttribute("src");
    if (initial) {
      const match = $(`.product-thumb[data-image="${CSS.escape(initial)}"]`);
      if (match) match.classList.add("active");
    }
  }
})();
