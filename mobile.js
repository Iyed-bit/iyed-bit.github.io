
(() => {
    const mobile = window.matchMedia(
        '(max-width: 760px)'
    );

    const stage = document.getElementById('stage');
    const zoom = document.getElementById('zoom');
    const entries = document.getElementById('entries');
    const filmbar = document.getElementById('filmbar');
    const workspace = document.getElementById('workspace');

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    let startX = 0;
    let startY = 0;
    let tracking = false;
    let suppressClickUntil = 0;


    // Mobile swipe instructions

    const hint = document.createElement('div');

    hint.className = 'mobile-swipe-hint';
    hint.textContent = '← Swipe to explore screenshots →';

    stage.after(hint);

    const zoomHint = hint.cloneNode(true);

    zoom.append(zoomHint);


    // Swipe navigation

    function enableSwipe(element, callback) {
        element.addEventListener('touchstart', event => {
            if (!mobile.matches) return;

            if (event.touches.length !== 1) {
                tracking = false;
                return;
            }

            if (event.target.closest('button')) return;

            startX = event.touches[0].clientX;
            startY = event.touches[0].clientY;
            tracking = true;

        }, { passive: true });

        element.addEventListener('touchmove', event => {
            if (event.touches.length !== 1) {
                tracking = false;
            }
        }, { passive: true });

        element.addEventListener('touchend', event => {
            if (!mobile.matches || !tracking) return;

            tracking = false;

            const endX = event.changedTouches[0].clientX;
            const endY = event.changedTouches[0].clientY;

            const deltaX = endX - startX;
            const deltaY = endY - startY;

            const horizontal =
                Math.abs(deltaX) > Math.abs(deltaY) * 1.5;

            if (horizontal && Math.abs(deltaX) > 55) {
                suppressClickUntil = performance.now() + 350;

                callback(deltaX < 0 ? 1 : -1);
            }

        }, { passive: true });

        element.addEventListener('touchcancel', () => {
            tracking = false;
        });
    }


    // Swipe inside the main gallery

    enableSwipe(stage, direction => {
        show(index + direction);
    });


    // Prevent accidental zoom after swiping

    stage.addEventListener('click', event => {
        if (!mobile.matches) return;

        if (performance.now() < suppressClickUntil) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
    }, true);


    // Swipe inside fullscreen preview

    let zoomRequest = 0;

    enableSwipe(zoom, direction => {
        show(index + direction);

        const screenshot = projects[current].images[index];
        const token = ++zoomRequest;

        const zoomImage = document.getElementById(
            'zoomImage'
        );

        const cached = imageCache.get(screenshot.src);

        if (cached) {
            zoomImage.src = screenshot.src;
            zoomImage.alt = screenshot.label;
            return;
        }

        const image = new Image();

        image.onload = () => {
            if (token !== zoomRequest || !zoom.open) return;

            imageCache.set(screenshot.src, image);

            zoomImage.src = screenshot.src;
            zoomImage.alt = screenshot.label;
        };

        image.src = screenshot.src;
    });

    zoom.addEventListener('close', () => {
        zoomRequest++;
    });


    // Scroll to the selected project

    entries.addEventListener('click', event => {
        if (!mobile.matches) return;

        const entry = event.target.closest('.entry');

        if (!entry) return;

        requestAnimationFrame(() => {
            workspace.scrollIntoView({
                behavior: reducedMotion.matches
                    ? 'instant'
                    : 'smooth',
                block: 'start'
            });
        });
    });


    // Keep the active thumbnail visible

    function scrollToActiveThumbnail() {
        if (!mobile.matches) return;

        const active = filmbar.querySelector('.thumb.active');

        if (!active) return;

        const containerRect = filmbar.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();

        const outside =
            activeRect.left < containerRect.left ||
            activeRect.right > containerRect.right;

        if (!outside) return;

        const offset =
            activeRect.left -
            containerRect.left -
            (filmbar.clientWidth - active.clientWidth) / 2;

        filmbar.scrollTo({
            left: filmbar.scrollLeft + offset,
            behavior: reducedMotion.matches
                ? 'instant'
                : 'smooth'
        });
    }

    const observer = new MutationObserver(() => {
        scrollToActiveThumbnail();
    });

    observer.observe(filmbar, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class']
    });

})();
