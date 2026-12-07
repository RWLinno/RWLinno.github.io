(() => {
    'use strict';
    const root = document.documentElement;
    const progressBar = document.getElementById('reading-progress');
    const links = Array.from(document.querySelectorAll('.contents nav a'));
    const sections = links.map(link => document.querySelector(link.hash));
    let framePending = false;

    function updateLanguage() {
        const language = window.siteLanguage.current();
        document.title = language === 'zh'
            ? 'Knowin 研究经历 · Weilin Ruan'
            : 'Knowin research experience · Weilin Ruan';
        document.querySelectorAll('[data-label-en][data-label-zh]').forEach(element => {
            element.setAttribute('aria-label', element.getAttribute('data-label-' + language));
        });
        requestProgress();
    }

    function progress() {
        const maximum = root.scrollHeight - window.innerHeight;
        progressBar.style.width = `${maximum > 0 ? Math.min(100, Math.max(0, window.scrollY / maximum * 100)) : 0}%`;
        let current = null;
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= 160) current = section.id;
        }
        links.forEach(link => {
            const active = link.hash === '#' + current;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
        framePending = false;
    }

    function requestProgress() {
        if (!framePending) {
            framePending = true;
            requestAnimationFrame(progress);
        }
    }

    document.addEventListener('site-language-change', updateLanguage);
    document.querySelectorAll('details').forEach(detail => detail.addEventListener('toggle', requestProgress));
    window.addEventListener('scroll', requestProgress, {passive: true});
    window.addEventListener('resize', requestProgress);
    window.addEventListener('load', requestProgress);
    updateLanguage();
})();
