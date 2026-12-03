(() => {
    const c = document.getElementById('art'), ctx = c.getContext('2d');
    if (!ctx)
        return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 760px)');

    let lastFrame = 0;
    let w, h, dpr, px = .72, py = .45, x = .72, y = .45, visible = true;
    function resize() {
        const r = c.getBoundingClientRect();
        w = r.width;
        h = r.height;
        dpr = Math.min(
            devicePixelRatio || 1,
            mobile.matches ? 1.5 : 2
        );
        c.width = w * dpr;
        c.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (reduced.matches)
            draw(0);
    }
    function draw(ms) {
        ctx.clearRect(0, 0, w, h);
        x += (px - x) * .045;
        y += (py - y) * .045;
        const t = ms * .00025, cx = w * (.73 + (x - .5) * .12), cy = h * (.49 + (y - .5) * .15), s = Math.min(w * .39, h * .62);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, s * 1.35);
        g.addColorStop(0, 'rgba(118,62,194,.23)');
        g.addColorStop(1, 'rgba(118,62,194,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.lineWidth = 1;
        const curves = mobile.matches ? 28 : 52;
        const points = mobile.matches ? 120 : 200;

        for (let j = 0; j < curves; j++) {
            const q = j / (curves - 1);
            ctx.beginPath();
            for (let i = 0; i <= points; i++) {
                const a = i / points * Math.PI * 2;
                const r = s * (.55 + .25 * Math.sin(3 * a + t + q * 2) + .12 * Math.cos(5 * a - t));
                const X = cx + r * Math.cos(a + q * .7), Y = cy + r * Math.sin(a) * (.65 + .25 * q) + Math.sin(a * 2 + t + q * 3) * s * .23;
                if (i === 0)
                    ctx.moveTo(X, Y);
                else
                    ctx.lineTo(X, Y);
            }
            ctx.strokeStyle = `hsla(${265 + q * 95},85%,${65 + q * 12}%,${.18 + q * .32})`;
            ctx.stroke();
        }
    }
    function tick(t) {
        if (visible && !reduced.matches) {
            if (!mobile.matches || t - lastFrame >= 1000 / 30) {
                draw(t);
                lastFrame = t;
            }
        }

        requestAnimationFrame(tick);
    }
    new ResizeObserver(resize).observe(c);
    new IntersectionObserver(e => visible = e[0].isIntersecting).observe(c);
    c.parentElement.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); px = (e.clientX - r.left) / r.width; py = (e.clientY - r.top) / r.height; });
    reduced.addEventListener('change', () => draw(0));
    resize();
    draw(0);
    requestAnimationFrame(tick);
})();
