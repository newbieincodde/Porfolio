/**
 * Pure Frontend controller for Phạm Ngọc Nhân's Portfolio:
 * 1. Vivid starfield & diagonal meteor shower (hiệu ứng đổ sao băng)
 * 2. Kinetic typing role kicker (hiệu ứng chữ nổi bật)
 * 3. Universal Lightbox modal for IELTS certificate & PRESTO event photos
 * 4. Contact form confirmation
 */

function initAnimatedBackground() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let stars = [];
    let meteors = [];
    let sparks = [];

    function createMeteor(startInView = false) {
        const palette = [
            { tail: "0, 230, 64", head: "#c8ffd4" },   // Neon green
            { tail: "245, 224, 3", head: "#fff8b8" },  // Bright yellow
            { tail: "255, 255, 255", head: "#ffffff" }, // Crisp white
        ];
        const tone = palette[Math.floor(Math.random() * palette.length)];
        const angle = (Math.PI / 180) * (34 + Math.random() * 14); // 34-48 deg diagonal fall
        const speed = 7.5 + Math.random() * 6.5;

        return {
            x: startInView ? Math.random() * width : width * (0.25 + Math.random() * 0.9),
            y: startInView ? Math.random() * height * 0.5 : -30 - Math.random() * 120,
            len: 140 + Math.random() * 130,
            vx: -Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            width: 1.8 + Math.random() * 1.4,
            alpha: 0.95,
            tone,
        };
    }

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const count = Math.min(130, Math.max(55, Math.floor((width * height) / 12000)));
        stars = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.7 + 0.4,
            vx: (Math.random() - 0.5) * 0.16,
            vy: (Math.random() - 0.5) * 0.16,
            alpha: Math.random() * 0.75 + 0.2,
            twinkle: (Math.random() * 0.02 + 0.006) * (Math.random() > 0.5 ? 1 : -1),
            color: Math.random() > 0.78 ? "0, 230, 64" : Math.random() > 0.65 ? "245, 224, 3" : "255, 255, 255",
        }));

        if (meteors.length === 0) {
            meteors.push(createMeteor(true), createMeteor(true), createMeteor(false));
        }
    }

    function drawFrame() {
        ctx.clearRect(0, 0, width, height);

        // 1. Twinkling stars & subtle constellation lines
        for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            s.x += s.vx;
            s.y += s.vy;
            s.alpha += s.twinkle;
            if (s.alpha > 0.95 || s.alpha < 0.18) s.twinkle *= -1;

            if (s.x < 0) s.x = width;
            if (s.x > width) s.x = 0;
            if (s.y < 0) s.y = height;
            if (s.y > height) s.y = 0;

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${s.color}, ${s.alpha.toFixed(2)})`;
            ctx.fill();

            for (let j = i + 1; j < stars.length; j++) {
                const q = stars[j];
                const dx = s.x - q.x;
                const dy = s.y - q.y;
                const dist = dx * dx + dy * dy;
                if (dist < 11500) {
                    const lineAlpha = (1 - dist / 11500) * 0.09;
                    ctx.beginPath();
                    ctx.moveTo(s.x, s.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = `rgba(0, 230, 64, ${lineAlpha.toFixed(3)})`;
                    ctx.lineWidth = 0.65;
                    ctx.stroke();
                }
            }
        }

        // 2. Diagonal shooting stars (mưa sao băng)
        if (meteors.length < 5 && Math.random() < 0.045) {
            meteors.push(createMeteor(false));
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
            const m = meteors[i];
            const speedMag = Math.hypot(m.vx, m.vy);
            const tailX = m.x - (m.vx / speedMag) * m.len;
            const tailY = m.y - (m.vy / speedMag) * m.len;

            const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
            grad.addColorStop(0, `rgba(${m.tone.tail}, 0)`);
            grad.addColorStop(0.65, `rgba(${m.tone.tail}, ${(m.alpha * 0.55).toFixed(2)})`);
            grad.addColorStop(1, `rgba(${m.tone.tail}, ${m.alpha.toFixed(2)})`);

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = m.width;
            ctx.lineCap = "round";
            ctx.shadowColor = `rgba(${m.tone.tail}, 0.85)`;
            ctx.shadowBlur = 14;
            ctx.stroke();

            // Glowing meteor head core
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.width * 1.15, 0, Math.PI * 2);
            ctx.fillStyle = m.tone.head;
            ctx.fill();
            ctx.restore();

            // Trailing sparkle dust
            if (Math.random() < 0.45) {
                sparks.push({
                    x: m.x + (Math.random() - 0.5) * 4,
                    y: m.y + (Math.random() - 0.5) * 4,
                    r: Math.random() * 1.3 + 0.5,
                    alpha: 0.75,
                    color: m.tone.tail,
                });
            }

            m.x += m.vx;
            m.y += m.vy;
            if (m.y > height * 0.8) {
                m.alpha -= 0.025;
            }

            if (m.alpha <= 0 || m.x < -300 || m.y > height + 300) {
                meteors.splice(i, 1);
            }
        }

        // 3. Fade trailing meteor sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${sp.color}, ${sp.alpha.toFixed(2)})`;
            ctx.fill();
            sp.alpha -= 0.035;
            if (sp.alpha <= 0) sparks.splice(i, 1);
        }

        if (!reducedMotion) {
            requestAnimationFrame(drawFrame);
        }
    }

    resize();
    window.addEventListener("resize", resize);
    drawFrame();
}

