/* Browser copy of src/components/site/fibres.ts. */
const PER_NODE = 17;
const SKY = '86,184,255';
const VIOLET = '139,114,255';
const MINT = '62,230,196';
const LIME = '198,226,26';
const seeded = (n) => {
    const v = Math.sin(n * 127.1) * 43758.5453;
    return v - Math.floor(v);
};
const bezier = (a, b, c, d, t) => {
    const m = 1 - t;
    return m * m * m * a + 3 * m * m * t * b + 3 * m * t * t * c + t * t * t * d;
};
/**
 * Draws bundles of light fibres from every `[data-in]` element into `[data-core]` and out to every
 * `[data-out]` element. Positions are read from the page, so the same code serves the wide and stacked layouts.
 */
function startFibres(root, canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx)
        return null;
    const inCount = root.querySelectorAll('[data-in]').length;
    const outCount = root.querySelectorAll('[data-out]').length;
    const fibres = [];
    for (let g = 0; g < inCount + outCount; g++) {
        for (let k = 0; k < PER_NODE; k++) {
            const n = g * PER_NODE + k + 1;
            fibres.push({
                group: g < inCount ? g : g - inCount, out: g >= inCount, spread: (k / (PER_NODE - 1)) * 2 - 1, lane: seeded(n) * 2 - 1,
                bend: seeded(n + 500), phase: seeded(n + 900) * 6.283, speed: 0.16 + seeded(n + 1300) * 0.16, width: 0.6 + seeded(n + 1700) * 0.8, lit: k % 5 === 2,
            });
        }
    }
    const motes = Array.from({ length: 16 }, (_, i) => ({ x: seeded(i + 40), y: seeded(i + 80), r: 2 + seeded(i + 120) * 11, p: seeded(i + 160) * 6.283 }));
    const inLevel = new Array(inCount).fill(0);
    const outLevel = new Array(outCount).fill(0);
    let client = 0;
    let tools = [];
    let geo = null;
    let w = 0;
    let h = 0;
    let time = 4;
    let last = 0;
    let frame = 0;
    let moving = true;
    let visible = true;
    const measure = () => {
        const box = root.getBoundingClientRect();
        if (!box.width)
            return;
        w = box.width;
        h = box.height;
        const ratio = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        const rects = (sel) => Array.from(root.querySelectorAll(sel), (el) => {
            const r = el.getBoundingClientRect();
            return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top };
        });
        const ins = rects('[data-in]');
        const outs = rects('[data-out]');
        const [c] = rects('[data-core]');
        const [b] = rects('[data-base]');
        const [n] = rects('[data-name]');
        const [title] = rects('[data-out-title]');
        const vertical = outs[0].t > c.b;
        const x = (c.l + c.r) / 2;
        const y = (c.t + c.b) / 2;
        if (vertical) {
            const bottom = Math.max(...ins.map((r) => r.b));
            const top = title.t - 6;
            const across = (i, n) => w * (0.04 + (0.92 * (i + 0.5)) / n);
            geo = { starts: ins.map((_, i) => [across(i, ins.length), bottom]), ends: outs.map((_, i) => [across(i, outs.length), top]), core: { x, y, r: (c.b - c.t) / 2 }, name: n.b + 8, base: null, vertical };
        }
        else {
            geo = { starts: ins.map((r) => [r.r, (r.t + r.b) / 2]), ends: outs.map((r) => [r.l, (r.t + r.b) / 2]), core: { x, y, r: (c.r - c.l) / 2 }, name: n.b + 14, base: b ? [x, b.t] : null, vertical };
        }
    };
    const curve = (f, g) => {
        const node = f.out ? g.ends[f.group] : g.starts[f.group];
        const dir = f.out ? 1 : -1;
        const sway = Math.sin(time * 0.7 + f.phase) * 5;
        const reach = g.core.r * (g.vertical ? 0.6 : 0.3);
        if (g.vertical) {
            const x0 = node[0] + f.spread * 9;
            const x1 = g.core.x + f.lane * 5;
            const y0 = node[1];
            const y1 = f.out ? g.name : g.core.y - reach;
            const d = y1 - y0;
            return [x0, y0, x0 + sway, y0 + d * (0.45 + f.bend * 0.2), x1 + sway * 0.4, y1 - d * (0.35 + f.bend * 0.3), x1, y1];
        }
        const x0 = node[0];
        const y0 = node[1] + f.spread * 13;
        const x1 = g.core.x + dir * reach;
        const y1 = g.core.y + f.lane * 6;
        const d = x1 - x0;
        return [x0, y0, x0 + d * (0.4 + f.bend * 0.24), y0 + sway, x1 - d * (0.3 + f.bend * 0.32), y1 + sway * 0.4, x1, y1];
    };
    const glow = (x, y, r, rgb, alpha) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${rgb},${alpha})`);
        g.addColorStop(0.35, `rgba(${rgb},${alpha * 0.35})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };
    const draw = () => {
        if (!geo)
            return;
        const { core, base, vertical } = geo;
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        for (const m of motes)
            glow(((m.x + time * 0.006) % 1) * w, m.y * h * 0.9 + Math.sin(time * 0.3 + m.p) * 12, m.r * 2, SKY, 0.1 + 0.07 * Math.sin(time * 0.6 + m.p));
        glow(core.x, core.y, core.r * 2.5, SKY, 0.3 + 0.05 * Math.sin(time * 1.8));
        for (const f of fibres) {
            const level = (f.out ? outLevel : inLevel)[f.group];
            const c = curve(f, geo);
            const rest = f.out ? VIOLET : SKY;
            const hot = f.out ? MINT : LIME;
            const paint = (rgb, node, hub) => {
                const g = ctx.createLinearGradient(c[0], c[1], c[6], c[7]);
                g.addColorStop(0, `rgba(${rgb},${node})`);
                g.addColorStop(1, `rgba(${rgb},${hub})`);
                ctx.strokeStyle = g;
                ctx.beginPath();
                ctx.moveTo(c[0], c[1]);
                ctx.bezierCurveTo(c[2], c[3], c[4], c[5], c[6], c[7]);
                ctx.stroke();
            };
            ctx.lineWidth = f.width;
            paint(rest, 0.26, 0.3);
            if (level > 0.02) {
                ctx.lineWidth = f.width + 0.5;
                paint(hot, 0.6 * level, 0.3 * level);
            }
            const strength = Math.max(f.lit ? 0.45 : 0, level);
            if (strength < 0.05)
                continue;
            const head = (time * f.speed * (1 + level * 0.9) + f.phase) % 1.25;
            const tail = vertical ? 0.2 : 0.16;
            ctx.lineWidth = 1 + 1.3 * strength;
            let px = 0;
            let py = 0;
            for (let s = 0; s <= 7; s++) {
                const along = Math.min(1, Math.max(0, head - tail * (1 - s / 7)));
                const t = f.out ? 1 - along : along;
                const x = bezier(c[0], c[2], c[4], c[6], t);
                const y = bezier(c[1], c[3], c[5], c[7], t);
                if (s) {
                    ctx.strokeStyle = `rgba(236,248,255,${(s / 7) * 0.7 * strength * (1 - along * (f.out ? 0 : 0.35))})`;
                    ctx.beginPath();
                    ctx.moveTo(px, py);
                    ctx.lineTo(x, y);
                    ctx.stroke();
                }
                px = x;
                py = y;
            }
        }
        const beat = 0.75 + 0.25 * Math.sin(time * 2.6);
        const reach = core.r * 0.72;
        if (vertical) {
            glow(core.x, core.y - reach, 30, '236,248,255', 0.7 * beat);
            glow(core.x, geo.name, 26, MINT, 0.6 * beat);
        }
        else {
            glow(core.x - reach, core.y, 38, '236,248,255', 0.8 * beat);
            glow(core.x + reach, core.y, 38, MINT, 0.7 * beat);
        }
        if (base) {
            const top = geo.name;
            const drop = base[1] - top;
            for (let k = -1; k <= 1; k++) {
                ctx.strokeStyle = `rgba(${SKY},0.55)`;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(base[0] + k * 7, top);
                ctx.lineTo(base[0] + k * 7, base[1]);
                ctx.stroke();
                const y = top + ((time * 0.55 + k * 0.33 + 1) % 1) * drop;
                glow(base[0] + k * 7, k ? y : top + base[1] - y, 7, '236,248,255', 0.9);
            }
        }
        ctx.globalCompositeOperation = 'source-over';
    };
    const settle = (ease) => {
        for (let i = 0; i < inCount; i++)
            inLevel[i] += ((i === client ? 1 : 0) - inLevel[i]) * ease;
        for (let i = 0; i < outCount; i++)
            outLevel[i] += ((tools.includes(i) ? 1 : 0) - outLevel[i]) * ease;
    };
    const tick = (now) => {
        const step = Math.min(0.05, (now - last) / 1000 || 0);
        last = now;
        time += step;
        settle(1 - Math.exp(-step * 5));
        draw();
        frame = requestAnimationFrame(tick);
    };
    const run = () => {
        cancelAnimationFrame(frame);
        if (moving && visible) {
            last = performance.now();
            frame = requestAnimationFrame(tick);
        }
    };
    const resize = new ResizeObserver(() => {
        measure();
        draw();
    });
    resize.observe(root);
    const view = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        run();
    });
    view.observe(root);
    return {
        select(nextClient, nextTools) {
            client = nextClient;
            tools = nextTools;
            if (!moving) {
                settle(1);
                draw();
            }
        },
        setMoving(on) {
            moving = on;
            if (!on) {
                settle(1);
                draw();
            }
            run();
        },
        destroy() {
            cancelAnimationFrame(frame);
            resize.disconnect();
            view.disconnect();
        },
    };
}
