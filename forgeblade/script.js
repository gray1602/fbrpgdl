/* Color Variables for easy theme switching */
[data-theme="dark"] {
    --bg-color: #121214;
    --card-bg: #1a1a1e;
    --text-color: #e4e4e7;
    --accent-color: #7c3aed;
    --border-color: #27272a;
}

[data-theme="light"] {
    --bg-color: #f4f4f5;
    --card-bg: #ffffff;
    --text-color: #18181b;
    --accent-color: #4f46e5;
    --border-color: #e4e4e7;
}

/* Base Styles */
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    font-family: system-ui, -apple-system, sans-serif;
    line-height: 1.6;
    transition: background-color 0.3s, color 0.3s;
}

.container {
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem;
}

/* Header & Nav */
header {
    border-bottom: 1px solid var(--border-color);
    background-color: var(--card-bg);
}

.nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 900px;
    margin: 0 auto;
    padding: 1rem 2rem;
}

#theme-toggle {
    background-color: var(--bg-color);
    color: var(--text-color);
    border: 1px solid var(--border-color);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: background-color 0.2s;
}

#theme-toggle:hover {
    border-color: var(--accent-color);
}

/* Layout Content */
.hero {
    margin: 2rem 0 3rem 0;
    text-align: center;
}

.hero h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: var(--accent-color);
}

.content-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
}

.card {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    border-radius: 12px;
}

.card h3 {
    margin-bottom: 1rem;
    color: var(--accent-color);
}

ul {
    list-style-position: inside;
}

li {
    margin-bottom: 0.5rem;
}

footer {
    text-align: center;
    padding: 2rem;
    margin-top: 4rem;
    font-size: 0.9rem;
    opacity: 0.7;
}
script.js
JavaScript
const toggleButton = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved user preference, otherwise default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);

toggleButton.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    let newTheme = 'dark';

    if (currentTheme === 'dark') {
        newTheme = 'light';
    }

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme); // Saves choice for next visit
});