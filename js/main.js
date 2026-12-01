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

    const roles = [
        "Software Engineering Student @ LHU",
        "Ngành Khoa học máy tính (CSE) @ VGU",
        "Web Developer & Three.js 3D Graphics",
        "PRESTO — VGU PR & Event Organizer",
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
        const current = roles[roleIdx];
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
        modalImg.src = src;
        modalImg.alt = title || "Preview";
        modalTitle.textContent = title || "Xem ảnh";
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
            openModal(trigger.dataset.modalImg, trigger.dataset.modalTitle);
        });
        trigger.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal(trigger.dataset.modalImg, trigger.dataset.modalTitle);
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

    const articles = {
        medcare: {
            title: "01. Phân hạng bệnh nhân & CSS3 Transition thuần trong MedCare CRM",
            paragraphs: [
                "Trong đồ án MedCare CRM (8 phân hệ quản trị phòng khám), bài toán đặt ra là làm sao chạy hoàn toàn trên trình duyệt với LocalStorage mà vẫn mượt như một ứng dụng SaaS thực thụ.",
                "Về giao diện khảo sát CSAT, mình kết hợp 3 hiệu ứng CSS3 Transition thuần: Hover nâng thẻ nổi, Accordion mở rộng nhận xét bằng max-height + cubic-bezier(0.16, 1, 0.3, 1), và Progress Bar chạy mượt khi tải trang.",
                "Về logic nghiệp vụ, hàm classifyPatient(totalSpent) tự động phân hạng bệnh nhân theo ngưỡng chi tiêu (Vàng >= 15 triệu, Bạc 5–15 triệu, Đồng < 5 triệu) và cập nhật trực tiếp lên biểu đồ Doughnut của Chart.js."
            ],
            link: "https://newbieincodde.github.io/Qu-n-l-Quan-h-Kh-ch-h-ng-CRM-/",
            linkText: "Mở MedCare CRM Live Demo"
        },
        museum: {
            title: "02. Kỹ thuật Unwoven 3D & Raking Light bằng Three.js trong ÉTHÉRÉ Atelier",
            paragraphs: [
                "ÉTHÉRÉ Atelier là thử nghiệm tái hiện chiều sâu vật liệu (đá phù điêu Assyria, sơn dầu impasto của Van Gogh, tranh khắc gỗ Ukiyo-e và thảm dệt Phục hưng) ngay trên nền web.",
                "Hệ thống sử dụng Three.js kết hợp Import Map (Native ES Modules) để không phụ thuộc bundler phức tạp, kèm 26-Ribbon Unwoven Loom Engine tạo hiệu ứng tách dải sợi 3D khi cuộn.",
                "Ngoài ra, chế độ 3D Raking Light cho phép thay đổi góc chiếu sáng xiên (12°, 18°, 45°, 75°) để làm nổi bật từng vết đục và gờ sơn trên bề mặt tác phẩm."
            ],
            link: "https://newbieincodde.github.io/LA-PROGRAMMATION-DU-MUS-E/",
            linkText: "Mở ÉTHÉRÉ Atelier 3D"
        },
        launchpad: {
            title: "03. Tối ưu SVG Sprite & Kéo-thả Stack AI trong Tech Launchpad",
            paragraphs: [
                "Khi xây dựng Aetheria AI | Tech Launchpad, mình muốn tránh phụ thuộc nhiều thư viện icon nặng mà vẫn đảm bảo nét sắc đồng đều trên mọi độ phân giải màn hình.",
                "Giải pháp là gom toàn bộ icon vào một SVG <symbol> sprite ẩn trong HTML và tái sử dụng qua <use>, giảm số request mạng và dễ đồng bộ màu Neon theo CSS variables.",
                "Kết hợp CSS Grid/Flexbox, hiệu ứng cuộn AOS và khu vực kéo-thả lắp ráp stack AI giúp người dùng tương tác trực tiếp ngay tại landing page."
            ],
            link: "https://newbieincodde.github.io/Tech-Launchpad/",
            linkText: "Mở Aetheria AI | Tech Launchpad"
        }
    };

    function openArticle(id) {
        const data = articles[id];
        if (!data) return;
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
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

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

        feedback.textContent = `Cảm ơn ${name}! Lời nhắn từ ${email} đã được ghi nhận. Phạm Ngọc Nhân sẽ phản hồi bạn sớm nhất.`;
        feedback.className = "form-feedback show success";
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initAnimatedBackground();
    initTypingRole();
    setupMediaModal();
    setupArticleModal();
    setupContactForm();
});
