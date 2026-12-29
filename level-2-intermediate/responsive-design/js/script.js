// =====================================================
// INSIGHT — Multi-Tab Router + 3D Gravity Physics Engine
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
            "Paired with real-time JavaScript physics and a strong focus on accessibility and performance, the web platform empowers memorable user experiences across every device."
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
            "Pair focused study sessions with deliberate practice. When learning CSS 3D transforms or gravity physics, build a tiny interactive demo from scratch instead of only watching tutorials.",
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
            "CSS Grid excels in two dimensions — orchestrating editorial article feeds, asymmetric photo galleries, and multi-column dashboards where rows and columns relate directly.",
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

const VALID_TABS = ["home", "articles", "gallery", "gravity", "categories", "about"];

// =====================================================
// 3D GRAVITY LAB (HTML5 Canvas Perspective Physics)
// =====================================================

const GRAVITY_PRESETS = {
    earth:   { value: 0.48, label: "9.8 m/s²" },
    moon:    { value: 0.14, label: "1.6 m/s²" },
    zero:    { value: 0.0,  label: "0.0 m/s²" },
    reverse: { value: -0.32, label: "-6.0 m/s²" }
};

function createGravityLab(canvas, arena, hudCount, hudGravity) {
    const ctx = canvas.getContext("2d");
    let width = 800;
    let height = 500;
    let dpr = 1;
    let rafId = null;
    let isRunning = false;
    let gravityKey = "earth";
    let objects = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const PALETTE = [
        { top: "#FF7A45", side: "#D94311", edge: "#FFB194" },
        { top: "#38BDF8", side: "#0284C7", edge: "#BAE6FD" },
        { top: "#F59E0B", side: "#B45309", edge: "#FDE68A" },
        { top: "#A78BFA", side: "#6D28D9", edge: "#DDD6FE" },
        { top: "#F4F4F5", side: "#A1A1AA", edge: "#FFFFFF" }
    ];

    // Unit cube geometry
    const CUBE_VERTS = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1,  1], [1, -1,  1], [1, 1,  1], [-1, 1,  1]
    ];
    const CUBE_FACES = [
        [0, 1, 2, 3], [4, 5, 6, 7],
        [0, 1, 5, 4], [2, 3, 7, 6],
        [0, 3, 7, 4], [1, 2, 6, 5]
    ];

    // Octahedron geometry
    const OCTA_VERTS = [
        [0, -1.35, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1.35, 0]
    ];
    const OCTA_FACES = [
        [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
        [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]
    ];

    const resize = () => {
        const rect = arena.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        width = rect.width;
        height = rect.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnObject = (x, y, z = (Math.random() - 0.5) * 260) => {
        const shapes = ["cube", "octa", "sphere"];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        const radius = 18 + Math.random() * 18;

        objects.push({
            shape,
            color,
            radius,
            x: x !== undefined ? x : (Math.random() - 0.5) * (width * 0.65),
            y: y !== undefined ? y : -height * 0.48 - Math.random() * 140,
            z,
            vx: (Math.random() - 0.5) * 5,
            vy: (Math.random() - 0.5) * 2,
            vz: (Math.random() - 0.5) * 3.5,
            rx: Math.random() * Math.PI * 2,
            ry: Math.random() * Math.PI * 2,
            rz: Math.random() * Math.PI * 2,
            vrx: (Math.random() - 0.5) * 0.06,
            vry: (Math.random() - 0.5) * 0.06,
            vrz: (Math.random() - 0.5) * 0.04
        });

        // Keep performance crisp at max 48 3D bodies
        if (objects.length > 48) {
            objects.shift();
        }
        hudCount.textContent = String(objects.length);
    };

    const project = (x, y, z) => {
        const fov = 560;
        const scale = fov / (fov + z + 260);
        return {
            sx: width / 2 + x * scale,
            sy: height * 0.52 + y * scale,
            scale
        };
    };

    const rotatePoint = (v, rx, ry, rz) => {
        let [x, y, z] = v;
        // Rotate X
        let cy = Math.cos(rx), sy = Math.sin(rx);
        let y1 = y * cy - z * sy;
        let z1 = y * sy + z * cy;
        y = y1; z = z1;
        // Rotate Y
        let cx = Math.cos(ry), sx = Math.sin(ry);
        let x2 = x * cx + z * sx;
        let z2 = -x * sx + z * cx;
        x = x2; z = z2;
        // Rotate Z
        let cz = Math.cos(rz), sz = Math.sin(rz);
        return [x * cz - y * sz, x * sz + y * cz, z];
    };

    const drawFloorGrid = (floorY) => {
        ctx.save();
        ctx.strokeStyle = "rgba(255, 90, 31, 0.16)";
        ctx.lineWidth = 1;

        const zMin = -260;
        const zMax = 300;
        const xSpan = Math.max(width * 0.65, 420);

        for (let z = zMin; z <= zMax; z += 70) {
            const p1 = project(-xSpan, floorY, z);
            const p2 = project(xSpan, floorY, z);
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.stroke();
        }

        for (let x = -xSpan; x <= xSpan; x += 85) {
            const p1 = project(x, floorY, zMin);
            const p2 = project(x, floorY, zMax);
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.stroke();
        }
        ctx.restore();
    };

    const drawPolyhedron = (obj, verts, faces) => {
        const transformed = verts.map((v) => {
            const r = rotatePoint(v, obj.rx, obj.ry, obj.rz);
            return [obj.x + r[0] * obj.radius, obj.y + r[1] * obj.radius, obj.z + r[2] * obj.radius];
        });

        const projected = transformed.map(([x, y, z]) => project(x, y, z));

        const sortedFaces = faces
            .map((face) => {
                const avgZ = face.reduce((sum, idx) => sum + transformed[idx][2], 0) / face.length;
                return { face, avgZ };
            })
            .sort((a, b) => b.avgZ - a.avgZ);

        sortedFaces.forEach(({ face }, i) => {
            ctx.beginPath();
            face.forEach((idx, j) => {
                const pt = projected[idx];
                if (j === 0) ctx.moveTo(pt.sx, pt.sy);
                else ctx.lineTo(pt.sx, pt.sy);
            });
            ctx.closePath();

            const shade = 0.45 + (i / sortedFaces.length) * 0.55;
            ctx.globalAlpha = shade;
            ctx.fillStyle = i >= sortedFaces.length - 2 ? obj.color.top : obj.color.side;
            ctx.fill();
            ctx.globalAlpha = 0.8;
            ctx.strokeStyle = obj.color.edge;
            ctx.lineWidth = 1;
            ctx.stroke();
        });
        ctx.globalAlpha = 1;
    };

    const drawSphere = (obj) => {
        const p = project(obj.x, obj.y, obj.z);
        const r = Math.max(4, obj.radius * p.scale);
        const grad = ctx.createRadialGradient(
            p.sx - r * 0.32,
            p.sy - r * 0.32,
            r * 0.12,
            p.sx,
            p.sy,
            r
        );
        grad.addColorStop(0, obj.color.edge);
        grad.addColorStop(0.35, obj.color.top);
        grad.addColorStop(1, obj.color.side);

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
    };

    const step = () => {
        if (!isRunning) return;

        const g = GRAVITY_PRESETS[gravityKey].value;
        const floorY = height * 0.42;
        const ceilY = -height * 0.52;
        const wallX = width * 0.48;
        const wallZ = 210;

        ctx.clearRect(0, 0, width, height);
        drawFloorGrid(floorY);

        // Update physics
        objects.forEach((obj) => {
            obj.vy += g;

            // Cursor repulsion in projected screen space
            if (pointer.active) {
                const p = project(obj.x, obj.y, obj.z);
                const dx = p.sx - pointer.x;
                const dy = p.sy - pointer.y;
                const dist = Math.hypot(dx, dy);
                if (dist > 1 && dist < 120) {
                    const force = ((120 - dist) / 120) * 1.15;
                    obj.vx += (dx / dist) * force;
                    obj.vy += (dy / dist) * force;
                }
            }

            obj.x += obj.vx;
            obj.y += obj.vy;
            obj.z += obj.vz;

            obj.rx += obj.vrx;
            obj.ry += obj.vry;
            obj.rz += obj.vrz;

            // Air damping
            obj.vx *= 0.996;
            obj.vz *= 0.996;

            // Floor collision
            if (obj.y + obj.radius > floorY) {
                obj.y = floorY - obj.radius;
                obj.vy = -obj.vy * 0.72;
                obj.vx *= 0.94;
                obj.vz *= 0.94;
                obj.vrx *= 0.95;
                obj.vry *= 0.95;
                if (Math.abs(obj.vy) < 0.4 && g > 0) obj.vy = 0;
            }

            // Ceiling collision (important for Reverse & Zero-G)
            if (obj.y - obj.radius < ceilY) {
                obj.y = ceilY + obj.radius;
                obj.vy = -obj.vy * 0.72;
            }

            // Side & depth walls
            if (obj.x + obj.radius > wallX) {
                obj.x = wallX - obj.radius;
                obj.vx = -obj.vx * 0.78;
            } else if (obj.x - obj.radius < -wallX) {
                obj.x = -wallX + obj.radius;
                obj.vx = -obj.vx * 0.78;
            }

            if (obj.z > wallZ) {
                obj.z = wallZ;
                obj.vz = -obj.vz * 0.78;
            } else if (obj.z < -wallZ) {
                obj.z = -wallZ;
                obj.vz = -obj.vz * 0.78;
            }
        });

        // Pairwise elastic-ish collisions
        for (let i = 0; i < objects.length; i++) {
            for (let j = i + 1; j < objects.length; j++) {
                const a = objects[i];
                const b = objects[j];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const dz = b.z - a.z;
                const dist = Math.hypot(dx, dy, dz);
                const minDist = a.radius + b.radius;

                if (dist > 0.01 && dist < minDist) {
                    const nx = dx / dist;
                    const ny = dy / dist;
                    const nz = dz / dist;
                    const overlap = (minDist - dist) * 0.5;

                    a.x -= nx * overlap;
                    a.y -= ny * overlap;
                    a.z -= nz * overlap;
                    b.x += nx * overlap;
                    b.y += ny * overlap;
                    b.z += nz * overlap;

                    const dvx = b.vx - a.vx;
                    const dvy = b.vy - a.vy;
                    const dvz = b.vz - a.vz;
                    const relVel = dvx * nx + dvy * ny + dvz * nz;

                    if (relVel < 0) {
                        const impulse = -0.82 * relVel;
                        a.vx -= impulse * nx;
                        a.vy -= impulse * ny;
                        a.vz -= impulse * nz;
                        b.vx += impulse * nx;
                        b.vy += impulse * ny;
                        b.vz += impulse * nz;
                    }
                }
            }
        }

        // Draw dynamic floor shadows first
        objects.forEach((obj) => {
            const shadowProj = project(obj.x, floorY, obj.z);
            const heightRatio = Math.max(0.15, 1 - (floorY - obj.y) / (height * 0.9));
            const rx = Math.max(6, obj.radius * shadowProj.scale * heightRatio * 1.1);
            const ry = rx * 0.3;

            ctx.beginPath();
            ctx.ellipse(shadowProj.sx, shadowProj.sy, rx, ry, 0, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 0, 0, ${(0.45 * heightRatio).toFixed(2)})`;
            ctx.fill();
        });

        // Painter's algorithm sort (back to front by z)
        const drawList = [...objects].sort((a, b) => b.z - a.z);
        drawList.forEach((obj) => {
            if (obj.shape === "cube") drawPolyhedron(obj, CUBE_VERTS, CUBE_FACES);
            else if (obj.shape === "octa") drawPolyhedron(obj, OCTA_VERTS, OCTA_FACES);
            else drawSphere(obj);
        });

        rafId = requestAnimationFrame(step);
    };

    const seed = () => {
        objects = [];
        for (let i = 0; i < 16; i++) {
            spawnObject();
        }
    };

    const setMode = (mode) => {
        if (!GRAVITY_PRESETS[mode]) return;
        gravityKey = mode;
        hudGravity.textContent = GRAVITY_PRESETS[mode].label;
        if (mode === "zero") {
            objects.forEach((o) => {
                o.vx += (Math.random() - 0.5) * 3;
                o.vy += (Math.random() - 0.5) * 3;
            });
        }
    };

    const shockwave = () => {
        objects.forEach((o) => {
            o.vy -= 11 + Math.random() * 8;
            o.vx += (Math.random() - 0.5) * 14;
            o.vz += (Math.random() - 0.5) * 10;
            o.vrx += (Math.random() - 0.5) * 0.14;
            o.vry += (Math.random() - 0.5) * 0.14;
        });
    };

    const spawnBurst = (count = 10) => {
        for (let i = 0; i < count; i++) {
            spawnObject();
        }
    };

    const start = () => {
        resize();
        if (objects.length === 0) seed();
        if (!isRunning) {
            isRunning = true;
            rafId = requestAnimationFrame(step);
        }
    };

    const stop = () => {
        isRunning = false;
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    };

    canvas.addEventListener("pointermove", (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
    });

    canvas.addEventListener("pointerleave", () => {
        pointer.active = false;
    });

    canvas.addEventListener("pointerdown", (e) => {
        const rect = canvas.getBoundingClientRect();
        const relX = e.clientX - rect.left - width / 2;
        const relY = e.clientY - rect.top - height * 0.52;
        for (let i = 0; i < 3; i++) {
            spawnObject(relX + (Math.random() - 0.5) * 34, relY + (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 140);
        }
    });

    window.addEventListener("resize", () => {
        if (isRunning) resize();
    });

    return { start, stop, setMode, shockwave, spawnBurst, reset: () => { resize(); seed(); } };
}

// =====================================================
// DOM "DROP 3D" GRAVITY MODE (Google-Gravity Style!)
// =====================================================

function createDomGravityController(onStateChange) {
    let active = false;
    let bodies = [];
    let rafId = null;
    let draggedBody = null;
    let dragOffset = { x: 0, y: 0, lastX: 0, lastY: 0 };

    const handlePointerMove = (e) => {
        if (!draggedBody) return;
        const x = e.clientX;
        const y = e.clientY;
        draggedBody.x = x - dragOffset.x;
        draggedBody.y = y - dragOffset.y;
        draggedBody.vx = (x - dragOffset.lastX) * 0.65;
        draggedBody.vy = (y - dragOffset.lastY) * 0.65;
        dragOffset.lastX = x;
        dragOffset.lastY = y;
    };

    const handlePointerUp = () => {
        if (draggedBody) {
            draggedBody.dragging = false;
            draggedBody = null;
        }
    };

    const tick = () => {
        if (!active) return;

        const floor = window.innerHeight - 16;
        const leftWall = 8;
        const rightWall = window.innerWidth - 8;

        bodies.forEach((b) => {
            if (!b.dragging) {
                b.vy += 0.65;
                b.x += b.vx;
                b.y += b.vy;
                b.vx *= 0.992;

                b.rx += b.vrx;
                b.ry += b.vry;
                b.rz += b.vrz;

                const currentBottom = b.originTop + b.y + b.height;
                if (currentBottom > floor) {
                    b.y = floor - b.originTop - b.height;
                    b.vy = -b.vy * 0.56;
                    b.vx *= 0.88;
                    b.vrx *= 0.88;
                    b.vry *= 0.88;
                    b.vrz *= 0.86;
                    if (Math.abs(b.vy) < 0.8) {
                        b.vy = 0;
                        b.vrx *= 0.5;
                        b.vry *= 0.5;
                        b.vrz *= 0.5;
                    }
                }

                const currentLeft = b.originLeft + b.x;
                const currentRight = currentLeft + b.width;
                if (currentLeft < leftWall) {
                    b.x = leftWall - b.originLeft;
                    b.vx = -b.vx * 0.68;
                } else if (currentRight > rightWall) {
                    b.x = rightWall - b.originLeft - b.width;
                    b.vx = -b.vx * 0.68;
                }
            }

            b.el.style.transform = `perspective(1200px) translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, ${b.z.toFixed(1)}px) rotateX(${b.rx.toFixed(1)}deg) rotateY(${b.ry.toFixed(1)}deg) rotateZ(${b.rz.toFixed(1)}deg)`;
        });

        rafId = requestAnimationFrame(tick);
    };

    const activate = (panelEl) => {
        if (active || !panelEl) return;

        const targets = Array.from(panelEl.querySelectorAll("[data-gravity-item]")).filter((el) => {
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
        });

        if (targets.length === 0) return;

        active = true;
        document.body.classList.add("gravity-active");

        bodies = targets.map((el) => {
            const rect = el.getBoundingClientRect();
            const onDown = (e) => {
                if (!active) return;
                e.preventDefault();
                e.stopPropagation();
                body.dragging = true;
                draggedBody = body;
                dragOffset.x = e.clientX - body.x;
                dragOffset.y = e.clientY - body.y;
                dragOffset.lastX = e.clientX;
                dragOffset.lastY = e.clientY;
            };

            const body = {
                el,
                originLeft: rect.left,
                originTop: rect.top,
                width: rect.width,
                height: rect.height,
                x: 0,
                y: 0,
                z: (Math.random() - 0.5) * 90,
                vx: (Math.random() - 0.5) * 9,
                vy: -2 - Math.random() * 5,
                rx: 0,
                ry: 0,
                rz: 0,
                vrx: (Math.random() - 0.5) * 2.2,
                vry: (Math.random() - 0.5) * 2.4,
                vrz: (Math.random() - 0.5) * 3.0,
                dragging: false,
                onDown
            };

            el.classList.add("gravity-fallen");
            el.addEventListener("pointerdown", onDown);
            return body;
        });

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
        onStateChange(true);
        rafId = requestAnimationFrame(tick);
    };

    const restore = () => {
        if (!active) return;
        active = false;
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        document.body.classList.remove("gravity-active");

        bodies.forEach((b) => {
            b.el.removeEventListener("pointerdown", b.onDown);
            b.el.classList.remove("gravity-fallen");
            b.el.classList.add("gravity-returning");
            b.el.style.transform = "";
            setTimeout(() => {
                b.el.classList.remove("gravity-returning");
            }, 720);
        });

        bodies = [];
        draggedBody = null;
        onStateChange(false);
    };

    return {
        toggle: (panelEl) => (active ? restore() : activate(panelEl)),
        restore,
        isActive: () => active
    };
}

// =====================================================
// MAIN APP INITIALIZATION
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const tabNav = document.getElementById("tabNav");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");
    const gravityDropBtn = document.getElementById("gravityDropBtn");
    const gravityDropMobile = document.getElementById("gravityDropMobile");
    const gravityToast = document.getElementById("gravityToast");
    const gravityResetToast = document.getElementById("gravityResetToast");

    // 3D Gravity Lab Canvas
    const gravityLab = createGravityLab(
        document.getElementById("gravityCanvas"),
        document.getElementById("gravityArena"),
        document.getElementById("hudCount"),
        document.getElementById("hudGravity")
    );

    // DOM Gravity Drop Controller
    const updateDropUI = (isDropped) => {
        gravityDropBtn.classList.toggle("is-active", isDropped);
        gravityDropBtn.setAttribute("aria-pressed", String(isDropped));
        gravityDropBtn.querySelector(".drop-label").textContent = isDropped ? "RESET 3D" : "DROP 3D";

        gravityDropMobile.classList.toggle("is-active", isDropped);
        gravityDropMobile.setAttribute("aria-pressed", String(isDropped));
        gravityDropMobile.textContent = isDropped ? "↺ RESET 3D" : "⚡ DROP 3D";

        gravityToast.hidden = !isDropped;
    };

    const domGravity = createDomGravityController(updateDropUI);

    const getActivePanel = () => document.querySelector(".tab-panel.active");

    // ----------------------------------------
    // 1. Multi-Tab Switching & Hash Routing
    // ----------------------------------------
    const closeMenu = () => {
        tabNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    };

    let currentTab = "home";

    const switchTab = (tabId, updateHash = true) => {
        const nextTab = VALID_TABS.includes(tabId) ? tabId : "home";

        // Restore fallen DOM layout cleanly before switching tabs
        if (domGravity.isActive()) {
            domGravity.restore();
        }

        currentTab = nextTab;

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

        if (nextTab === "gravity") {
            requestAnimationFrame(() => gravityLab.start());
        } else {
            gravityLab.stop();
        }

        closeMenu();
        window.scrollTo({ top: 0, behavior: "smooth" });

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

    window.addEventListener("hashchange", () => {
        const hashTab = window.location.hash.replace("#", "").toLowerCase();
        if (VALID_TABS.includes(hashTab)) {
            switchTab(hashTab, false);
        }
    });

    // Keyboard tab navigation (ArrowLeft / ArrowRight when tab button focused)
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
    // 2. Gravity Drop Triggers & Lab Controls
    // ----------------------------------------
    const triggerDrop = () => {
        closeMenu();
        domGravity.toggle(getActivePanel());
    };

    gravityDropBtn.addEventListener("click", triggerDrop);
    gravityDropMobile.addEventListener("click", triggerDrop);
    gravityResetToast.addEventListener("click", () => domGravity.restore());

    document.querySelectorAll("[data-trigger-drop]").forEach((btn) => {
        btn.addEventListener("click", triggerDrop);
    });

    // Gravity Lab toolbar buttons
    document.querySelectorAll("[data-gravity-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("[data-gravity-mode]").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            gravityLab.setMode(btn.dataset.gravityMode);
        });
    });

    document.getElementById("spawnBurstBtn").addEventListener("click", () => gravityLab.spawnBurst(10));
    document.getElementById("shockwaveBtn").addEventListener("click", () => gravityLab.shockwave());
    document.getElementById("resetCanvasBtn").addEventListener("click", () => gravityLab.reset());

    // ----------------------------------------
    // 3. Subtle 3D Hover Tilt on Cards
    // ----------------------------------------
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
        document.querySelectorAll(".tilt-card").forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                if (domGravity.isActive() || card.classList.contains("gravity-fallen")) return;
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                const rotX = (-py * 10).toFixed(2);
                const rotY = (px * 10).toFixed(2);
                card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
            });

            card.addEventListener("pointerleave", () => {
                if (domGravity.isActive() || card.classList.contains("gravity-fallen")) return;
                card.style.transform = "";
            });
        });
    }

    // ----------------------------------------
    // 4. Header Scroll & Mobile Menu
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
    // 5. Article Category Filtering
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
    // 6. Article Reader Modal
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
        if (domGravity.isActive()) return;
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

    articleModalClose.addEventListener("click", closeArticleModal);
    articleModal.addEventListener("click", (e) => {
        if (e.target === articleModal) closeArticleModal();
    });

    // ----------------------------------------
    // 7. Gallery Lightbox Modal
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
        if (domGravity.isActive()) return;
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
            } else if (domGravity.isActive()) {
                domGravity.restore();
            } else if (tabNav.classList.contains("open")) {
                closeMenu();
            }
        }

        if ((e.key === "r" || e.key === "R") && domGravity.isActive()) {
            domGravity.restore();
        }

        if (lightboxModal.classList.contains("open")) {
            if (e.key === "ArrowLeft") renderLightbox(currentGalleryIndex - 1);
            else if (e.key === "ArrowRight") renderLightbox(currentGalleryIndex + 1);
        }
    });

    // ----------------------------------------
    // 8. Newsletter Form Validation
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
