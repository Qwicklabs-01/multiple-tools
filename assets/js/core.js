/**
 * Multi-Tool Website - Core.js
 * Handles global functionality like theme switching, shared components, and search.
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    injectSharedComponents();
    initSearch();
    initMobileMenu();
});

/**
 * Theme Management
 */
function initTheme() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-toggle i');
    if (!icon) return;
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

/**
 * Component Injection
 * Injecting Header and Footer if they are missing (for static files)
 */
function injectSharedComponents() {
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');

    // Load Header if container exists and is empty
    if (header && header.innerHTML.trim() === '') {
        header.innerHTML = `
            <div class="container">
                <a href="/" class="logo">
                    <i class="fas fa-tools"></i>
                    <span>Tool<span>Box</span></span>
                </a>
                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about.html">About</a></li>
                        <li><a href="/#tools">All Tools</a></li>
                        <li><a href="/contact.html">Contact</a></li>
                    </ul>
                </nav>
                <div class="header-actions">
                    <button class="theme-toggle" aria-label="Toggle dark mode">
                        <i class="fas fa-moon"></i>
                    </button>
                    <a href="/#tools" class="btn btn-primary">Get Started</a>
                </div>
            </div>
        `;
        initTheme(); // Re-init theme for the newly injected toggle
    }

    // Load Footer
    if (footer && footer.innerHTML.trim() === '') {
        footer.innerHTML = `
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col">
                        <a href="/" class="logo" style="margin-bottom: 1.5rem;">
                            <i class="fas fa-tools"></i>
                            <span>Tool<span>Box</span></span>
                        </a>
                        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
                            One-stop destination for all your web utility needs. 1000+ free, fast, and secure tools.
                        </p>
                    </div>
                    <div class="footer-col">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/about.html">About Us</a></li>
                            <li><a href="/contact.html">Contact Us</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Tools</h4>
                        <ul>
                            <li><a href="/tools/image-resizer.html">Image Tools</a></li>
                            <li><a href="/#tools">SEO Tools</a></li>
                            <li><a href="/#tools">Calculators</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Legal</h4>
                        <ul>
                            <li><a href="/privacy-policy.html">Privacy Policy</a></li>
                            <li><a href="/disclaimer.html">Disclaimer</a></li>
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; ${new Date().getFullYear()} ToolBox Pro. All rights reserved.</p>
                </div>
            </div>
        `;
    }
}

/**
 * Search Functionality
 */
function initSearch() {
    const searchInput = document.getElementById('tool-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.tool-card');

        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(query) || desc.includes(query)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

/**
 * Mobile Menu
 */
function initMobileMenu() {
    // Basic mobile menu toggle implementation could go here
    // For now, we'll keep it simple for vanilla behavior
}
