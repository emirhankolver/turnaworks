// Loaded synchronously in <head> so the theme is set before first paint.
// Follows the system preference until the visitor picks a theme with the toggle.
(function () {
    const root = document.documentElement;
    const system = window.matchMedia('(prefers-color-scheme: light)');

    function saved() {
        try {
            const value = localStorage.getItem('theme');
            return value === 'light' || value === 'dark' ? value : null;
        } catch (e) {
            return null;
        }
    }

    function apply(theme) {
        root.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')
            .setAttribute('content', theme === 'light' ? '#ffffff' : '#000000');
    }

    function sync() {
        apply(saved() || (system.matches ? 'light' : 'dark'));
    }

    sync();
    system.addEventListener('change', sync);
    window.addEventListener('storage', sync);

    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('themeBtn').addEventListener('click', () => {
            const next = root.dataset.theme === 'light' ? 'dark' : 'light';
            try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
            apply(next);
        });
    });
})();
