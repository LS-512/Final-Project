/* Lauren Stuart portfolio: mobile menu, section reveals, current-section highlight.
   The page works without this file. The "js" class on <html> (set in index.html)
   switches the enhancements on in style.css. */
(() => {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');

    if (!toggle || !nav) {
        document.documentElement.classList.remove('js');
        return;
    }

    /* ---- Mobile menu ---- */
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const setMenu = (open) => {
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => setMenu(!isOpen()));

    // Close after choosing a link, pressing Escape, or clicking away.
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isOpen()) {
            setMenu(false);
            toggle.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (isOpen() && !event.target.closest('.site-header')) setMenu(false);
    });

    // Reset when the layout switches to the desktop menu.
    window.matchMedia('(min-width: 56em)').addEventListener('change', () => setMenu(false));

    /* ---- Slide sections in as they enter the viewport ---- */
    const revealables = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                revealer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        revealables.forEach((element) => revealer.observe(element));
    } else {
        revealables.forEach((element) => element.classList.add('is-visible'));
        return;
    }

    /* ---- Mark the menu link for the section being read ---- */
    const links = new Map(
        [...nav.querySelectorAll('a[href^="#"]')].map((link) => [link.hash.slice(1), link])
    );
    let current = null;

    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) current = entry.target.id;
            else if (current === entry.target.id) current = null;
        });

        links.forEach((link, id) => {
            if (id === current) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }, { rootMargin: '-45% 0px -54% 0px' }); // a thin band just above the middle of the screen

    links.forEach((link, id) => {
        const section = document.getElementById(id);
        if (section) spy.observe(section);
    });
})();
