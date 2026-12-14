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

    const hire = document.getElementById('hire-me');
    const placeholder = document.getElementById('contact-placeholder');
    const details = document.getElementById('contact-details');

    // Contact details are built here, not written in the HTML, so simple bots can't scrape them.
    function row(label, valueNode) {
        const wrap = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = label;
        dd.appendChild(valueNode);
        wrap.append(dt, dd);
        return wrap;
    }

    function showContact() {
        if (details.hidden) {
            const email = ['sharmar78', 'macewan.ca'].join('@');
            const emailLink = document.createElement('a');
            emailLink.href = 'mailto:' + email;
            emailLink.textContent = email;

            const linkedinLink = document.createElement('a');
            linkedinLink.href = 'https://www.linkedin.com/in/rythem-sharma-677652300/';
            linkedinLink.target = '_blank';
            linkedinLink.rel = 'noopener noreferrer';
            linkedinLink.textContent = 'linkedin.com/in/rythem-sharma-677652300';

            details.append(row('Email', emailLink), row('LinkedIn', linkedinLink));
            details.hidden = false;
            placeholder.hidden = true;
            hire.setAttribute('aria-expanded', 'true');
        }
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    }

    hire.addEventListener('click', showContact);

    button.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        saveTheme(next);
    });
});