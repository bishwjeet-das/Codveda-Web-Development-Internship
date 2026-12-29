// =====================================================
// INSIGHT — Multi-Tab Responsive Blog Script
// =====================================================

const ARTICLES_DATA = {
    "future-web": {
        category: "Technology",
        title: "The Future of Modern Web Development",
        readTime: "6 min read",
        date: "Dec 2026",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1100&q=80&auto=format&fit=crop",
        alt: "Laptop displaying modern web development code",
        paragraphs: [
            "Modern web development has shifted toward intrinsic, resilient layouts that adapt naturally to every screen size instead of relying on brittle pixel-specific overrides.",
            "Tools like CSS Grid, Flexbox, container queries, and CSS 3D transforms let developers craft expressive multi-tab interfaces directly with clean, maintainable code.",
            "Paired with component-based front-end frameworks and a strong focus on accessibility and performance, the web platform empowers fast, resilient user experiences across every device."
        ],
        tags: ["CSS Grid", "Flexbox", "3D CSS", "Modern Web"]
    },
    "daily-habits": {
        category: "Productivity",
        title: "Building Better Daily Habits",
        readTime: "4 min read",
        date: "Dec 2026",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80&auto=format&fit=crop",
        alt: "Open notebook and fountain pen on a desk",
        paragraphs: [
            "Meaningful progress rarely comes from occasional bursts of intensity. Instead, it grows quietly out of small, repeatable systems built into your everyday routine.",
            "Start by picking a single high-leverage habit — like writing code for 30 focused minutes before checking messages — and make the trigger obvious and frictionless.",
            "Track consistency over perfection. Missing a single day is normal; returning to your habit the very next day is what builds long-term momentum."
        ],
        tags: ["Habits", "Deep Work", "Focus", "Growth"]
    },
    "digital-skills": {
        category: "Learning",
        title: "Learning Skills in the Digital Age",
        readTime: "5 min read",
        date: "Dec 2026",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&auto=format&fit=crop",
        alt: "Developers collaborating around a laptop",
        paragraphs: [
            "Information is abundant, which means the real competitive edge is active synthesis: turning what you read into small, working projects you can inspect and explain.",
            "Pair focused study sessions with deliberate practice. When learning CSS Grid or JavaScript interactivity, build a clean demo from scratch instead of only watching tutorials.",
            "Documenting what you learn — in README files, notes, or blog posts — sharpens your understanding and builds a visible portfolio of your progress."
        ],
        tags: ["Learning", "Practice", "Self-Study", "Careers"]
    },
    "flexbox-grid": {
        category: "Design",
        title: "Mastering Flexbox & CSS Grid Together",
        readTime: "5 min read",
        date: "Dec 2026",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80&auto=format&fit=crop",
        alt: "Designer workspace with layout sketches",
        paragraphs: [
            "Flexbox and CSS Grid are complementary, not competing, layout systems. Flexbox shines in one dimension — aligning navigation tabs, buttons, card interiors, and toolbars along a single axis.",
            "CSS Grid excels in two dimensions — orchestrating editorial article feeds, asymmetric photo galleries, and multi-column layouts where rows and columns relate directly.",
            "Combining them cleanly gives you effortless responsiveness: Grid handles the macro page architecture while Flexbox aligns every micro detail inside each card."
        ],
        tags: ["Flexbox", "CSS Grid", "Responsive Design", "Layout"]
    },
    "accessible-ui": {
        category: "Technology",
        title: "Designing Accessible Interfaces by Default",
        readTime: "4 min read",
        date: "Dec 2026",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80&auto=format&fit=crop",
        alt: "Close-up of clean source code on a dark screen",
        paragraphs: [
            "Accessibility is easiest and most impactful when baked into your markup from the very first line of HTML rather than patched in as an afterthought.",
            "Use proper ARIA tab roles (`tablist`, `tab`, `tabpanel`), semantic landmarks, visible focus rings, and clear labels on every interactive button and modal.",
            "When modals manage keyboard focus and Escape closes overlays reliably, your interface becomes smoother and more dependable for everyone."
        ],
        tags: ["Accessibility", "Semantic HTML", "ARIA", "UX"]
    }
};

const GALLERY_DATA = [
    {
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=85&auto=format&fit=crop",
        alt: "Creative team discussing ideas around a modern studio table",
        caption: "01 / STUDIO — Minimalist Developer Studio"
    },
    {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=85&auto=format&fit=crop",
        alt: "Geometric modern glass skyscrapers reflecting crisp sunlight",
        caption: "02 / GEOMETRY — Architecture & Grid Rhythm"
    },
    {
        src: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1000&q=85&auto=format&fit=crop",
        alt: "Coffee cup beside a laptop for a calm morning writing session",
        caption: "03 / FOCUS — Deep Focus Rituals"
    },
    {
        src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&q=85&auto=format&fit=crop",
        alt: "Team reviewing design strategy and visual layouts together",
        caption: "04 / PROCESS — Editorial Collaboration"
    }
];

