(function () {
    const source = document.getElementById('guestbook-config');
    if (!source) return;
    const config = JSON.parse(source.textContent);
    const host = document.querySelector('.giscus');
    const status = document.querySelector('[data-guestbook-status]');
    function currentConfig() {
        return {
            theme: document.documentElement.dataset.theme === 'dark' ? 'dark_dimmed' : 'light',
            lang: window.siteLanguage.current() === 'zh' ? 'zh-CN' : 'en'
        };
    }
    function updateConfig() {
        const frame = host.querySelector('iframe.giscus-frame');
        if (frame && frame.contentWindow) {
            frame.contentWindow.postMessage({ giscus: { setConfig: currentConfig() } }, 'https://giscus.app');
        }
    }
    function showFallback() {
        status.hidden = false;
        status.dataset.i18n = 'guestbook.unavailable';
        status.textContent = window.siteLanguage.translate('guestbook.unavailable');
    }
    const timeout = setTimeout(showFallback, 15000);
    window.addEventListener('message', function (event) {
        const frame = host.querySelector('iframe.giscus-frame');
        if (event.origin !== 'https://giscus.app' || !frame || event.source !== frame.contentWindow || !event.data.giscus) return;
        const message = event.data.giscus;
        if (message.resizeHeight || message.discussion) {
            clearTimeout(timeout);
            status.hidden = true;
        }
        if (message.error && !/discussion not found/i.test(message.error)) {
            clearTimeout(timeout);
            showFallback();
        }
    });
    const observer = new MutationObserver(function () {
        const frame = host.querySelector('iframe.giscus-frame');
        if (!frame) return;
        frame.addEventListener('load', updateConfig);
        observer.disconnect();
    });
    observer.observe(host, { childList: true });
    document.addEventListener('site-language-change', updateConfig);
    document.addEventListener('site-theme-change', updateConfig);
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    const preferences = currentConfig();
    ['repo', 'repo_id', 'category', 'category_id', 'mapping', 'term', 'strict',
        'reactions_enabled', 'emit_metadata', 'input_position'].forEach(function (key) {
        script.setAttribute('data-' + key.replaceAll('_', '-'), String(config[key]));
    });
    script.setAttribute('data-theme', preferences.theme);
    script.setAttribute('data-lang', preferences.lang);
    script.addEventListener('error', function () {
        clearTimeout(timeout);
        showFallback();
    });
    host.appendChild(script);
})();
