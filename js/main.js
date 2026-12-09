/**
 * Motion & UI Controller — Phạm Ngọc Nhân Portfolio
 * Architecture:
 * 1. Lenis smooth inertial scroll + unified anchor navigation
 * 2. Intersection-paused procedural topographic elevation canvases (Dark & Daylight)
 * 3. Single-rAF scroll coordinator:
 *    - Multi-layer Hero parallax
 *    - Giant 'PORTFOLIO' letter-portal zoom-through + daylight wash transition
 *    - Horizontal scroll-linked Selected Works stage + synchronized project tabs
 *    - Asymmetric Adventure collage depth drift
 *    - Bidirectional Dark/Daylight Floating Capsule Navbar + arrival-locked mascot pill
 * 4. Pointer-tracked 3D spring glass folders (Credentials, IELTS, Tech Notes)
 * 5. Accessible Media & Article modals, Contact form, and localStorage Guestbook
 */

(function () {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenisInstance = null;

    function isReducedMotion() {
        return prefersReducedMotion.matches;
    }

    function clamp(val, min, max) {
        return Math.min(max, Math.max(min, val));
    }

    /* ======================================================================
       1. LENIS SMOOTH SCROLL & UNIFIED SCROLL HELPER
       ====================================================================== */
    function initSmoothScroll() {
        if (typeof window.Lenis === "function" && !isReducedMotion()) {
            lenisInstance = new window.Lenis({
                duration: 1.05,
                smoothWheel: true,
                wheelMultiplier: 0.95,
                touchMultiplier: 1.2,
            });

            function raf(time) {
                if (lenisInstance) {
                    lenisInstance.raf(time);
                }
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    }

    function smoothScrollToY(targetY) {
        const clampedY = Math.max(0, Math.round(targetY));
        if (lenisInstance) {
            lenisInstance.scrollTo(clampedY, { duration: 1.0 });
        } else {
            window.scrollTo({
                top: clampedY,
                behavior: isReducedMotion() ? "auto" : "smooth",
            });
        }
    }

    function smoothScrollToElement(el, offset = -24) {
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        smoothScrollToY(y);
    }

    function setModalScrollLock(locked) {
        document.body.style.overflow = locked ? "hidden" : "";
        if (lenisInstance) {
            if (locked) lenisInstance.stop();
            else lenisInstance.start();
        }
    }

    /* ======================================================================
       2. HIGH-DENSITY 3-OCTAVE fBM TOPOGRAPHIC "VÂN LOANG" + WATER RIPPLE ENGINE
          - True smooth 2D gradient noise (3 octaves + domain warp) -> 14 dense concentric contour rings
          - Interactive click/tap water-drop wave trains physically deform contour rings + expanding liquid caustics
          - Continuous pointer wake trail bends nearby contours like dragging a fingertip over water
       ====================================================================== */
    const MS_SEGMENTS = [
        [],
        [[3, 2]],
        [[2, 1]],
        [[3, 1]],
        [[0, 1]],
        [[3, 0], [1, 2]],
        [[0, 2]],
        [[3, 0]],
        [[3, 0]],
        [[0, 2]],
        [[0, 1], [3, 2]],
        [[0, 1]],
        [[3, 1]],
        [[1, 2]],
        [[3, 2]],
        [],
    ];

    // Fast deterministic 2D gradient noise permutation table for intricate mountain/valley peaks
    const PERM = new Uint8Array(512);
    const GRAD2 = [
        [1, 1], [-1, 1], [1, -1], [-1, -1],
        [1, 0], [-1, 0], [0, 1], [0, -1],
    ];
    (function buildPerm() {
        const p = new Uint8Array(256);
        for (let i = 0; i < 256; i++) p[i] = i;
        let seed = 133742;
        for (let i = 255; i > 0; i--) {
            seed = (seed * 16807) % 2147483647;
            const j = seed % (i + 1);
            const tmp = p[i];
            p[i] = p[j];
            p[j] = tmp;
        }
        for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
    })();

    function gradNoise2D(x, y) {
        const xi = Math.floor(x);
        const yi = Math.floor(y);
        const xf = x - xi;
        const yf = y - yi;

        const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
        const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);

        const X = xi & 255;
        const Y = yi & 255;

        const g00 = GRAD2[PERM[PERM[X] + Y] & 7];
        const g10 = GRAD2[PERM[PERM[X + 1] + Y] & 7];
        const g01 = GRAD2[PERM[PERM[X] + Y + 1] & 7];
        const g11 = GRAD2[PERM[PERM[X + 1] + Y + 1] & 7];

        const n00 = g00[0] * xf + g00[1] * yf;
        const n10 = g10[0] * (xf - 1) + g10[1] * yf;
        const n01 = g01[0] * xf + g01[1] * (yf - 1);
        const n11 = g11[0] * (xf - 1) + g11[1] * (yf - 1);

        const nx0 = n00 + u * (n10 - n00);
        const nx1 = n01 + u * (n11 - n01);
        return nx0 + v * (nx1 - nx0);
    }

    function fbmTopography(x, y, t) {
        // Domain warp creates organic swirling ink-marble contours & nested summit islands
        const warpX = gradNoise2D(x * 0.55 + t * 0.14, y * 0.55 - t * 0.11);
        const warpY = gradNoise2D(x * 0.55 - t * 0.12 + 5.2, y * 0.55 + t * 0.13 + 1.3);

        const wx = x + warpX * 0.92;
        const wy = y + warpY * 0.92;

        // 3 octaves: broad peaks + mid ridges + fine organic detail
        const o1 = gradNoise2D(wx, wy);
        const o2 = gradNoise2D(wx * 2.02 + 11.4, wy * 2.02 - 4.7 + t * 0.08) * 0.46;
        const o3 = gradNoise2D(wx * 4.05 - 7.1, wy * 4.05 + 9.3 - t * 0.06) * 0.2;
        return o1 + o2 + o3;
    }

    // Shared Interactive Water-Ripple Simulation (Click Droplets + Pointer Wake)
    const waterRipples = [];
    const pointerWake = {
        x: -9999,
        y: -9999,
        lastSpawnX: -9999,
        lastSpawnY: -9999,
        energy: 0,
        active: false,
    };

    function spawnWaterRipple(clientX, clientY, isClick) {
        if (isReducedMotion()) return;
        waterRipples.push({
            x: clientX,
            y: clientY,
            born: performance.now(),
            duration: isClick ? 1950 : 950,
            speed: isClick ? 460 : 210,
            strength: isClick ? 1.15 : 0.38,
            bandWidth: isClick ? 112 : 68,
            wavelength: isClick ? 0.095 : 0.075,
            isClick: Boolean(isClick),
        });
        if (waterRipples.length > 14) {
            waterRipples.shift();
        }
    }

    window.addEventListener(
        "pointerdown",
        (e) => {
            spawnWaterRipple(e.clientX, e.clientY, true);
        },
        { passive: true }
    );

    window.addEventListener(
        "pointermove",
        (e) => {
            if (e.pointerType === "touch") return;
            pointerWake.x = e.clientX;
            pointerWake.y = e.clientY;
            pointerWake.active = true;
            pointerWake.energy = 1;

            const dist = Math.hypot(
                e.clientX - pointerWake.lastSpawnX,
                e.clientY - pointerWake.lastSpawnY
            );
            if (dist > 64) {
                pointerWake.lastSpawnX = e.clientX;
                pointerWake.lastSpawnY = e.clientY;
                spawnWaterRipple(e.clientX, e.clientY, false);
            }
        },
        { passive: true }
    );

    window.addEventListener("pointerleave", () => {
        pointerWake.active = false;
    });

    function mountMarchingContourCanvas(canvasId, config) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let cols = 0;
        let rows = 0;
        let cell = 16;
        let field = new Float32Array(0);
        let isVisible = true;
        let rafId = null;
        let time = config.initialPhase || 0;

        function resize() {
            const rect = config.fixedViewport
                ? { width: window.innerWidth, height: window.innerHeight }
                : canvas.parentElement
                  ? canvas.parentElement.getBoundingClientRect()
                  : canvas.getBoundingClientRect();

            dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            width = Math.max(320, Math.floor(rect.width));
            height = Math.max(320, Math.floor(rect.height));
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            cell = width < 720 ? 20 : 14;
            cols = Math.ceil(width / cell) + 1;
            rows = Math.ceil(height / cell) + 1;
            field = new Float32Array(cols * rows);
            renderFrame(performance.now());
        }

        function edgePoint(edge, x0, y0, vTL, vTR, vBR, vBL, level) {
            let frac = 0.5;
            if (edge === 0) {
                const denom = vTR - vTL;
                frac = Math.abs(denom) > 1e-5 ? (level - vTL) / denom : 0.5;
                return [x0 + clamp(frac, 0, 1) * cell, y0];
            }
            if (edge === 1) {
                const denom = vBR - vTR;
                frac = Math.abs(denom) > 1e-5 ? (level - vTR) / denom : 0.5;
                return [x0 + cell, y0 + clamp(frac, 0, 1) * cell];
            }
            if (edge === 2) {
                const denom = vBR - vBL;
                frac = Math.abs(denom) > 1e-5 ? (level - vBL) / denom : 0.5;
                return [x0 + clamp(frac, 0, 1) * cell, y0 + cell];
            }
            const denom = vBL - vTL;
            frac = Math.abs(denom) > 1e-5 ? (level - vTL) / denom : 0.5;
            return [x0, y0 + clamp(frac, 0, 1) * cell];
        }

        function renderFrame(now) {
            ctx.clearRect(0, 0, width, height);

            // Prune expired ripples
            for (let i = waterRipples.length - 1; i >= 0; i--) {
                if (now - waterRipples[i].born > waterRipples[i].duration) {
                    waterRipples.splice(i, 1);
                }
            }

            if (!pointerWake.active) {
                pointerWake.energy *= 0.92;
            } else {
                pointerWake.energy = Math.max(0.35, pointerWake.energy * 0.985);
            }

            // Soft multi-lobe ink-wash ambient depth behind contours
            if (config.washes && config.washes.length) {
                for (let i = 0; i < config.washes.length; i++) {
                    const w = config.washes[i];
                    const cx = width * (w.x + Math.sin(time * 0.4 + i * 2.1) * 0.08);
                    const cy = height * (w.y + Math.cos(time * 0.34 + i * 1.7) * 0.08);
                    const radius = Math.max(width, height) * w.radius;
                    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
                    grad.addColorStop(0, w.color);
                    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, width, height);
                }
            }

            // Precompute active water ripple parameters in canvas-local coordinates
            const cRect = config.fixedViewport ? { left: 0, top: 0 } : canvas.getBoundingClientRect();
            const activeRipples = [];
            for (let i = 0; i < waterRipples.length; i++) {
                const rp = waterRipples[i];
                const ageMs = now - rp.born;
                const ageSec = ageMs * 0.001;
                const lifeNorm = clamp(ageMs / rp.duration, 0, 1);
                const radius = ageSec * rp.speed;
                const envelope = Math.pow(1 - lifeNorm, 1.55) * rp.strength;
                activeRipples.push({
                    x: rp.x - cRect.left,
                    y: rp.y - cRect.top,
                    radius,
                    maxReach: radius + rp.bandWidth * 2.2,
                    minReach: Math.max(0, radius - rp.bandWidth * 2.4),
                    invBand2: 1 / (rp.bandWidth * rp.bandWidth),
                    wavelength: rp.wavelength,
                    envelope,
                    lifeNorm,
                    isClick: rp.isClick,
                });
            }

            // 1. Evaluate 3-octave fBM topography + physical water-ripple displacement
            const scrollDrift = window.scrollY * 0.0018;
            const scale = config.scale || 0.0029;
            const t = time;
            const wakeX = pointerWake.x - cRect.left;
            const wakeY = pointerWake.y - cRect.top;
            const wakeE = pointerWake.energy;
            const rCount = activeRipples.length;

            for (let r = 0; r < rows; r++) {
                const sy = r * cell;
                const wy = sy * scale + scrollDrift;
                const rowOffset = r * cols;

                for (let c = 0; c < cols; c++) {
                    const sx = c * cell;
                    const wx = sx * scale;
                    let val = fbmTopography(wx, wy, t);

                    // Subtle live water dimple right under cursor
                    if (wakeE > 0.02) {
                        const dxw = sx - wakeX;
                        const dyw = sy - wakeY;
                        const d2w = dxw * dxw + dyw * dyw;
                        if (d2w < 48000) {
                            val += wakeE * Math.exp(-d2w / 14500) * 0.28 * Math.cos(Math.sqrt(d2w) * 0.065 - t * 4.2);
                        }
                    }

                    // Expanding physical water wave packets from clicks & pointer trails
                    for (let ri = 0; ri < rCount; ri++) {
                        const ar = activeRipples[ri];
                        const dx = sx - ar.x;
                        const dy = sy - ar.y;
                        if (Math.abs(dx) > ar.maxReach || Math.abs(dy) > ar.maxReach) continue;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist > ar.maxReach || dist < ar.minReach) continue;
                        const delta = dist - ar.radius;
                        const gauss = Math.exp(-(delta * delta) * ar.invBand2);
                        val += ar.envelope * gauss * Math.sin(delta * ar.wavelength);
                    }

                    field[rowOffset + c] = val;
                }
            }

            // Extra vivid presence on Hero top viewport, rich steady prominence everywhere else
            const heroBoost =
                config.heroBoost && window.innerHeight > 0
                    ? 1 + 0.26 * clamp(1 - window.scrollY / (window.innerHeight * 0.9), 0, 1)
                    : 1;

            // 2. Extract 14 dense concentric contour rings via Marching Squares
            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            const levels = config.levels;
            for (let li = 0; li < levels.length; li++) {
                const lv = levels[li];
                const threshold = lv.value;
                const alpha = Math.min(0.88, lv.alpha * heroBoost);

                ctx.beginPath();
                ctx.strokeStyle = `rgba(${lv.rgb}, ${alpha.toFixed(3)})`;
                ctx.lineWidth = lv.width;

                for (let r = 0; r < rows - 1; r++) {
                    const y0 = r * cell;
                    const r0 = r * cols;
                    const r1 = (r + 1) * cols;

                    for (let c = 0; c < cols - 1; c++) {
                        const vTL = field[r0 + c];
                        const vTR = field[r0 + c + 1];
                        const vBR = field[r1 + c + 1];
                        const vBL = field[r1 + c];

                        const idx =
                            (vTL >= threshold ? 8 : 0) |
                            (vTR >= threshold ? 4 : 0) |
                            (vBR >= threshold ? 2 : 0) |
                            (vBL >= threshold ? 1 : 0);

                        if (idx === 0 || idx === 15) continue;

                        const x0 = c * cell;
                        const segs = MS_SEGMENTS[idx];
                        for (let s = 0; s < segs.length; s++) {
                            const pA = edgePoint(segs[s][0], x0, y0, vTL, vTR, vBR, vBL, threshold);
                            const pB = edgePoint(segs[s][1], x0, y0, vTL, vTR, vBR, vBL, threshold);
                            ctx.moveTo(pA[0], pA[1]);
                            ctx.lineTo(pB[0], pB[1]);
                        }
                    }
                }

                ctx.stroke();
            }

            // 3. Draw luminous expanding water-drop concentric rings on every click!
            for (let ri = 0; ri < rCount; ri++) {
                const ar = activeRipples[ri];
                if (!ar.isClick) continue;
                const baseFade = Math.pow(1 - ar.lifeNorm, 1.35);

                // Soft liquid splash sheen right at impact center
                if (ar.lifeNorm < 0.35) {
                    const splashR = Math.max(12, ar.radius * 0.55);
                    const splashA = (1 - ar.lifeNorm / 0.35) * config.rippleCoreAlpha;
                    const splashGrad = ctx.createRadialGradient(ar.x, ar.y, 0, ar.x, ar.y, splashR);
                    splashGrad.addColorStop(0, `rgba(${config.ripplePrimaryRgb}, ${splashA.toFixed(3)})`);
                    splashGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
                    ctx.fillStyle = splashGrad;
                    ctx.beginPath();
                    ctx.arc(ar.x, ar.y, splashR, 0, Math.PI * 2);
                    ctx.fill();
                }

                // 3 concentric damped water-ripple rings expanding outward
                const ringOffsets = [
                    { dr: 0, rgb: config.ripplePrimaryRgb, w: 2.3, mult: 0.72 },
                    { dr: -38, rgb: config.rippleSecondaryRgb, w: 1.6, mult: 0.52 },
                    { dr: -78, rgb: config.ripplePrimaryRgb, w: 1.15, mult: 0.34 },
                ];

                for (let k = 0; k < ringOffsets.length; k++) {
                    const ro = ringOffsets[k];
                    const rr = ar.radius + ro.dr;
                    if (rr <= 3) continue;
                    const ringAlpha = baseFade * ro.mult;
                    if (ringAlpha < 0.015) continue;

                    ctx.beginPath();
                    ctx.arc(ar.x, ar.y, rr, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(${ro.rgb}, ${ringAlpha.toFixed(3)})`;
                    ctx.lineWidth = ro.w;
                    ctx.stroke();
                }
            }
        }

        function loop(now) {
            if (!isVisible || document.hidden || isReducedMotion()) {
                rafId = null;
                return;
            }
            time += config.speed || 0.0042;
            renderFrame(now);
            rafId = requestAnimationFrame(loop);
        }

        if (!config.fixedViewport) {
            const target = config.observeEl || canvas;
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        isVisible = entry.isIntersecting;
                        if (isVisible && !rafId && !isReducedMotion()) {
                            rafId = requestAnimationFrame(loop);
                        }
                    });
                },
                { threshold: 0.01 }
            );
            observer.observe(target);
        }

        document.addEventListener("visibilitychange", () => {
            if (!document.hidden && isVisible && !rafId && !isReducedMotion()) {
                rafId = requestAnimationFrame(loop);
            }
        });

        resize();
        window.addEventListener("resize", resize, { passive: true });
        if (!isReducedMotion()) {
            rafId = requestAnimationFrame(loop);
        }
    }

    function initTopographyCanvases() {
        // Generate 14 densely nested contour elevation levels (alternating fine minor + crisp bold index rings)
        function buildContourLevels(minorRgb, majorRgb, accentRgb, minorAlpha, majorAlpha, accentAlpha) {
            const thresholds = [-0.94, -0.78, -0.62, -0.46, -0.30, -0.14, 0.02, 0.18, 0.34, 0.50, 0.66, 0.82, 0.98];
            return thresholds.map((value, idx) => {
                if (idx % 4 === 1) {
                    return { value, rgb: majorRgb, alpha: majorAlpha, width: 1.65 };
                }
                if (idx % 4 === 3) {
                    return { value, rgb: accentRgb, alpha: accentAlpha, width: 1.35 };
                }
                return { value, rgb: minorRgb, alpha: minorAlpha, width: 0.95 };
            });
        }

        // 1. Global Full-Site Dark Topographic Canvas (Hero, About, Skills, Portal, Contact)
        mountMarchingContourCanvas("ambient-topo-canvas", {
            fixedViewport: true,
            heroBoost: true,
            scale: 0.0029,
            speed: 0.0045,
            initialPhase: 0.8,
            ripplePrimaryRgb: "46, 230, 86",
            rippleSecondaryRgb: "245, 207, 39",
            rippleCoreAlpha: 0.28,
            washes: [
                { x: 0.22, y: 0.32, radius: 0.56, color: "rgba(18, 138, 56, 0.15)" },
                { x: 0.78, y: 0.68, radius: 0.52, color: "rgba(210, 178, 20, 0.085)" },
            ],
            levels: buildContourLevels(
                "178, 224, 194",
                "46, 230, 86",
                "245, 207, 39",
                0.17,
                0.38,
                0.28
            ),
        });

        // 2. Daylight Exhibition Zone Topographic Canvas (Selected Works, Photo Scatter & 3D Folders)
        const daylightEl = document.getElementById("daylight-zone");
        mountMarchingContourCanvas("daylight-topo-canvas", {
            fixedViewport: false,
            observeEl: daylightEl,
            heroBoost: false,
            scale: 0.0029,
            speed: 0.004,
            initialPhase: 2.6,
            ripplePrimaryRgb: "11, 132, 54",
            rippleSecondaryRgb: "178, 140, 14",
            rippleCoreAlpha: 0.2,
            washes: [
                { x: 0.22, y: 0.28, radius: 0.52, color: "rgba(11, 128, 52, 0.07)" },
                { x: 0.8, y: 0.72, radius: 0.48, color: "rgba(196, 166, 22, 0.06)" },
            ],
            levels: buildContourLevels(
                "22, 42, 32",
                "11, 118, 48",
                "160, 126, 14",
                0.13,
                0.29,
                0.22
            ),
        });
    }

    /* ======================================================================
       3. UNIFIED SCROLL COORDINATOR (PARALLAX, PORTAL, WORKS, NAV)
       ====================================================================== */
    function initScrollExperience() {
        const heroOuter = document.querySelector(".hero-stage-outer");
        const heroLayers = Array.from(document.querySelectorAll(".hero-layer[data-parallax-speed]"));

        const portalOuter = document.getElementById("portfolio-portal");
        const portalWordmark = document.getElementById("portal-wordmark");

        const daylightZone = document.getElementById("daylight-zone");
        const worksOuter = document.getElementById("works-scroll-outer");
        const worksViewport = document.getElementById("works-viewport");
        const worksTrack = document.getElementById("works-track");
        const workTabs = Array.from(document.querySelectorAll(".work-tab"));
        const workPanels = Array.from(document.querySelectorAll(".work-showcase-panel"));

        const scatterOuter = document.getElementById("life-scatter");
        const scatterCards = Array.from(document.querySelectorAll("[data-scatter-card]"));
        const scatterState = {
            progress: 0,
            mx: 0,
            my: 0,
            targetMx: 0,
            targetMy: 0,
            hoveredCard: null,
            hoverRx: 0,
            hoverRy: 0,
            inView: false,
            rafId: null,
        };

        function renderScatterFrame() {
            if (!scatterOuter || !scatterCards.length) return;
            if (isReducedMotion() || window.innerWidth <= 768) {
                scatterCards.forEach((card) => {
                    card.style.opacity = "";
                    card.style.transform = "";
                });
                return;
            }

            // Smooth inertial damping for mouse parallax
            scatterState.mx += (scatterState.targetMx - scatterState.mx) * 0.1;
            scatterState.my += (scatterState.targetMy - scatterState.my) * 0.1;

            const vw = window.innerWidth || 1440;
            const vh = window.innerHeight || 900;
            const radiusX = Math.min(vw * 0.44, 620);
            const radiusY = Math.min(vh * 0.39, 340);
            const count = scatterCards.length;
            const pGlobal = scatterState.progress;

            scatterCards.forEach((card, i) => {
                // Staggered lifecycle: emerges near center -> expands outward -> drifts past outer edge!
                const start = (i / count) * 0.72;
                const activeSpan = 0.28;
                const life = (pGlobal - start) / activeSpan; // <0 hidden, 0..1 entering/mid, >1 expanding outward to edges

                if (life <= 0) {
                    card.style.opacity = "0";
                    card.style.pointerEvents = "none";
                    card.style.transform = "translate3d(-50%, -50%, 0) scale(0.42)";
                    return;
                }

                const enter = clamp(life, 0, 1);
                const enterEase = 1 - Math.pow(1 - enter, 3);
                const driftOut = Math.max(0, life - 1); // continues pushing already-shown photos outward!

                const dx = Number(card.dataset.dx || 0);
                const dy = Number(card.dataset.dy || 0);
                const baseRot = Number(card.dataset.rot || 0);
                const depth = Number(card.dataset.depth || 1);

                // Radial expansion: starts close to center (0.14), reaches mid-ring (0.82), then keeps flying outward (up to ~2.1x)
                const radialMult = 0.14 + enterEase * 0.68 + driftOut * 0.62;
                const parallaxX = scatterState.mx * 34 * depth;
                const parallaxY = scatterState.my * 24 * depth;

                const isHovered = scatterState.hoveredCard === card;
                const liftY = isHovered ? -8 : 0;

                const x = dx * radiusX * radialMult + parallaxX;
                const y = dy * radiusY * radialMult + parallaxY + liftY;

                // Scale grows smoothly as the photo approaches and flies outward toward camera edge
                const scale = 0.45 + enterEase * 0.52 + Math.min(0.45, driftOut * 0.24);
                const rot = baseRot + scatterState.mx * 3.5 * depth + (dx >= 0 ? 1 : -1) * driftOut * 3.2;

                // Fade in quickly on arrival, fade softly out once drifting past outer edges (last 3 photos remain crisp at bottom)
                const isFinalWave = i >= count - 4;
                const fadeIn = clamp(life * 2.6, 0, 1);
                const fadeOut = isFinalWave
                    ? 1 - clamp((driftOut - 0.95) * 0.55, 0, 0.45)
                    : 1 - clamp((driftOut - 0.25) * 0.58, 0, 0.92);
                const alpha = fadeIn * fadeOut;

                const tiltX = isHovered ? scatterState.hoverRx : -scatterState.my * 5 * depth;
                const tiltY = isHovered ? scatterState.hoverRy : scatterState.mx * 6 * depth;

                card.style.zIndex = String(isHovered ? 60 : 10 + i);
                card.style.opacity = alpha.toFixed(3);
                card.style.pointerEvents = alpha > 0.2 ? "auto" : "none";
                card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
            });
        }

        function startScatterLoop() {
            if (scatterState.rafId || !scatterState.inView || isReducedMotion()) return;
            function step() {
                if (!scatterState.inView || document.hidden || isReducedMotion()) {
                    scatterState.rafId = null;
                    return;
                }
                renderScatterFrame();
                scatterState.rafId = requestAnimationFrame(step);
            }
            scatterState.rafId = requestAnimationFrame(step);
        }

        if (scatterOuter && scatterCards.length) {
            const scatterObs = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        scatterState.inView = entry.isIntersecting;
                        if (scatterState.inView) {
                            startScatterLoop();
                        }
                    });
                },
                { threshold: 0.01 }
            );
            scatterObs.observe(scatterOuter);

            scatterOuter.addEventListener(
                "pointermove",
                (e) => {
                    if (isReducedMotion() || e.pointerType === "touch") return;
                    const rect = scatterOuter.getBoundingClientRect();
                    const nx = clamp(((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -1, 1);
                    const ny = clamp(((e.clientY - window.innerHeight / 2) / Math.max(1, window.innerHeight / 2)), -1, 1);
                    scatterState.targetMx = nx;
                    scatterState.targetMy = ny;
                },
                { passive: true }
            );

            scatterOuter.addEventListener("pointerleave", () => {
                scatterState.targetMx = 0;
                scatterState.targetMy = 0;
                scatterState.hoveredCard = null;
            });

            scatterCards.forEach((card) => {
                card.addEventListener("pointermove", (e) => {
                    if (isReducedMotion() || e.pointerType === "touch") return;
                    const r = card.getBoundingClientRect();
                    const px = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
                    const py = clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
                    scatterState.hoveredCard = card;
                    scatterState.hoverRy = (px - 0.5) * 14;
                    scatterState.hoverRx = (0.5 - py) * 12;
                });

                card.addEventListener("pointerleave", () => {
                    if (scatterState.hoveredCard === card) {
                        scatterState.hoveredCard = null;
                        scatterState.hoverRx = 0;
                        scatterState.hoverRy = 0;
                    }
                });
            });
        }

        const nav = document.getElementById("floating-nav");
        const navTrack = document.getElementById("pill-nav-track");
        const navIndicator = document.getElementById("pill-active-indicator");
        const navLinks = navTrack ? Array.from(navTrack.querySelectorAll(".pill-nav-link")) : [];
        const navTargets = navLinks
            .map((link) => ({
                link,
                section: link.dataset.section || "",
                el: document.getElementById(link.dataset.section || ""),
            }))
            .filter((item) => item.el);

        /* --- Portfolio Mode Tabs (Projects | Certificates) & Horizontal Works Helpers --- */
        const portfolioTabs = Array.from(document.querySelectorAll("[data-portfolio-tab]"));
        const certsPanel = document.getElementById("certificates-panel");
        const certsTrack = document.getElementById("certificates-track");
        let activePortfolioMode = "projects";

        function isDesktopHorizontalWorks() {
            return window.innerWidth > 1080 && !isReducedMotion();
        }

        function setPortfolioTab(mode, shouldScrollTop = false) {
            activePortfolioMode = mode === "certificates" ? "certificates" : "projects";
            const isCert = activePortfolioMode === "certificates";

            portfolioTabs.forEach((tab) => {
                const active = tab.dataset.portfolioTab === activePortfolioMode;
                tab.classList.toggle("is-active", active);
                tab.setAttribute("aria-selected", active ? "true" : "false");
            });

            if (worksViewport) worksViewport.hidden = isCert;
            if (certsPanel) certsPanel.hidden = !isCert;

            if (shouldScrollTop && worksOuter) {
                const targetTop = worksOuter.getBoundingClientRect().top + window.scrollY;
                if (Math.abs(window.scrollY - targetTop) > 24) {
                    smoothScrollToY(targetTop);
                }
            }
            requestScrollTick();
        }

        function scrollToProjectIndex(idx) {
            if (activePortfolioMode !== "projects") {
                setPortfolioTab("projects", false);
            }
            const clampedIdx = clamp(idx, 0, Math.max(0, workPanels.length - 1));

            if (isDesktopHorizontalWorks() && worksOuter && workPanels.length > 1) {
                const outerTop = worksOuter.getBoundingClientRect().top + window.scrollY;
                const scrollable = Math.max(0, worksOuter.offsetHeight - window.innerHeight);
                const targetRatio = clampedIdx / (workPanels.length - 1);
                smoothScrollToY(outerTop + scrollable * targetRatio);
            } else if (workPanels[clampedIdx]) {
                smoothScrollToElement(workPanels[clampedIdx], -88);
            }
        }

        portfolioTabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                setPortfolioTab(tab.dataset.portfolioTab || "projects", true);
            });
        });

        /* --- Floating Navbar Indicator, Mascot Physics & Arrival Lock --- */
        const mascotWrap = document.getElementById("nav-mascot-wrap");
        let lastIndicatorLeft = null;
        let mascotLeanTimer = null;
        let lockedSectionName = null;
        let lockTimer = null;

        function triggerMascotFlight(deltaX) {
            if (!mascotWrap || isReducedMotion() || Math.abs(deltaX) < 6) return;
            const leanDeg = clamp(deltaX * 0.085, -18, 18);
            const hopPx = -Math.min(10, Math.max(4, Math.abs(deltaX) * 0.032));
            mascotWrap.style.setProperty("--mascot-lean", `${leanDeg.toFixed(1)}deg`);
            mascotWrap.style.setProperty("--mascot-hop", `${hopPx.toFixed(1)}px`);

            if (mascotLeanTimer) clearTimeout(mascotLeanTimer);
            mascotLeanTimer = setTimeout(() => {
                mascotWrap.style.setProperty("--mascot-lean", "0deg");
                mascotWrap.style.setProperty("--mascot-hop", "0px");
                mascotLeanTimer = null;
            }, 260);
        }

        if (mascotWrap) {
            window.addEventListener(
                "pointermove",
                (e) => {
                    if (isReducedMotion() || e.pointerType === "touch") return;
                    const rect = mascotWrap.getBoundingClientRect();
                    if (rect.width === 0) return;
                    const cx = rect.left + rect.width / 2;
                    const dx = clamp((e.clientX - cx) / 260, -1, 1);
                    mascotWrap.style.setProperty("--mascot-gaze-x", `${(dx * 3).toFixed(2)}px`);
                    mascotWrap.style.setProperty("--mascot-gaze-rot", `${(dx * 7).toFixed(2)}deg`);
                },
                { passive: true }
            );
        }

        function moveIndicatorTo(activeLink) {
            if (!activeLink || !navIndicator || !navTrack) return;
            const left = activeLink.offsetLeft;
            const width = activeLink.offsetWidth;
            if (lastIndicatorLeft !== null && lastIndicatorLeft !== left) {
                triggerMascotFlight(left - lastIndicatorLeft);
            }
            lastIndicatorLeft = left;

            navIndicator.style.transform = `translate3d(${left}px, 0, 0)`;
            navIndicator.style.width = `${width}px`;

            if (navTrack.scrollWidth > navTrack.clientWidth + 4) {
                const targetScroll = Math.max(0, left - navTrack.clientWidth / 2 + width / 2);
                navTrack.scrollTo({ left: targetScroll, behavior: "smooth" });
            }
        }

        function setActiveNavSection(sectionName) {
            const matched = navLinks.find((l) => l.dataset.section === sectionName);
            if (!matched) return;
            navLinks.forEach((l) => l.classList.remove("active"));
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

        function lockNavTo(sectionName) {
            lockedSectionName = sectionName;
            if (sectionName) setActiveNavSection(sectionName);
            if (lockTimer) clearTimeout(lockTimer);
            lockTimer = setTimeout(releaseScrollSpyLock, 1400);
        }

        function hasReachedLockedSection() {
            if (!lockedSectionName) return true;
            if (lockedSectionName === "home") return window.scrollY <= 40;
            const el = document.getElementById(lockedSectionName);
            if (!el) return true;
            const rect = el.getBoundingClientRect();
            const atBottom =
                lockedSectionName === "contact" &&
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
            return atBottom || Math.abs(rect.top) <= 96;
        }

        navLinks.forEach((link) => {
            link.addEventListener("click", (e) => {
                const sectionId = link.dataset.section;
                const targetEl = sectionId ? document.getElementById(sectionId) : null;
                if (!targetEl) return;
                e.preventDefault();
                lockNavTo(sectionId);
                if (sectionId === "home") {
                    smoothScrollToY(0);
                } else {
                    smoothScrollToElement(targetEl, sectionId === "portfolio" ? 0 : -20);
                }
                history.replaceState(null, "", `#${sectionId}`);
            });
        });

        /* --- Internal Anchor Smooth Jumps (Hero CTAs, Timeline Links, Folder Sheets, Footer) --- */
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            if (anchor.classList.contains("pill-nav-link")) return;
            anchor.addEventListener("click", (e) => {
                const href = anchor.getAttribute("href");
                if (!href || href === "#") return;
                if (href === "#top" || href === "#home") {
                    e.preventDefault();
                    lockNavTo("home");
                    smoothScrollToY(0);
                    history.replaceState(null, "", href);
                    return;
                }
                if (href === "#project-museum") {
                    e.preventDefault();
                    scrollToProjectIndex(0);
                    return;
                }
                if (href === "#project-launchpad") {
                    e.preventDefault();
                    scrollToProjectIndex(1);
                    return;
                }
                if (href === "#project-medcare") {
                    e.preventDefault();
                    scrollToProjectIndex(2);
                    return;
                }
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const parentSec = target.closest("section[id]");
                    if (parentSec) lockNavTo(parentSec.id);
                    smoothScrollToElement(target, href === "#portfolio" || href === "#portfolio-portal" ? 0 : -64);
                    history.replaceState(null, "", href);
                }
            });
        });

        window.addEventListener("wheel", releaseScrollSpyLock, { passive: true });
        window.addEventListener("touchstart", releaseScrollSpyLock, { passive: true });

        /* --- Single-rAF Scroll Update --- */
        let ticking = false;

        function updateScrollFrame() {
            ticking = false;
            const y = window.scrollY;
            const vh = window.innerHeight || 1;
            const reduced = isReducedMotion();

            // A. Hero Multi-Layer Parallax
            if (heroOuter && heroLayers.length) {
                if (!reduced && window.innerWidth > 960) {
                    const rect = heroOuter.getBoundingClientRect();
                    if (rect.bottom > -100 && rect.top < vh) {
                        const progress = clamp(-rect.top / Math.max(1, heroOuter.offsetHeight - vh * 0.4), 0, 1.2);
                        heroLayers.forEach((layer) => {
                            const speed = Number(layer.dataset.parallaxSpeed || 0.2);
                            const offset = Math.round(progress * speed * -130);
                            layer.style.setProperty("--parallax-y", `${offset}px`);
                        });
                    }
                } else {
                    heroLayers.forEach((layer) => layer.style.setProperty("--parallax-y", "0px"));
                }
            }

            // B. Giant 'PORTFOLIO' Portal Zoom-Through & Daylight Wash
            if (portalOuter && portalWordmark) {
                if (!reduced) {
                    const pRect = portalOuter.getBoundingClientRect();
                    const totalScroll = Math.max(1, portalOuter.offsetHeight - vh);
                    const rawP = clamp(-pRect.top / totalScroll, 0, 1);

                    if (rawP <= 0.02) {
                        portalOuter.style.setProperty("--portal-scale", "1");
                        portalOuter.style.setProperty("--portal-wash", "0");
                        portalOuter.style.setProperty("--portal-ui-alpha", "1");
                    } else {
                        const zoomT = clamp((rawP - 0.08) / 0.92, 0, 1);
                        const scale = 1 + Math.pow(zoomT, 2.35) * 16.5;
                        const uiAlpha = clamp(1 - rawP * 3.1, 0, 1);
                        const wash = clamp((rawP - 0.56) / 0.4, 0, 1);

                        portalOuter.style.setProperty("--portal-scale", scale.toFixed(3));
                        portalOuter.style.setProperty("--portal-ui-alpha", uiAlpha.toFixed(3));
                        portalOuter.style.setProperty("--portal-wash", wash.toFixed(3));
                    }
                } else {
                    portalOuter.style.setProperty("--portal-scale", "1");
                    portalOuter.style.setProperty("--portal-wash", "0");
                    portalOuter.style.setProperty("--portal-ui-alpha", "1");
                }
            }

            // C. Horizontal Portfolio Stage (both Projects & Certificates scroll horizontally!)
            if (worksOuter) {
                const isCert = activePortfolioMode === "certificates";
                const activeViewport = isCert ? certsPanel : worksViewport;
                const activeTrack = isCert ? certsTrack : worksTrack;
                const cssVar = isCert ? "--certs-x" : "--works-x";

                if (activeViewport && activeTrack && isDesktopHorizontalWorks()) {
                    const wRect = worksOuter.getBoundingClientRect();
                    const scrollable = Math.max(1, worksOuter.offsetHeight - vh);
                    const wProgress = clamp(-wRect.top / scrollable, 0, 1);

                    const styles = window.getComputedStyle(activeViewport);
                    const padX =
                        (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
                    const innerWidth = activeViewport.clientWidth - padX;
                    const maxShift = Math.max(0, activeTrack.scrollWidth - innerWidth);
                    const shiftX = -wProgress * maxShift;

                    activeTrack.style.setProperty(cssVar, `${shiftX.toFixed(1)}px`);
                } else {
                    if (worksTrack) worksTrack.style.setProperty("--works-x", "0px");
                    if (certsTrack) certsTrack.style.setProperty("--certs-x", "0px");
                }
            }

            // D. Scroll-Driven Radial Fly-Through Photo Scatter (#life-scatter)
            if (scatterOuter && scatterCards.length) {
                const sRect = scatterOuter.getBoundingClientRect();
                const scrollable = Math.max(1, scatterOuter.offsetHeight - vh);
                scatterState.progress = clamp(-sRect.top / scrollable, 0, 1);
                renderScatterFrame();
            }

            // E. Floating Capsule Navbar Visibility + Bidirectional Daylight Mode + Active Section
            if (nav) {
                const alwaysFitDesktop = window.innerWidth >= 1280;
                nav.classList.toggle("is-visible", alwaysFitDesktop || y > 110);

                if (daylightZone) {
                    const dzRect = daylightZone.getBoundingClientRect();
                    const navProbeY = 54;
                    const inDaylight = dzRect.top <= navProbeY && dzRect.bottom >= navProbeY;
                    nav.classList.toggle("is-daylight", inDaylight);
                }

                if (lockedSectionName) {
                    if (hasReachedLockedSection()) {
                        releaseScrollSpyLock();
                    } else {
                        return;
                    }
                }

                const probeDocY = y + vh * 0.28;
                let current = navTargets[0];
                if (vh + y >= document.documentElement.scrollHeight - 40) {
                    current = navTargets[navTargets.length - 1];
                } else {
                    for (const item of navTargets) {
                        const itemTop = item.el.getBoundingClientRect().top + y;
                        if (probeDocY >= itemTop) {
                            current = item;
                        }
                    }
                }
                if (current) {
                    setActiveNavSection(current.section);
                }
            }
        }

        function requestScrollTick() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(updateScrollFrame);
            }
        }

        window.addEventListener("scroll", requestScrollTick, { passive: true });
        window.addEventListener(
            "resize",
            () => {
                requestScrollTick();
                const active = navTrack ? navTrack.querySelector(".pill-nav-link.active") : null;
                if (active) moveIndicatorTo(active);
            },
            { passive: true }
        );

        window.addEventListener("portfolio:langchange", () => {
            requestAnimationFrame(() => {
                const active = navTrack ? navTrack.querySelector(".pill-nav-link.active") : null;
                if (active) moveIndicatorTo(active);
            });
        });

        updateScrollFrame();
    }

    /* ======================================================================
       4. POINTER-TRACKED 3D GLASS FOLDERS & INTERACTIVE TIMELINES
       ====================================================================== */
    function initGlassFolders() {
        const folders = Array.from(document.querySelectorAll("[data-folder-card]"));
        if (!folders.length) return;

        function setFolderOpen(folder, open) {
            folder.setAttribute("data-open", open ? "true" : "false");
            const frontBtn = folder.querySelector(".gf-front");
            if (frontBtn) {
                frontBtn.setAttribute("aria-expanded", open ? "true" : "false");
            }
        }

        folders.forEach((folder) => {
            const frontBtn = folder.querySelector(".gf-front");

            folder.addEventListener("pointermove", (e) => {
                if (isReducedMotion() || e.pointerType === "touch") return;
                const rect = folder.getBoundingClientRect();
                const px = clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0, 1);
                const py = clamp((e.clientY - rect.top) / Math.max(1, rect.height), 0, 1);

                const ry = (px - 0.5) * 14;
                const rx = (0.5 - py) * 11;
                folder.style.setProperty("--gf-rx", `${rx.toFixed(2)}deg`);
                folder.style.setProperty("--gf-ry", `${ry.toFixed(2)}deg`);
                folder.style.setProperty("--gf-sx", `${(px * 100).toFixed(1)}%`);
                folder.style.setProperty("--gf-sy", `${(py * 100).toFixed(1)}%`);
            });

            folder.addEventListener("pointerleave", () => {
                folder.style.setProperty("--gf-rx", "0deg");
                folder.style.setProperty("--gf-ry", "0deg");
            });

            folder.addEventListener("click", (e) => {
                if (e.target.closest(".gf-sheet") && folder.getAttribute("data-open") === "true") {
                    return;
                }
                e.stopPropagation();
                const isOpen = folder.getAttribute("data-open") === "true";
                folders.forEach((other) => {
                    if (other !== folder) setFolderOpen(other, false);
                });
                setFolderOpen(folder, !isOpen);
            });
        });

        document.addEventListener("click", (e) => {
            if (!e.target.closest("[data-folder-card]")) {
                folders.forEach((f) => setFolderOpen(f, false));
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                folders.forEach((f) => setFolderOpen(f, false));
            }
        });
    }

    function initTimelineHighlight() {
        document.querySelectorAll(".timeline-list").forEach((list) => {
            const items = Array.from(list.querySelectorAll(".timeline-item"));
            items.forEach((item) => {
                const activate = () => {
                    items.forEach((i) => i.classList.remove("is-active"));
                    item.classList.add("is-active");
                };
                item.addEventListener("click", activate);
                item.addEventListener("focus", activate);
            });
        });
    }

    /* ======================================================================
       5. MODALS, CONTACT FORM & LOCALSTORAGE GUESTBOOK
       ====================================================================== */
    function setupMediaModal() {
        const modal = document.getElementById("media-modal");
        const modalImg = document.getElementById("media-modal-img");
        const modalTitle = document.getElementById("media-modal-title");
        const closeBtn = document.getElementById("close-media-btn");
        if (!modal || !modalImg) return;

        function openModal(src, title) {
            const fallbackTitle =
                window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.getLang() === "en"
                    ? "Certificate Preview"
                    : "Xem chứng chỉ";
            modalImg.src = src;
            modalImg.alt = title || fallbackTitle;
            if (modalTitle) modalTitle.textContent = title || fallbackTitle;
            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
            setModalScrollLock(true);
        }

        function closeModal() {
            modal.classList.remove("open");
            modal.setAttribute("aria-hidden", "true");
            setModalScrollLock(false);
        }

        document.querySelectorAll("[data-modal-img]").forEach((trigger) => {
            trigger.addEventListener("click", (e) => {
                e.stopPropagation();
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
            if (e.target === modal || e.target.classList.contains("cert-modal-pure-dialog")) closeModal();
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
                        "Trong đồ án MedCare CRM (8 phân hệ quản trị phòng khám), bài toán đặt ra là vận hành độc lập ngay trên trình duyệt với LocalStorage mà vẫn phản hồi tức thì như một hệ thống SaaS thực tế.",
                        "Ở giao diện khảo sát CSAT, mình kết hợp 3 hiệu ứng CSS3 Transition thuần: nâng bề mặt thẻ khi tương tác, mở rộng nhận xét bằng cubic-bezier(0.16, 1, 0.3, 1), và thanh tiến độ chuyển động mượt khi tải dữ liệu.",
                        "Về nghiệp vụ, hàm classifyPatient(totalSpent) tự động phân hạng bệnh nhân theo ngưỡng chi tiêu (Vàng >= 15 triệu, Bạc 5–15 triệu, Đồng < 5 triệu) và đồng bộ trực tiếp lên biểu đồ Doughnut của Chart.js.",
                    ],
                    link: "https://newbieincodde.github.io/Qu-n-l-Quan-h-Kh-ch-h-ng-CRM-/",
                    linkText: "Mở MedCare CRM Live Demo ↗",
                },
                museum: {
                    title: "02. Kỹ thuật Unwoven 3D & Raking Light bằng Three.js trong ÉTHÉRÉ Atelier",
                    paragraphs: [
                        "ÉTHÉRÉ Atelier tái hiện chiều sâu bề mặt vật liệu — từ phù điêu đá Assyria, sơn dầu impasto của Van Gogh đến tranh khắc gỗ Ukiyo-e và thảm dệt Phục hưng — ngay trên trình duyệt.",
                        "Hệ thống kết hợp Three.js với Import Map (Native ES Modules) để giữ mã nguồn gọn sạch không cần bundler nặng, đi kèm 26-Ribbon Unwoven Loom Engine tạo chuyển động tách dải sợi 3D theo thao tác cuộn.",
                        "Chế độ chiếu sáng xiên 3D Raking Light thay đổi góc nguồn sáng (12°, 18°, 45°, 75°) giúp lộ rõ từng vết đục trên đá và độ nổi của lớp cọ sơn dầu.",
                    ],
                    link: "https://newbieincodde.github.io/LA-PROGRAMMATION-DU-MUS-E/",
                    linkText: "Mở ÉTHÉRÉ Atelier 3D ↗",
                },
                launchpad: {
                    title: "03. Tối ưu SVG Sprite & Kéo-thả Stack AI trong Tech Launchpad",
                    paragraphs: [
                        "Khi thiết kế Aetheria AI | Tech Launchpad, mục tiêu của mình là giữ tốc độ tải trang cực nhẹ, không phụ thuộc các bộ icon font cồng kềnh nhưng vẫn hiển thị sắc nét trên màn hình mật độ điểm ảnh cao.",
                        "Giải pháp là đóng gói toàn bộ biểu tượng vector vào một SVG <symbol> sprite duy nhất ngay trong tài liệu và tham chiếu qua thẻ <use>, giảm thiểu request mạng và đồng bộ màu qua biến CSS.",
                        "Kết hợp bố cục CSS Grid/Flexbox cùng khu vực kéo-thả lắp ráp kiến trúc AI, người xem có thể tương tác thử nghiệm trực tiếp ngay trên trang giới thiệu.",
                    ],
                    link: "https://newbieincodde.github.io/Tech-Launchpad/",
                    linkText: "Mở Aetheria AI | Tech Launchpad ↗",
                },
            },
            en: {
                medcare: {
                    title: "01. Patient Tiering & Pure CSS3 Transitions in MedCare CRM",
                    paragraphs: [
                        "In MedCare CRM (an 8-module clinic management suite), the core goal was running standalone in the browser with LocalStorage while delivering responsive SaaS ergonomics.",
                        "For the CSAT survey module, I combined three pure CSS3 transitions: tactile card elevation, smooth accordion expansion via cubic-bezier(0.16, 1, 0.3, 1), and animated progress bars.",
                        "In business logic, classifyPatient(totalSpent) segments patients into Gold (>= 15M VND), Silver (5–15M VND), and Bronze (< 5M VND) tiers and updates Chart.js analytics in real time.",
                    ],
                    link: "https://newbieincodde.github.io/Qu-n-l-Quan-h-Kh-ch-h-ng-CRM-/",
                    linkText: "Open MedCare CRM Live Demo ↗",
                },
                museum: {
                    title: "02. Unwoven 3D & Raking Light Techniques with Three.js in ÉTHÉRÉ Atelier",
                    paragraphs: [
                        "ÉTHÉRÉ Atelier explores tactile surface depth — from Assyrian stone reliefs and Van Gogh impasto oils to Ukiyo-e woodblocks and Renaissance tapestries — directly inside the browser.",
                        "It pairs Three.js with Native ES Modules (Import Map) to avoid heavy bundler overhead, alongside a 26-Ribbon Unwoven Loom Engine that parts artwork strips smoothly in 3D on scroll.",
                        "A dynamic 3D Raking Light mode shifts grazing illumination angles (12°, 18°, 45°, 75°) to reveal subtle chisel marks and layered brush strokes.",
                    ],
                    link: "https://newbieincodde.github.io/LA-PROGRAMMATION-DU-MUS-E/",
                    linkText: "Open ÉTHÉRÉ Atelier 3D ↗",
                },
                launchpad: {
                    title: "03. SVG Sprite Optimization & Drag-and-Drop Stack Builder in Tech Launchpad",
                    paragraphs: [
                        "While building Aetheria AI | Tech Launchpad, I aimed for instant load performance and crisp vector iconography without external icon font libraries.",
                        "All icons were consolidated into an inline SVG <symbol> sprite and referenced via <use>, cutting extra HTTP requests while inheriting theme CSS custom properties cleanly.",
                        "Paired with CSS Grid/Flexbox layouts and an interactive drag-and-drop AI stack builder, visitors can assemble workflows right on the landing page.",
                    ],
                    link: "https://newbieincodde.github.io/Tech-Launchpad/",
                    linkText: "Open Aetheria AI | Tech Launchpad ↗",
                },
            },
        };

        let currentArticleId = null;

        function openArticle(id) {
            const lang = window.PORTFOLIO_I18N ? window.PORTFOLIO_I18N.getLang() : "vi";
            const dict = articlesByLang[lang] || articlesByLang.vi;
            const data = dict[id];
            if (!data) return;

            currentArticleId = id;
            titleEl.textContent = data.title;
            bodyEl.innerHTML = "";

            data.paragraphs.forEach((text) => {
                const p = document.createElement("p");
                p.textContent = text;
                bodyEl.appendChild(p);
            });

            const ctaWrap = document.createElement("div");
            const a = document.createElement("a");
            a.href = data.link;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = data.linkText;
            ctaWrap.appendChild(a);
            bodyEl.appendChild(ctaWrap);

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
            setModalScrollLock(true);
        }

        function closeArticle() {
            currentArticleId = null;
            modal.classList.remove("open");
            modal.setAttribute("aria-hidden", "true");
            setModalScrollLock(false);
        }

        window.addEventListener("portfolio:langchange", () => {
            if (currentArticleId && modal.classList.contains("open")) {
                openArticle(currentArticleId);
            }
        });

        document.querySelectorAll("[data-article-id]").forEach((el) => {
            el.addEventListener("click", (e) => {
                e.stopPropagation();
                openArticle(el.dataset.articleId);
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
            feedback.className = "form-feedback show";
            form.reset();
        });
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
                empty.textContent = t(
                    "gb.empty",
                    "Chưa có lời nhắn nào được lưu trên trình duyệt này — hãy là người đầu tiên để lại dấu ấn!"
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
                    delBtn.setAttribute("aria-label", t("gb.deleteTitle", "Xóa lời nhắn này"));
                    delBtn.textContent = "✕";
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
                modePill.textContent = t("gb.modeCloud", "Đã kết nối Supabase Realtime");
            } else {
                modePill.textContent = t("gb.modeClean", "Lưu cục bộ trên trình duyệt");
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

    /* ==========================================================================
       CAVE INTRO: 6-LAYER SCROLL SCRUB (explorer + cave plate stay locked)
       ========================================================================== */
    function initCaveIntro() {
        const outer = document.getElementById("cave-intro");
        const stage = document.getElementById("cave-stage");
        if (!outer || !stage) return;
        if (isReducedMotion()) {
            stage.style.setProperty("--cave-a-text", "1");
            return;
        }

        const dustCanvas = document.getElementById("cave-dust-canvas");
        const dCtx = dustCanvas ? dustCanvas.getContext("2d") : null;
        let dw = 0;
        let dh = 0;
        let mx = 0;
        let targetMx = 0;
        const motes = Array.from({ length: 48 }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: 1.1 + Math.random() * 2.4,
            vx: (Math.random() - 0.5) * 0.00018,
            vy: -0.00012 - Math.random() * 0.00022,
            alpha: 0.24 + Math.random() * 0.52,
            warm: Math.random() > 0.45,
            depth: 0.5 + Math.random() * 1.2,
        }));

        // Subtle glistening cave water droplets dripping from upper stalactites & mossy overhang
        function spawnDroplet(stagger) {
            const sideRoll = Math.random();
            // Concentrate drops under left & right mossy overhangs + a few sparse high cavern drips
            const x =
                sideRoll < 0.44
                    ? 0.07 + Math.random() * 0.25
                    : sideRoll < 0.86
                      ? 0.68 + Math.random() * 0.25
                      : 0.34 + Math.random() * 0.32;
            const startY = 0.02 + Math.random() * 0.14;
            return {
                x,
                y: stagger ? startY + Math.random() * 0.82 : startY,
                vy: 0.0018 + Math.random() * 0.0022,
                grav: 0.000042 + Math.random() * 0.00003,
                len: 9 + Math.random() * 13,
                r: 0.9 + Math.random() * 0.9,
                alpha: 0.36 + Math.random() * 0.44,
                phase: Math.random() * Math.PI * 2,
                depth: 0.75 + Math.random() * 0.85,
                wait: stagger ? 0 : Math.floor(Math.random() * 70),
            };
        }
        const droplets = Array.from({ length: 15 }, () => spawnDroplet(true));

        function resizeDust() {
            if (!dCtx) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            dw = window.innerWidth;
            dh = window.innerHeight;
            dustCanvas.width = Math.floor(dw * dpr);
            dustCanvas.height = Math.floor(dh * dpr);
            dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resizeDust();
        window.addEventListener("resize", resizeDust);

        window.addEventListener(
            "pointermove",
            (e) => {
                if (e.pointerType === "touch") return;
                targetMx = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
            },
            { passive: true }
        );

        const set = (k, v) => stage.style.setProperty(k, v);

        function frame() {
            requestAnimationFrame(frame);
            const rect = outer.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            if (rect.bottom <= 0 || rect.top >= vh) return;

            mx += (targetMx - mx) * 0.08;
            const p = clamp(-rect.top / Math.max(1, outer.offsetHeight - vh), 0, 1);

            const textIn = clamp((p - 0.1) / 0.34, 0, 1);
            const textOut = clamp(1 - (p - 0.8) / 0.2, 0, 1);
            const fgT = clamp(p / 0.48, 0, 1);
            const fgEase = Math.pow(fgT, 1.28);

            set("--cave-y-2", `${(-p * 42).toFixed(1)}px`);
            set("--cave-a-text", (textIn * textOut).toFixed(3));
            set("--cave-y-3", `${((1 - textIn) * 38 - Math.max(0, p - 0.52) * 85).toFixed(1)}px`);
            set("--cave-s-3", (0.92 + textIn * 0.1).toFixed(3));
            set("--cave-s-5", (1.0 + fgEase * 1.45).toFixed(3));
            set("--cave-a-fg", clamp(1 - Math.pow(fgT, 1.65), 0, 1).toFixed(3));
            set("--cave-y-5", `${(fgEase * 12).toFixed(1)}px`);
            set("--cave-a-dust", clamp(1 - Math.max(0, p - 0.75) * 4, 0, 1).toFixed(3));
            set("--cave-y-veil", `${(76 - p * 86).toFixed(1)}%`);
            set("--cave-a-cue", clamp(1 - p * 5.5, 0, 1).toFixed(3));
            set("--cave-mx-2", `${(-mx * 10).toFixed(1)}px`);
            set("--cave-mx-3", `${(-mx * 8).toFixed(1)}px`);
            set("--cave-mx-5", `${(-mx * 16 * Math.min(1, fgT * 2.5)).toFixed(1)}px`);

            if (dCtx) {
                dCtx.clearRect(0, 0, dw, dh);
                for (let i = 0; i < motes.length; i++) {
                    const m = motes[i];
                    m.x += m.vx;
                    m.y += m.vy;
                    if (m.y < -0.05) {
                        m.y = 1.05;
                        m.x = Math.random();
                    }
                    if (m.x < -0.05) m.x = 1.05;
                    if (m.x > 1.05) m.x = -0.05;
                    dCtx.beginPath();
                    dCtx.arc(m.x * dw - mx * 34 * m.depth, m.y * dh - p * 140 * m.depth, m.r, 0, Math.PI * 2);
                    dCtx.fillStyle = m.warm
                        ? `rgba(255, 240, 185, ${m.alpha.toFixed(2)})`
                        : `rgba(182, 245, 205, ${(m.alpha * 0.85).toFixed(2)})`;
                    dCtx.fill();
                }

                // Draw delicate glistening cave water droplets
                const tNow = performance.now() * 0.004;
                for (let i = 0; i < droplets.length; i++) {
                    const d = droplets[i];
                    if (d.wait > 0) {
                        d.wait--;
                        continue;
                    }
                    d.vy += d.grav;
                    d.y += d.vy;
                    if (d.y > 0.96) {
                        droplets[i] = spawnDroplet(false);
                        continue;
                    }
                    const px = d.x * dw - mx * 26 * d.depth;
                    const py = d.y * dh;
                    const fadeY = clamp((d.y - 0.04) / 0.12, 0, 1) * clamp((0.92 - d.y) / 0.18, 0, 1);
                    const glint = 0.72 + 0.28 * Math.sin(tNow + d.phase);
                    const a = d.alpha * fadeY * glint;
                    if (a < 0.03) continue;

                    const grad = dCtx.createLinearGradient(px, py - d.len, px, py);
                    grad.addColorStop(0, "rgba(220, 248, 232, 0)");
                    grad.addColorStop(0.75, `rgba(232, 252, 240, ${(a * 0.55).toFixed(3)})`);
                    grad.addColorStop(1, `rgba(255, 255, 250, ${a.toFixed(3)})`);
                    dCtx.strokeStyle = grad;
                    dCtx.lineWidth = d.r * 1.05;
                    dCtx.lineCap = "round";
                    dCtx.beginPath();
                    dCtx.moveTo(px, py - d.len);
                    dCtx.lineTo(px, py);
                    dCtx.stroke();

                    dCtx.beginPath();
                    dCtx.arc(px, py, d.r * 1.15, 0, Math.PI * 2);
                    dCtx.fillStyle = `rgba(255, 255, 246, ${Math.min(1, a * 1.25).toFixed(3)})`;
                    dCtx.fill();
                }
            }
        }
        requestAnimationFrame(frame);
    }

    document.addEventListener("DOMContentLoaded", () => {
        initSmoothScroll();
        initCaveIntro();
        initTopographyCanvases();
        initScrollExperience();
        initGlassFolders();
        initTimelineHighlight();
        setupMediaModal();
        setupArticleModal();
        setupContactForm();
        initGuestbook();
    });
})();