function initTypingRole() {
    const target = document.getElementById("typing-role");
    if (!target) return;

    const rolesByLang = {
        vi: [
            "Software Engineering Student @ LHU",
            "Ngành Khoa học máy tính (CSE) @ VGU",
            "Web Developer & Three.js 3D Graphics",
            "PRESTO — VGU PR & Event Organizer",
        ],
        en: [
            "Software Engineering Student @ LHU",
            "Computer Science (CSE) @ VGU",
            "Web Developer & Three.js 3D Graphics",
            "PRESTO — VGU PR & Event Organizer",
        ],
    };

    function getRoles() {
        const lang = window.PORTFOLIO_I18N ? window.PORTFOLIO_I18N.getLang() : "vi";
        return rolesByLang[lang] || rolesByLang.vi;
    }

    let roleIdx = 0;
    let charIdx = getRoles()[0].length;
    let deleting = true;

    window.addEventListener("portfolio:langchange", () => {
        const roles = getRoles();
        roleIdx = roleIdx % roles.length;
        charIdx = roles[roleIdx].length;
        target.textContent = roles[roleIdx];
        deleting = true;
    });

    function tick() {
        const roles = getRoles();
        const current = roles[roleIdx % roles.length];
        if (deleting) {
            charIdx--;
            target.textContent = current.slice(0, charIdx);
            if (charIdx <= 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                setTimeout(tick, 320);
                return;
            }
            setTimeout(tick, 28);
        } else {
            charIdx++;
            target.textContent = current.slice(0, charIdx);
            if (charIdx >= current.length) {
                deleting = true;
                setTimeout(tick, 2100);
                return;
            }
            setTimeout(tick, 48);
        }
    }

    setTimeout(tick, 2000);
}

function setupMediaModal() {
    const modal = document.getElementById("media-modal");
    const modalImg = document.getElementById("media-modal-img");
    const modalTitle = document.getElementById("media-modal-title");
    const closeBtn = document.getElementById("close-media-btn");
    if (!modal || !modalImg || !modalTitle) return;

    function openModal(src, title) {
        const fallbackTitle = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.getLang() === "en" ? "Image Preview" : "Xem ảnh";
        modalImg.src = src;
        modalImg.alt = title || "Preview";
        modalTitle.textContent = title || fallbackTitle;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-modal-img]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            openModal(trigger.getAttribute("data-modal-img"), trigger.getAttribute("data-modal-title"));
        });
        trigger.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal(trigger.getAttribute("data-modal-img"), trigger.getAttribute("data-modal-title"));
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
}

