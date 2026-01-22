/* ===== Portfolio - Lively JS ===== */

document.addEventListener('DOMContentLoaded', () => {
    initYear();
    initSmoothScroll();
    initRevealAnimations();
    initNavHighlight();
    initBackToTop();
    initStatCounters();
    initNavScrollEffect();
});

/* Current year in footer */
function initYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* Smooth scroll for nav links */
function initSmoothScroll() {
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* Scroll-triggered reveal (Experience, Projects, About, Skills, etc.) */
function initRevealAnimations() {
    const revealSelectors = '.section-reveal, .reveal';
    const revealElements = document.querySelectorAll(revealSelectors);
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
}

/* Nav active section on scroll */
function initNavHighlight() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.getAttribute('id');
                if (!id) return;
                navLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            });
        },
        { threshold: 0.3, rootMargin: '-80px 0px -60% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
}

/* Back-to-top button */
function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '↑';
    document.body.appendChild(btn);

    const toggleVisibility = () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* Stat number counters (optional animation when in view) */
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const text = el.textContent;
                el.style.animation = 'countUp 0.6s ease forwards';
                observer.unobserve(el);
            });
        },
        { threshold: 0.5 }
    );

    statNumbers.forEach((el) => observer.observe(el));
}

/* Nav shadow when scrolled */
function initNavScrollEffect() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    const toggleScrolled = () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', toggleScrolled, { passive: true });
    toggleScrolled();
}