const VALID_TABS = ["home", "articles", "gallery", "categories", "about"];

document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const tabNav = document.getElementById("tabNav");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    // ----------------------------------------
    // 1. Multi-Tab Switching & Hash Routing
    // ----------------------------------------
    const closeMenu = () => {
        tabNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    };

    let currentTab = "home";

    const switchTab = (tabId, updateHash = true, scrollTargetId = null) => {
        const nextTab = VALID_TABS.includes(tabId) ? tabId : "home";
        currentTab = nextTab;

        // Close any open modal and unlock body scrolling when changing tabs
        if (articleModal?.classList.contains("open")) {
            articleModal.classList.remove("open");
            articleModal.setAttribute("aria-hidden", "true");
        }
        if (lightboxModal?.classList.contains("open")) {
            lightboxModal.classList.remove("open");
            lightboxModal.setAttribute("aria-hidden", "true");
        }
        document.body.classList.remove("modal-open");

        // Reset any inline 3D tilt transform so cards never stay stuck tilted
        document.querySelectorAll(".tilt-card").forEach((card) => {
            card.style.transform = "";
        });

        tabButtons.forEach((btn) => {
            const isActive = btn.dataset.tab === nextTab;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-selected", String(isActive));
        });

        tabPanels.forEach((panel) => {
            const isActive = panel.dataset.panel === nextTab;
            panel.classList.toggle("active", isActive);
            panel.hidden = !isActive;
        });

        closeMenu();

        if (scrollTargetId) {
            setTimeout(() => {
                document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 60);
        } else {
            window.scrollTo({ top: 0, behavior: "auto" });
        }

        if (updateHash && window.location.hash !== `#${nextTab}`) {
            history.pushState(null, "", `#${nextTab}`);
        }
    };

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-tab-link]").forEach((el) => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            switchTab(el.dataset.tabLink);
        });
    });

    document.querySelectorAll("[data-go-newsletter]").forEach((btn) => {
        btn.addEventListener("click", () => {
            switchTab("about", true, "newsletter");
        });
    });

    window.addEventListener("hashchange", () => {
        const hashTab = window.location.hash.replace("#", "").toLowerCase();
        if (VALID_TABS.includes(hashTab)) {
            switchTab(hashTab, false);
        }
    });

    // Keyboard tab navigation (ArrowLeft / ArrowRight when inside tab bar)
    tabNav.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const idx = VALID_TABS.indexOf(currentTab);
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const nextIdx = (idx + dir + VALID_TABS.length) % VALID_TABS.length;
        const nextTab = VALID_TABS[nextIdx];
        switchTab(nextTab);
        document.getElementById(`tab-${nextTab}`)?.focus();
    });

    // ----------------------------------------
    // 2. Subtle 3D Hover Tilt on Cards
    // ----------------------------------------
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
        document.querySelectorAll(".tilt-card").forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                const rotX = (-py * 8).toFixed(2);
                const rotY = (px * 8).toFixed(2);
                card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
            });

            card.addEventListener("pointerleave", () => {
                card.style.transform = "";
            });

            card.addEventListener("pointercancel", () => {
                card.style.transform = "";
            });

            card.addEventListener("blur", () => {
                card.style.transform = "";
            });
        });
    }

    // ----------------------------------------
    // 3. Header Scroll & Mobile Menu
    // ----------------------------------------
    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 24);
    }, { passive: true });

    menuToggle.addEventListener("click", () => {
        const isOpen = tabNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMenu();
    });

    // ----------------------------------------
    // 4. Article Category Filtering
    // ----------------------------------------
    const filterButtons = document.querySelectorAll(".filter-btn");
    const articleCards = document.querySelectorAll(".article-card");
    const emptyFilterState = document.getElementById("emptyFilterState");

    const applyFilter = (category) => {
        let visibleCount = 0;

        filterButtons.forEach((btn) => {
            const isActive = btn.dataset.filter === category;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        articleCards.forEach((card) => {
            const show = category === "all" || card.dataset.category === category;
            card.classList.toggle("is-hidden", !show);
            if (show) visibleCount += 1;
        });

        emptyFilterState.hidden = visibleCount > 0;
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });

    document.querySelectorAll("[data-category-jump]").forEach((card) => {
        card.addEventListener("click", () => {
            const targetCat = card.dataset.categoryJump;
            applyFilter(targetCat);
            switchTab("articles");
        });
    });

    // ----------------------------------------
    // 5. Article Reader Modal
    // ----------------------------------------
    const articleModal = document.getElementById("articleModal");
    const articleModalClose = document.getElementById("articleModalClose");
    const modalImage = document.getElementById("modalImage");
    const modalCategory = document.getElementById("modalCategory");
    const modalReadTime = document.getElementById("modalReadTime");
    const modalDate = document.getElementById("modalDate");
    const modalTitle = document.getElementById("modalTitle");
    const modalParagraphs = document.getElementById("modalParagraphs");
    const modalTags = document.getElementById("modalTags");

    let lastFocusedElement = null;

    const openArticleModal = (articleId, triggerEl) => {
        const data = ARTICLES_DATA[articleId];
        if (!data) return;

        lastFocusedElement = triggerEl || document.activeElement;
        modalImage.src = data.image;
        modalImage.alt = data.alt;
        modalCategory.textContent = data.category;
        modalReadTime.textContent = data.readTime;
        modalDate.textContent = data.date;
        modalTitle.textContent = data.title;

        modalParagraphs.innerHTML = "";
        data.paragraphs.forEach((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            modalParagraphs.appendChild(p);
        });

        modalTags.innerHTML = "";
        data.tags.forEach((tag) => {
            const span = document.createElement("span");
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        articleModal.classList.add("open");
        articleModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        articleModalClose.focus();
    };

    const closeArticleModal = () => {
        articleModal.classList.remove("open");
        articleModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
        }
    };

    document.querySelectorAll(".read-more-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            openArticleModal(btn.dataset.articleId, btn);
        });
    });

    document.querySelectorAll(".article-card").forEach((card) => {
        card.style.cursor = "pointer";
        card.addEventListener("click", (e) => {
            if (e.target.closest(".read-more-btn")) return;
            openArticleModal(card.dataset.articleId, card);
        });
    });

    articleModalClose.addEventListener("click", closeArticleModal);
    articleModal.addEventListener("click", (e) => {
        if (e.target === articleModal) closeArticleModal();
    });

    // ----------------------------------------
    // 6. Gallery Lightbox Modal
    // ----------------------------------------
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let currentGalleryIndex = 0;
    let lastGalleryTrigger = null;

    const renderLightbox = (index) => {
        currentGalleryIndex = (index + GALLERY_DATA.length) % GALLERY_DATA.length;
        const item = GALLERY_DATA[currentGalleryIndex];
        lightboxImage.src = item.src;
        lightboxImage.alt = item.alt;
        lightboxCaption.textContent = item.caption;
    };

    const openLightbox = (index, triggerEl) => {
        lastGalleryTrigger = triggerEl || document.activeElement;
        renderLightbox(index);
        lightboxModal.classList.add("open");
        lightboxModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        lightboxClose.focus();
    };

    const closeLightbox = () => {
        lightboxModal.classList.remove("open");
        lightboxModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (lastGalleryTrigger && typeof lastGalleryTrigger.focus === "function") {
            lastGalleryTrigger.focus();
        }
    };

    document.querySelectorAll(".gallery-item").forEach((item) => {
        const index = Number(item.dataset.galleryIndex);
        item.addEventListener("click", () => openLightbox(index, item));
        item.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(index, item);
            }
        });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => renderLightbox(currentGalleryIndex - 1));
    lightboxNext.addEventListener("click", () => renderLightbox(currentGalleryIndex + 1));
    lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) closeLightbox();
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (articleModal.classList.contains("open")) {
                closeArticleModal();
            } else if (lightboxModal.classList.contains("open")) {
                closeLightbox();
            } else if (tabNav.classList.contains("open")) {
                closeMenu();
            }
        }

        if (lightboxModal.classList.contains("open")) {
            if (e.key === "ArrowLeft") renderLightbox(currentGalleryIndex - 1);
            else if (e.key === "ArrowRight") renderLightbox(currentGalleryIndex + 1);
        }
    });

    // ----------------------------------------
    // 7. Newsletter Form Validation
    // ----------------------------------------
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterEmail = document.getElementById("newsletterEmail");
    const newsletterStatus = document.getElementById("newsletterStatus");

    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = newsletterEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        newsletterStatus.classList.remove("success", "error");

        if (!email) {
            newsletterStatus.textContent = "Please enter your email address.";
            newsletterStatus.classList.add("error");
            newsletterEmail.focus();
            return;
        }

        if (!emailRegex.test(email)) {
            newsletterStatus.textContent = "Please enter a valid email address (e.g., name@example.com).";
            newsletterStatus.classList.add("error");
            newsletterEmail.focus();
            return;
        }

        newsletterStatus.textContent = `Thanks for subscribing! ${email} has been added to our demo list.`;
        newsletterStatus.classList.add("success");
        newsletterForm.reset();
    });

    // Initialize tab from URL hash on load
    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    switchTab(VALID_TABS.includes(initialHash) ? initialHash : "home", false);
});