function setupArticleModal() {
    const modal = document.getElementById("article-modal");
    const titleEl = document.getElementById("article-modal-title");
    const bodyEl = document.getElementById("article-modal-body");
    const closeBtn = document.getElementById("close-article-btn");
    if (!modal || !titleEl || !bodyEl) return;

    const articlesByLang = {
        vi: {
            medcare: {
                title: "01. Phân hạng bệnh nhân & CSS3 Transition thuần trong MedCare CRM",
                paragraphs: [
                    "Trong đồ án MedCare CRM (8 phân hệ quản trị phòng khám), bài toán đặt ra là làm sao chạy hoàn toàn trên trình duyệt với LocalStorage mà vẫn mượt như một ứng dụng SaaS thực thụ.",
                    "Về giao diện khảo sát CSAT, mình kết hợp 3 hiệu ứng CSS3 Transition thuần: Hover nâng thẻ nổi, Accordion mở rộng nhận xét bằng max-height + cubic-bezier(0.16, 1, 0.3, 1), và Progress Bar chạy mượt khi tải trang.",
                    "Về logic nghiệp vụ, hàm classifyPatient(totalSpent) tự động phân hạng bệnh nhân theo ngưỡng chi tiêu (Vàng >= 15 triệu, Bạc 5–15 triệu, Đồng < 5 triệu) và cập nhật trực tiếp lên biểu đồ Doughnut của Chart.js.",
                ],
                link: "https://newbieincodde.github.io/Qu-n-l-Quan-h-Kh-ch-h-ng-CRM-/",
                linkText: "Mở MedCare CRM Live Demo",
            },
            museum: {
                title: "02. Kỹ thuật Unwoven 3D & Raking Light bằng Three.js trong ÉTHÉRÉ Atelier",
                paragraphs: [
                    "ÉTHÉRÉ Atelier là thử nghiệm tái hiện chiều sâu vật liệu (đá phù điêu Assyria, sơn dầu impasto của Van Gogh, tranh khắc gỗ Ukiyo-e và thảm dệt Phục hưng) ngay trên nền web.",
                    "Hệ thống sử dụng Three.js kết hợp Import Map (Native ES Modules) để không phụ thuộc bundler phức tạp, kèm 26-Ribbon Unwoven Loom Engine tạo hiệu ứng tách dải sợi 3D khi cuộn.",
                    "Ngoài ra, chế độ 3D Raking Light cho phép thay đổi góc chiếu sáng xiên (12°, 18°, 45°, 75°) để làm nổi bật từng vết đục và gờ sơn trên bề mặt tác phẩm.",
                ],
                link: "https://newbieincodde.github.io/LA-PROGRAMMATION-DU-MUS-E/",
                linkText: "Mở ÉTHÉRÉ Atelier 3D",
            },
            launchpad: {
                title: "03. Tối ưu SVG Sprite & Kéo-thả Stack AI trong Tech Launchpad",
                paragraphs: [
                    "Khi xây dựng Aetheria AI | Tech Launchpad, mình muốn tránh phụ thuộc nhiều thư viện icon nặng mà vẫn đảm bảo nét sắc đồng đều trên mọi độ phân giải màn hình.",
                    "Giải pháp là gom toàn bộ icon vào một SVG <symbol> sprite ẩn trong HTML và tái sử dụng qua <use>, giảm số request mạng và dễ đồng bộ màu Neon theo CSS variables.",
                    "Kết hợp CSS Grid/Flexbox, hiệu ứng cuộn AOS và khu vực kéo-thả lắp ráp stack AI giúp người dùng tương tác trực tiếp ngay tại landing page.",
                ],
                link: "https://newbieincodde.github.io/Tech-Launchpad/",
                linkText: "Mở Aetheria AI | Tech Launchpad",
            },
        },
        en: {
            medcare: {
                title: "01. Patient Tiering & Pure CSS3 Transitions in MedCare CRM",
                paragraphs: [
                    "In the MedCare CRM project (8 clinic management modules), the engineering goal was running everything smoothly standalone in-browser with LocalStorage while feeling like a production SaaS tool.",
                    "For the CSAT survey UI, I combined 3 pure CSS3 Transitions: card elevation on hover, smooth Accordion expansion via max-height + cubic-bezier(0.16, 1, 0.3, 1), and animated page-load Progress Bars.",
                    "On the business-logic side, classifyPatient(totalSpent) automatically segments patients into Gold (>= 15M VND), Silver (5–15M VND), and Bronze (< 5M VND) tiers and updates Chart.js Doughnut charts in real time.",
                ],
                link: "https://newbieincodde.github.io/Qu-n-l-Quan-h-Kh-ch-h-ng-CRM-/",
                linkText: "Open MedCare CRM Live Demo",
            },
            museum: {
                title: "02. Unwoven 3D & Raking Light Techniques with Three.js in ÉTHÉRÉ Atelier",
                paragraphs: [
                    "ÉTHÉRÉ Atelier experiments with tactile surface depth—from Assyrian stone reliefs and Van Gogh impasto oils to Ukiyo-e woodblocks and Renaissance tapestries—directly inside the browser.",
                    "It pairs Three.js with Native ES Modules (Import Map) to eliminate heavy bundler overhead, alongside a 26-Ribbon Unwoven Loom Engine that splits artwork strips smoothly in 3D on scroll.",
                    "A dynamic 3D Raking Light mode shifts grazing illumination angles (12°, 18°, 45°, 75°) to reveal subtle chisel marks and layered brush strokes.",
                ],
                link: "https://newbieincodde.github.io/LA-PROGRAMMATION-DU-MUS-E/",
                linkText: "Open ÉTHÉRÉ Atelier 3D",
            },
            launchpad: {
                title: "03. SVG Sprite Optimization & Drag-and-Drop Stack Builder in Tech Launchpad",
                paragraphs: [
                    "While building Aetheria AI | Tech Launchpad, I wanted crisp resolution-independent icons without loading bloated icon font libraries.",
                    "All icons were consolidated into a hidden SVG <symbol> sprite embedded once in HTML and referenced via <use>, minimizing network requests and syncing cleanly with Neon CSS variables.",
                    "Combined with CSS Grid/Flexbox, AOS scroll motion, and an interactive drag-and-drop AI stack configurator, visitors can experiment right on the landing page.",
                ],
                link: "https://newbieincodde.github.io/Tech-Launchpad/",
                linkText: "Open Aetheria AI | Tech Launchpad",
            },
        },
    };

    let currentArticleId = null;

    function openArticle(id) {
        const lang = window.PORTFOLIO_I18N ? window.PORTFOLIO_I18N.getLang() : "vi";
        const articles = articlesByLang[lang] || articlesByLang.vi;
        const data = articles[id];
        if (!data) return;
        currentArticleId = id;
        titleEl.textContent = data.title;
        bodyEl.innerHTML = "";
        data.paragraphs.forEach((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            bodyEl.appendChild(p);
        });
        const linkWrap = document.createElement("p");
        const a = document.createElement("a");
        a.href = data.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = data.linkText + " →";
        linkWrap.appendChild(a);
        bodyEl.appendChild(linkWrap);

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeArticle() {
        currentArticleId = null;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    window.addEventListener("portfolio:langchange", () => {
        if (currentArticleId && modal.classList.contains("open")) {
            openArticle(currentArticleId);
        }
    });

    document.querySelectorAll("[data-article-id]").forEach((el) => {
        el.addEventListener("click", () => openArticle(el.dataset.articleId));
        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openArticle(el.dataset.articleId);
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeArticle);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeArticle();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeArticle();
    });
}

function setupContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const isEn = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.getLang() === "en";

        feedback.textContent = isEn
            ? `Thank you, ${name}! Your message from ${email} has been recorded. Phạm Ngọc Nhân will get back to you shortly.`
            : `Cảm ơn ${name}! Lời nhắn từ ${email} đã được ghi nhận. Phạm Ngọc Nhân sẽ phản hồi bạn sớm nhất.`;
        feedback.className = "form-feedback show success";
        form.reset();
    });
}

