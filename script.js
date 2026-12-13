const root = document.documentElement;

function getSavedTheme() {
    try {
        return localStorage.getItem('theme');
    } catch (e) {
        return null;
    }
}

function saveTheme(theme) {
    try {
        localStorage.setItem('theme', theme);
    } catch (e) {
        // Saving is optional, so ignore storage errors.
    }
}

function applyTheme(theme) {
    root.setAttribute('data-theme', theme);

    const button = document.getElementById('theme-toggle');
    if (button) {
        const isDark = theme === 'dark';
        button.textContent = isDark ? '☀️' : '🌙';
        button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
}

// Light mode is the default; dark mode is used only if the visitor chose it before.
applyTheme(getSavedTheme() === 'dark' ? 'dark' : 'light');

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    applyTheme(root.getAttribute('data-theme'));

    button.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        saveTheme(next);
    });
});