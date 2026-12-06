const imageCache = new Map();
const $ = id => document.getElementById(id);
let current = 0, index = 0, request = 0;
const pad = n => String(n).padStart(2, '0');
let group = '';
projects.forEach((p, i) => {
    if (p.group !== group) {
        group = p.group;
        const g = document.createElement('div');
        g.className = 'group';
        g.textContent = group === 'Professional experience'
            ? '01 — Professional experience'
            : '02 — Personal projects';
        $('entries').append(g);
        if (group === 'Professional experience') {
            const project = document.createElement('div');
            project.className = 'project-label';
            project.textContent = 'Nerdy Bee';
            $('entries').append(project);
        }
    }
    const b = document.createElement('button');
    b.className = 'entry';
    b.dataset.id = p.id;
    const n = document.createElement('span');
    n.className = 'num';
    n.textContent = pad(i + 1);
    const t = document.createElement('span');
    t.textContent = p.name;
    const a = document.createElement('span');
    a.className = 'arrow';
    a.textContent = '↗';
    b.append(n, t, a);
    b.onclick = () => { location.hash = p.id; select(i); };
    $('entries').append(b);
});
function select(i) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.querySelectorAll(".workspace .heading,.workspace .stage").forEach(el => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
    }
    current = i;
    index = 0;
    const p = projects[i];
    document.querySelectorAll('.entry').forEach(b => {
        const active = b.dataset.id === p.id;
        b.classList.toggle('active', active);
        if (active)
            b.setAttribute('aria-current', 'true');
        else
            b.removeAttribute('aria-current');
    });
    $('breadcrumb').textContent = 'Archive / ' + p.group;
    $('category').textContent = p.category;
    $('title').textContent = p.name;
    $('stamp').textContent =
        'FILE ' + pad(i + 1) + ' / ' + pad(projects.length);
    $('description').textContent = p.description;
    $('medium').textContent = p.medium;
    $('tools').textContent = p.tools;
    $('collection').textContent = p.collection || p.group;
    $('projectLink').hidden = !p.url;
    if (p.url) {
        $('projectLink').href = p.url;
        $('projectLink').textContent = p.id === 'extension' ? 'Chrome Web Store ↗' : p.id === 'mobile' ? 'Google Play ↗' : p.id === 'website' ? 'Visit website ↗' : p.url.startsWith('https://github.com/') ? 'View on GitHub ↗' : 'Open project ↗';
    }
    else {
        $('projectLink').removeAttribute('href');
    }
    ;
    if (p.id === 'reaction') {
        $('projectLink').textContent = 'View on Tinkercad ↗';
    }
    $('filmbar').replaceChildren();
    p.images.forEach((s, j) => { const b = document.createElement('button'); b.className = 'thumb'; b.setAttribute('aria-label', s.label); const im = new Image(); im.alt = ''; im.src = s.src; im.onerror = () => im.remove(); const n = document.createElement('span'); n.textContent = pad(j + 1); b.append(im, n); b.onclick = () => show(j); $('filmbar').append(b); });
    const count = document.createElement('span');
    count.id = 'counter';
    count.className = 'counter micro';
    $('filmbar').append(count);
    show(0);
}


function show(j) {
    const p = projects[current];

    index = (j + p.images.length) % p.images.length;

    const s = p.images[index];
    const token = ++request;
    const main = $('mainImage');
    const empty = $('empty');

    $('shotLabel').textContent = s.label;

    $('counter').textContent =
        pad(index + 1) + ' / ' + pad(p.images.length);

    document.querySelectorAll('.thumb').forEach((b, k) => {
        b.classList.toggle('active', k === index);
        b.setAttribute('aria-pressed', String(k === index));
    });

    $('prev').disabled = $('next').disabled =
        p.images.length < 2;

    function displayImage() {
        if (token !== request) return;

        main.src = s.src;
        main.alt = s.label;
        main.hidden = false;
        empty.hidden = true;
    }

    // Display previously loaded images immediately.
    if (imageCache.has(s.src)) {
        displayImage();
        return;
    }

    empty.hidden = true;

    // Only show the loading message if necessary.
    const loadingTimer = setTimeout(() => {
        if (token !== request) return;

        main.hidden = true;
        empty.hidden = false;

        empty.querySelector('strong').textContent =
            'Loading preview...';

        $('missing').textContent = '';
    }, 150);

    const im = new Image();

    im.onload = () => {
        clearTimeout(loadingTimer);

        imageCache.set(s.src, im);

        displayImage();
    };

    im.onerror = () => {
    console.error('Failed to load image:', im.src);

    clearTimeout(loadingTimer);

    if (token !== request) return;

    main.hidden = true;
    empty.hidden = false;

    empty.querySelector('strong').textContent =
        'Preview unavailable';

    $('missing').textContent =
        'This screenshot could not be loaded.';
};

    im.src = s.src;
}


$('prev').onclick = () => show(index - 1);
$('next').onclick = () => show(index + 1);
$('mainImage').onclick = () => { $('zoomImage').src = $('mainImage').src; $('zoomImage').alt = $('mainImage').alt; $('zoom').showModal(); };
document.querySelectorAll('dialog:not(#about)').forEach(d => {
    d.querySelector('.close').onclick = () => d.close();
    d.addEventListener('click', e => {
        if (e.target === d)
            d.close();
    });
});
document.addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.target.matches('button,a,input,textarea'))
        return;
    if (e.key === 'ArrowLeft')
        show(index - 1);
    if (e.key === 'ArrowRight')
        show(index + 1);
});
function fromHash() {
    const i = projects.findIndex(p => p.id === location.hash.slice(1));
    if (i >= 0 && i !== current)
        select(i);
}
window.addEventListener('hashchange', fromHash);
select(Math.max(0, projects.findIndex(p => p.id === location.hash.slice(1))));