function initFloatingPillNav() {
    const nav = document.getElementById("floating-nav");
    const track = document.getElementById("pill-nav-track");
    const indicator = document.getElementById("pill-active-indicator");
    if (!nav || !track || !indicator) return;

    const links = Array.from(track.querySelectorAll(".pill-nav-link"));
    const targets = links
        .map((link) => ({
            link,
            section: link.dataset.section || "",
            el: document.getElementById(link.dataset.section || ""),
        }))
        .filter((item) => item.el);

    let lockedSectionName = null;
    let lockTimer = null;

    function moveIndicatorTo(activeLink) {
        if (!activeLink) return;
        const left = activeLink.offsetLeft;
        const width = activeLink.offsetWidth;
        indicator.style.transform = `translate3d(${left}px, 0, 0)`;
        indicator.style.width = `${width}px`;

        if (track.scrollWidth > track.clientWidth + 4) {
            const targetScroll = Math.max(0, left - track.clientWidth / 2 + width / 2);
            track.scrollTo({ left: targetScroll, behavior: "smooth" });
        }
    }

    function setActiveSection(sectionName) {
        const matched = links.find((l) => l.dataset.section === sectionName);
        if (!matched) return;
        links.forEach((l) => l.classList.remove("active"));
        matched.classList.add("active");
        moveIndicatorTo(matched);
    }

    function releaseScrollSpyLock() {
        lockedSectionName = null;
        if (lockTimer) {
            clearTimeout(lockTimer);
            lockTimer = null;
        }
    }

    function lockDuringSmoothScroll(sectionName) {
        lockedSectionName = sectionName;
        if (sectionName) setActiveSection(sectionName);
        if (lockTimer) clearTimeout(lockTimer);
        lockTimer = setTimeout(releaseScrollSpyLock, 1500);
    }

    function hasReachedLockedTarget() {
        if (!lockedSectionName) return true;
        if (lockedSectionName === "home") return window.scrollY <= 36;
        const el = document.getElementById(lockedSectionName);
        if (!el) return true;
        const rect = el.getBoundingClientRect();
        const atBottom =
            lockedSectionName === "contact" &&
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
        return atBottom || Math.abs(rect.top - 88) <= 32;
    }

    function syncOnScroll() {
        const y = window.scrollY;
        nav.classList.toggle("is-visible", y > 130);

        if (lockedSectionName) {
            if (hasReachedLockedTarget()) {
                releaseScrollSpyLock();
            } else {
                return;
            }
        }

        const scrollMid = y + 180;
        let current = targets[0];
        if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
            current = targets[targets.length - 1];
        } else {
            for (const item of targets) {
                const top = item.el.getBoundingClientRect().top + y;
                if (scrollMid >= top) {
                    current = item;
                }
            }
        }

        if (current) {
            setActiveSection(current.section);
        }
    }

    links.forEach((link) => {
        link.addEventListener("click", (e) => {
            const sectionId = link.dataset.section;
            const targetEl = sectionId ? document.getElementById(sectionId) : null;
            if (!targetEl) return;

            e.preventDefault();
            lockDuringSmoothScroll(sectionId);
            if (sectionId === "home") {
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            history.replaceState(null, "", `#${sectionId}`);
        });
    });

    window.addEventListener("portfolio:navjump", (e) => {
        if (e.detail && e.detail.section) {
            lockDuringSmoothScroll(e.detail.section);
        }
    });

    window.addEventListener("scrollend", () => {
        if (hasReachedLockedTarget()) releaseScrollSpyLock();
    }, { passive: true });
    window.addEventListener("wheel", releaseScrollSpyLock, { passive: true });
    window.addEventListener("touchstart", releaseScrollSpyLock, { passive: true });
    window.addEventListener("scroll", syncOnScroll, { passive: true });
    window.addEventListener("resize", () => {
        const active = track.querySelector(".pill-nav-link.active");
        moveIndicatorTo(active);
    });
    window.addEventListener("portfolio:langchange", () => {
        const active = track.querySelector(".pill-nav-link.active");
        moveIndicatorTo(active);
    });
    syncOnScroll();
}

