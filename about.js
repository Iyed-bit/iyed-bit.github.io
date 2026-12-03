
(() => {
    const dialog = document.getElementById('about');

    const triggers = [
        document.getElementById('aboutBtn'),
        document.getElementById('heroAboutBtn'),
        document.getElementById('profileBtn')
    ];

    const tabs = dialog.querySelectorAll('.about-tab');
    const panels = dialog.querySelectorAll('.about-panel');
    const closeButton = dialog.querySelector('.close');

    function openAbout() {
        if (dialog.open) return;

        dialog.classList.remove('closing');
        dialog.showModal();
        dialog.scrollTop = 0;
    }

    function closeAbout() {
        if (!dialog.open) return;
        if (dialog.classList.contains('closing')) return;

        dialog.classList.add('closing');

        setTimeout(() => {
            dialog.close();
            dialog.classList.remove('closing');
        }, 250);
    }

    triggers.forEach(button => {
        button?.addEventListener('click', openAbout);
    });

    closeButton.addEventListener('click', closeAbout);

    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        closeAbout();
    });

    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            closeAbout();
        }
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            tabs.forEach(item => {
                item.classList.remove('active');
                item.setAttribute('aria-selected', 'false');
            });

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            panels.forEach(panel => {
                panel.hidden = panel.id !== target;
            });
        });
    });
})();