function initTimelineHighlight() {
    document.querySelectorAll(".timeline-list").forEach((list) => {
        const items = Array.from(list.querySelectorAll(".timeline-item"));
        items.forEach((item) => {
            item.addEventListener("click", () => {
                items.forEach((i) => i.classList.remove("is-active"));
                item.classList.add("is-active");
            });
        });
    });
}

function initPortfolioPortal() {
    const letters = Array.from(document.querySelectorAll(".portal-letter"));
    const lens = document.getElementById("portal-lens");
    const badgeEl = document.getElementById("portal-lens-badge");
    const titleEl = document.getElementById("portal-lens-title");
    const descEl = document.getElementById("portal-lens-desc");
    const linkEl = document.getElementById("portal-lens-link");
    const locateEl = document.getElementById("portal-lens-locate");
    const projectsGrid = document.querySelector(".projects-grid");

    const portalChaptersByLang = {
        vi: [
            {
                badge: "P — Projects 3D (ÉTHÉRÉ Atelier)",
                title: "ÉTHÉRÉ Atelier — Bảo tàng 3D WebGL với 50 kiệt tác",
                desc: "Trải nghiệm 26-Ribbon Unwoven Loom Engine và chiếu sáng 3D Raking Light bằng Native ES Modules trên GitHub Pages.",
                href: "https://newbieincodde.github.io/LA-PROGRAMMATION-DU-MUS-E/",
                ctaText: "Mở Live Demo ÉTHÉRÉ 3D",
                external: true,
                locateHref: "#project-museum",
                locateText: "Xem thẻ dự án trên trang",
            },
            {
                badge: "O — Organization (PRESTO @ VGU)",
                title: "PRESTO — VGU PR & Event Team",
                desc: "Lên ý tưởng sự kiện, tìm vật tư hậu cần, kết nối nhà tài trợ và booking MC cho VGU Running Day 2024 & ÉCLAT.",
                href: "#presto-spotlight",
                ctaText: "Đi tới mục PRESTO Spotlight",
                external: false,
            },
            {
                badge: "R — Responsive AI UI (Aetheria AI)",
                title: "Aetheria AI | Tech Launchpad",
                desc: "Landing page AI với CSS Grid & Flexbox, hiệu ứng Neon liên tục, SVG Sprite đồng nhất và kéo-thả lắp ráp stack AI.",
                href: "https://newbieincodde.github.io/Tech-Launchpad/",
                ctaText: "Mở Live Demo Aetheria AI",
                external: true,
                locateHref: "#project-launchpad",
                locateText: "Xem thẻ dự án trên trang",
            },
            {
                badge: "T — Tech Stack & Skills",
                title: "JavaScript ES6+, Three.js, Python, SQL Server & Cisco",
                desc: "Tổng hợp đầy đủ kỹ năng lập trình, công cụ phát triển và kỹ năng mềm làm việc nhóm theo Git Workflow.",
                href: "#skills",
                ctaText: "Đi tới bảng Kỹ năng",
                external: false,
            },
            {
                badge: "F — Field Adventures",
                title: "Lên núi, xuống biển, xuyên rừng & vào hang động",
                desc: "8 hành trình khám phá thiên nhiên thực tế rèn luyện sức bền, sự linh hoạt và năng lượng sáng tạo ngoài giảng đường.",
                href: "#adventures",
                ctaText: "Đi tới mục Hành trình",
                external: false,
            },
            {
                badge: "O — Off-Clock Sports & Esports",
                title: "Futsal VGU, LHP League, Bida, Taekwondo & Esports",
                desc: "Cân bằng cuộc sống với Liên Minh Huyền Thoại, Valorant, đá banh giải sinh viên, bida và giải trí cùng bạn bè.",
                href: "#hobbies-showcase",
                ctaText: "Đi tới Thể thao & Giải trí",
                external: false,
            },
            {
                badge: "L — Language (IELTS 5.5 — B2)",
                title: "Chứng chỉ IELTS Academic 5.5 (Listening 6.5)",
                desc: "Đáp ứng khả năng đọc hiểu tài liệu kỹ thuật, đặc tả công nghệ và làm việc trong môi trường học thuật tiếng Anh.",
                href: "#ielts-modal",
                ctaText: "Mở ảnh Chứng chỉ IELTS",
                modalTriggerSelector: "#ielts-card [data-modal-img]",
                locateHref: "#ielts-card",
                locateText: "Đi tới mục Chứng chỉ",
            },
            {
                badge: "I — Interactive SaaS (MedCare CRM)",
                title: "MedCare CRM — Hệ thống quản lý phòng khám 8 phân hệ",
                desc: "Quản lý 50 hồ sơ bệnh nhân mẫu, thuật toán phân hạng Đồng – Bạc – Vàng, biểu đồ Chart.js và xuất CSV.",
                href: "https://newbieincodde.github.io/Qu-n-l-Quan-h-Kh-ch-h-ng-CRM-/",
                ctaText: "Mở Live Demo MedCare CRM",
                external: true,
                locateHref: "#project-medcare",
                locateText: "Xem thẻ dự án trên trang",
            },
            {
                badge: "O — Origin & Education (LHU • VGU)",
                title: "Kỹ thuật Phần mềm (LHU) & Nền tảng CSE (VGU)",
                desc: "Quá trình học tập ngành Công nghệ Thông tin tại LHU kết hợp nền tảng Khoa học máy tính (CSE) tại Đại học Việt Đức.",
                href: "#timeline-education",
                ctaText: "Đi tới Timeline Học vấn",
                external: false,
            },
        ],
        en: [
            {
                badge: "P — Projects 3D (ÉTHÉRÉ Atelier)",
                title: "ÉTHÉRÉ Atelier — WebGL 3D Museum with 50 Masterpieces",
                desc: "Experience the 26-Ribbon Unwoven Loom Engine and dynamic 3D Raking Light running via Native ES Modules on GitHub Pages.",
                href: "https://newbieincodde.github.io/LA-PROGRAMMATION-DU-MUS-E/",
                ctaText: "Open ÉTHÉRÉ 3D Live Demo",
                external: true,
                locateHref: "#project-museum",
                locateText: "Locate project card",
            },
            {
                badge: "O — Organization (PRESTO @ VGU)",
                title: "PRESTO — VGU PR & Event Team",
                desc: "Contributed to event ideation, logistics sourcing, sponsor outreach, and MC booking for VGU Running Day 2024 & ÉCLAT.",
                href: "#presto-spotlight",
                ctaText: "Go to PRESTO Spotlight",
                external: false,
            },
            {
                badge: "R — Responsive AI UI (Aetheria AI)",
                title: "Aetheria AI | Tech Launchpad",
                desc: "Dark Neon AI product launchpad built with CSS Grid/Flexbox, unified SVG Sprite, and an interactive drag-and-drop stack builder.",
                href: "https://newbieincodde.github.io/Tech-Launchpad/",
                ctaText: "Open Aetheria AI Live Demo",
                external: true,
                locateHref: "#project-launchpad",
                locateText: "Locate project card",
            },
            {
                badge: "T — Tech Stack & Skills",
                title: "JavaScript ES6+, Three.js, Python, SQL Server & Cisco",
                desc: "Overview of my technical engineering stack, developer tools, and collaborative Git Workflow soft skills.",
                href: "#skills",
                ctaText: "Go to Skills Matrix",
                external: false,
            },
            {
                badge: "F — Field Adventures",
                title: "Mountains, Ocean Snorkeling, Forests & Caves",
                desc: "8 real-world outdoor expeditions cultivating stamina, adaptability, and creative energy beyond the screen.",
                href: "#adventures",
                ctaText: "Go to Adventures",
                external: false,
            },
            {
                badge: "O — Off-Clock Sports & Esports",
                title: "Futsal VGU, LHP League, Billiards, Taekwondo & Esports",
                desc: "Recharging through League of Legends, Valorant, university futsal & football tournaments, billiards, and casual games.",
                href: "#hobbies-showcase",
                ctaText: "Go to Sports & Esports",
                external: false,
            },
            {
                badge: "L — Language (IELTS 5.5 — B2)",
                title: "IELTS Academic 5.5 Certificate (Listening 6.5)",
                desc: "Supports strong comprehension of English engineering specifications, technical documentation, and international collaboration.",
                href: "#ielts-modal",
                ctaText: "View IELTS Certificate",
                modalTriggerSelector: "#ielts-card [data-modal-img]",
                locateHref: "#ielts-card",
                locateText: "Go to Credentials",
            },
            {
                badge: "I — Interactive SaaS (MedCare CRM)",
                title: "MedCare CRM — 8-Module Healthcare CRM",
                desc: "Manages 50 sample patient records, Bronze–Silver–Gold tier logic, Chart.js revenue analytics, and CSV exports.",
                href: "https://newbieincodde.github.io/Qu-n-l-Quan-h-Kh-ch-h-ng-CRM-/",
                ctaText: "Open MedCare CRM Live Demo",
                external: true,
                locateHref: "#project-medcare",
                locateText: "Locate project card",
            },
            {
                badge: "O — Origin & Education (LHU • VGU)",
                title: "Software Engineering (LHU) & CSE Foundation (VGU)",
                desc: "Combining practical IT/Software Engineering at LHU with Computer Science (CSE) coursework at VGU.",
                href: "#timeline-education",
                ctaText: "Go to Education Timeline",
                external: false,
            },
        ],
    };

    function getChapters() {
        const lang = window.PORTFOLIO_I18N ? window.PORTFOLIO_I18N.getLang() : "vi";
        return portalChaptersByLang[lang] || portalChaptersByLang.vi;
    }

    let activeIdx = 0;
    let activeChapter = getChapters()[0];
    let focusCleanupTimer = null;

    function highlightTargetOnArrival(targetEl) {
        if (!targetEl) return;

        if (focusCleanupTimer) {
            clearTimeout(focusCleanupTimer);
            focusCleanupTimer = null;
        }
        document.querySelectorAll(".is-portal-focused").forEach((el) => el.classList.remove("is-portal-focused"));
        if (projectsGrid) projectsGrid.classList.remove("has-focused-card");

        if (targetEl.classList.contains("project-card") && projectsGrid) {
            projectsGrid.classList.add("has-focused-card");
            targetEl.classList.add("is-portal-focused");
            focusCleanupTimer = setTimeout(() => {
                targetEl.classList.remove("is-portal-focused");
                projectsGrid.classList.remove("has-focused-card");
                focusCleanupTimer = null;
            }, 3400);
        } else {
            targetEl.classList.remove("portal-target-flash");
            void targetEl.offsetWidth;
            targetEl.classList.add("portal-target-flash");
            focusCleanupTimer = setTimeout(() => {
                targetEl.classList.remove("portal-target-flash");
                focusCleanupTimer = null;
            }, 2600);
        }
    }

    function jumpToInternalTarget(targetId) {
        if (!targetId || !targetId.startsWith("#")) return;
        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        const parentSection = targetEl.closest("section[id]");
        if (parentSection) {
            window.dispatchEvent(new CustomEvent("portfolio:navjump", { detail: { section: parentSection.id } }));
        }

        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", targetId);

        let triggered = false;
        const triggerOnce = () => {
            if (triggered) return;
            triggered = true;
            highlightTargetOnArrival(targetEl);
        };
        const arrivalProbe = () => {
            const top = targetEl.getBoundingClientRect().top;
            if (Math.abs(top - 100) <= 65) {
                triggerOnce();
            }
        };
        window.addEventListener("scrollend", triggerOnce, { once: true, passive: true });
        window.addEventListener("scroll", arrivalProbe, { passive: true });
        setTimeout(() => {
            window.removeEventListener("scroll", arrivalProbe);
            triggerOnce();
        }, 900);
    }

    function renderChapter(data) {
        activeChapter = data;
        badgeEl.textContent = data.badge;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;

        const iconClass = data.external ? "fas fa-external-link-alt" : data.modalTriggerSelector ? "fas fa-certificate" : "fas fa-arrow-right";
        linkEl.href = data.href;
        linkEl.innerHTML = `${data.ctaText} <i class="${iconClass}"></i>`;
        if (data.external) {
            linkEl.target = "_blank";
            linkEl.rel = "noopener noreferrer";
        } else {
            linkEl.removeAttribute("target");
            linkEl.removeAttribute("rel");
        }

        if (locateEl) {
            if (data.locateHref) {
                locateEl.style.display = "inline-flex";
                locateEl.href = data.locateHref;
                locateEl.innerHTML = `${data.locateText} <i class="fas fa-arrow-down"></i>`;
            } else {
                locateEl.style.display = "none";
            }
        }
    }

    if (letters.length && lens && badgeEl && titleEl && descEl && linkEl) {
        renderChapter(getChapters()[0]);

        letters.forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.dataset.letterIdx);
                const data = getChapters()[idx];
                if (!data) return;
                activeIdx = idx;

                letters.forEach((l) => {
                    l.classList.remove("active");
                    l.setAttribute("aria-selected", "false");
                });
                btn.classList.add("active");
                btn.setAttribute("aria-selected", "true");

                renderChapter(data);
                lens.classList.remove("is-switching");
                void lens.offsetWidth;
                lens.classList.add("is-switching");
                setTimeout(() => lens.classList.remove("is-switching"), 130);
            });
        });

        window.addEventListener("portfolio:langchange", () => {
            const data = getChapters()[activeIdx] || getChapters()[0];
            if (data) renderChapter(data);
        });

        linkEl.addEventListener("click", (e) => {
            if (activeChapter.external) return;
            if (activeChapter.modalTriggerSelector) {
                e.preventDefault();
                const trigger = document.querySelector(activeChapter.modalTriggerSelector);
                if (trigger) trigger.click();
                return;
            }
            const targetId = linkEl.getAttribute("href");
            if (targetId && targetId.startsWith("#")) {
                e.preventDefault();
                jumpToInternalTarget(targetId);
            }
        });

        if (locateEl) {
            locateEl.addEventListener("click", (e) => {
                const targetId = locateEl.getAttribute("href");
                if (targetId && targetId.startsWith("#")) {
                    e.preventDefault();
                    jumpToInternalTarget(targetId);
                }
            });
        }
    }
}

function initGuestbook() {
    const form = document.getElementById("guestbook-form");
    const wall = document.getElementById("guestbook-wall");
    const modePill = document.getElementById("guestbook-mode-pill");
    if (!form || !wall) return;

    const STORAGE_KEY = "pnn_portfolio_guestbook_v1";
    const supabaseCfg = window.PORTFOLIO_SUPABASE_CONFIG || null;

    function readLocalNotes() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function writeLocalNotes(notes) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        } catch {
            // Ignore storage quota issues cleanly
        }
    }

    function t(key, fallback) {
        return window.PORTFOLIO_I18N ? window.PORTFOLIO_I18N.t(key) : fallback;
    }

    function renderNotes(notes) {
        wall.innerHTML = "";
        if (!notes.length) {
            const empty = document.createElement("div");
            empty.className = "gb-empty-state";
            empty.innerHTML = t(
                "gb.empty",
                "<i class=\"fas fa-feather-alt\"></i>Chưa có lời nhắn nào được lưu trên trình duyệt này — hãy là người đầu tiên để lại dấu ấn!"
            );
            wall.appendChild(empty);
            return;
        }

        notes.forEach((note) => {
            const card = document.createElement("div");
            card.className = "gb-note-card";

            const top = document.createElement("div");
            top.className = "gb-note-top";

            const authorWrap = document.createElement("div");
            authorWrap.className = "gb-note-author";
            const strong = document.createElement("strong");
            strong.textContent = note.author;
            const roleTag = document.createElement("span");
            roleTag.className = "gb-role-tag";
            roleTag.textContent = note.role;
            authorWrap.append(strong, roleTag);

            const metaWrap = document.createElement("div");
            metaWrap.className = "gb-note-meta";
            const dateSpan = document.createElement("span");
            dateSpan.textContent = note.date;
            metaWrap.appendChild(dateSpan);

            if (note.localId) {
                const delBtn = document.createElement("button");
                delBtn.type = "button";
                delBtn.className = "gb-delete-btn";
                delBtn.title = t("gb.deleteTitle", "Xóa lời nhắn này");
                delBtn.innerHTML = "<i class=\"fas fa-trash-alt\"></i>";
                delBtn.addEventListener("click", () => {
                    const updated = readLocalNotes().filter((n) => n.localId !== note.localId);
                    writeLocalNotes(updated);
                    renderNotes(updated);
                });
                metaWrap.appendChild(delBtn);
            }

            top.append(authorWrap, metaWrap);

            const body = document.createElement("p");
            body.className = "gb-note-body";
            body.textContent = note.message;

            card.append(top, body);
            wall.appendChild(card);
        });
    }

    function syncModePill() {
        if (!modePill) return;
        if (supabaseCfg && supabaseCfg.url && supabaseCfg.anonKey) {
            modePill.innerHTML = t("gb.modeCloud", "<i class=\"fas fa-cloud\"></i> Đã kết nối Supabase Realtime");
        } else {
            modePill.innerHTML = t("gb.modeLocal", "<i class=\"fas fa-database\"></i> Lưu cục bộ trên trình duyệt (Static Ready)");
        }
    }

    syncModePill();
    renderNotes(readLocalNotes());

    window.addEventListener("portfolio:langchange", () => {
        syncModePill();
        renderNotes(readLocalNotes());
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const authorEl = document.getElementById("gb-author");
        const roleEl = document.getElementById("gb-role");
        const textEl = document.getElementById("gb-text");
        if (!authorEl || !roleEl || !textEl) return;

        const author = authorEl.value.trim();
        const role = roleEl.value;
        const message = textEl.value.trim();
        if (author.length < 2 || message.length < 3) return;

        const entry = {
            localId: `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
            author,
            role,
            message,
            date: new Date().toLocaleDateString("vi-VN"),
        };

        const notes = [entry, ...readLocalNotes()].slice(0, 30);
        writeLocalNotes(notes);
        renderNotes(notes);
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initAnimatedBackground();
    initTypingRole();
    setupMediaModal();
    setupArticleModal();
    setupContactForm();
    initFloatingPillNav();
    initTimelineHighlight();
    initPortfolioPortal();
    initGuestbook();
});
