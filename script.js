// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add click handlers for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.problem-card, .feature-card, .arch-component, .checklist-item');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Demo Dashboard Interactive Features
class DemoDashboard {
    constructor() {
        this.scanProgress = 0;
        this.isScanning = false;
        this.init();
    }

    init() {
        this.setupProgressBars();
        this.setupRefreshButton();
        this.simulateRealTimeUpdates();
    }

    setupProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        progressBars.forEach((bar, index) => {
            const targetWidth = bar.style.width;
            bar.style.width = '0%';

            setTimeout(() => {
                bar.style.width = targetWidth;
            }, index * 500);
        });
    }

    setupRefreshButton() {
        const refreshBtn = document.querySelector('.dashboard-controls .btn:first-child');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshDashboard();
            });
        }
    }

    refreshDashboard() {
        const refreshBtn = document.querySelector('.dashboard-controls .btn:first-child');
        const originalText = refreshBtn.textContent;

        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
        refreshBtn.disabled = true;

        setTimeout(() => {
            this.updateMetrics();
            refreshBtn.textContent = originalText;
            refreshBtn.disabled = false;
        }, 2000);
    }

    updateMetrics() {
        const metrics = document.querySelectorAll('.metric-content h4');
        metrics.forEach(metric => {
            const currentValue = parseInt(metric.textContent);
            const newValue = currentValue + Math.floor(Math.random() * 3) - 1;
            metric.textContent = Math.max(0, newValue);
        });
    }

    simulateRealTimeUpdates() {
        setInterval(() => {
            if (Math.random() > 0.7) { // 30% chance every 5 seconds
                this.addNewFinding();
            }
        }, 5000);
    }

    addNewFinding() {
        const findingsPanel = document.querySelector('.findings-panel');
        const existingFindings = findingsPanel.querySelectorAll('.finding-item');

        if (existingFindings.length < 5) {
            const newFinding = this.createNewFinding();
            findingsPanel.insertBefore(newFinding, existingFindings[0]);

            // Animate the new finding
            newFinding.style.opacity = '0';
            newFinding.style.transform = 'translateY(-20px)';

            setTimeout(() => {
                newFinding.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                newFinding.style.opacity = '1';
                newFinding.style.transform = 'translateY(0)';
            }, 100);
        }
    }

    createNewFinding() {
        const findingTypes = [
            { type: 'XSS', severity: 'high', title: 'Reflected XSS in Search Parameter' },
            { type: 'CSRF', severity: 'medium', title: 'Missing CSRF Protection' },
            { type: 'Injection', severity: 'critical', title: 'Command Injection Vulnerability' }
        ];

        const randomFinding = findingTypes[Math.floor(Math.random() * findingTypes.length)];

        const findingDiv = document.createElement('div');
        findingDiv.className = `finding-item ${randomFinding.severity}`;

        findingDiv.innerHTML = `
            <div class="finding-header">
                <span class="finding-severity">${randomFinding.severity}</span>
                <span class="finding-type">${randomFinding.type}</span>
            </div>
            <h5>${randomFinding.title}</h5>
            <p class="finding-description">
                A new security vulnerability has been detected in the application. This finding requires immediate attention and remediation.
            </p>
            <div class="finding-meta">
                <span class="mitre-mapping">MITRE: T1190</span>
                <span class="owasp-mapping">OWASP: A03:2021</span>
                <span class="cvss-score">CVSS: ${(Math.random() * 4 + 5).toFixed(1)}</span>
            </div>
            <div class="ai-recommendation">
                <h6><i class="fas fa-robot"></i> AI Recommendation:</h6>
                <p>Implement proper input validation and output encoding. Review the affected component and apply security best practices.</p>
            </div>
        `;

        return findingDiv;
    }
}

// Initialize demo dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DemoDashboard();
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual) {
        const rate = scrolled * -0.5;
        heroVisual.style.transform = `translateY(${rate}px)`;
    }
});

// Typing animation for hero title
class TypeWriter {
    constructor(element, text, speed = 100) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
        this.isDeleting = false;
    }

    type() {
        const current = this.text.substring(0, this.index);
        this.element.textContent = current;

        if (!this.isDeleting && this.index < this.text.length) {
            this.index++;
        } else if (this.isDeleting && this.index > 0) {
            this.index--;
        }

        if (this.index === this.text.length) {
            this.isDeleting = true;
            setTimeout(() => this.type(), 2000);
        } else if (this.isDeleting && this.index === 0) {
            this.isDeleting = false;
            setTimeout(() => this.type(), 500);
        } else {
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// Initialize typing animation
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        setTimeout(() => {
            new TypeWriter(heroTitle, originalText, 50).type();
        }, 1000);
    }
});

// Counter animation for metrics
class CounterAnimation {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = target;
        this.duration = duration;
        this.start = 0;
        this.increment = target / (duration / 16);
    }

    animate() {
        this.start += this.increment;
        if (this.start < this.target) {
            this.element.textContent = Math.floor(this.start);
            requestAnimationFrame(() => this.animate());
        } else {
            this.element.textContent = this.target;
        }
    }
}

// Animate counters when they come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.textContent);
            new CounterAnimation(counter, target).animate();
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.metric-content h4');
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

// Tooltip functionality
class Tooltip {
    constructor() {
        this.tooltip = null;
        this.init();
    }

    init() {
        document.addEventListener('mouseover', (e) => {
            if (e.target.hasAttribute('data-tooltip')) {
                this.show(e.target, e.target.getAttribute('data-tooltip'));
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (e.target.hasAttribute('data-tooltip')) {
                this.hide();
            }
        });
    }

    show(element, text) {
        this.hide();

        this.tooltip = document.createElement('div');
        this.tooltip.className = 'tooltip';
        this.tooltip.textContent = text;
        document.body.appendChild(this.tooltip);

        const rect = element.getBoundingClientRect();
        this.tooltip.style.left = rect.left + rect.width / 2 - this.tooltip.offsetWidth / 2 + 'px';
        this.tooltip.style.top = rect.top - this.tooltip.offsetHeight - 10 + 'px';

        setTimeout(() => {
            this.tooltip.classList.add('show');
        }, 10);
    }

    hide() {
        if (this.tooltip) {
            this.tooltip.remove();
            this.tooltip = null;
        }
    }
}

// Initialize tooltip system
document.addEventListener('DOMContentLoaded', () => {
    new Tooltip();
});

// Add CSS for tooltip
const tooltipCSS = `
.tooltip {
    position: absolute;
    background: var(--bg-primary);
    color: var(--text-primary);
    padding: 0.5rem 1rem;
    border-radius: var(--radius-md);
    font-size: 0.875rem;
    box-shadow: var(--shadow-lg);
    border: 1px solid var(--border-color);
    z-index: 1000;
    opacity: 0;
    transform: translateY(5px);
    transition: opacity 0.2s ease, transform 0.2s ease;
    pointer-events: none;
}

.tooltip.show {
    opacity: 1;
    transform: translateY(0);
}

.tooltip::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 5px solid transparent;
    border-top-color: var(--bg-primary);
}
`;

// Inject tooltip CSS
const style = document.createElement('style');
style.textContent = tooltipCSS;
document.head.appendChild(style);

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    // Scroll-based animations and effects
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Theme toggle functionality (optional)
class ThemeToggle {
    constructor() {
        this.currentTheme = 'dark';
        this.init();
    }

    init() {
        // Create theme toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'theme-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        toggleBtn.addEventListener('click', () => this.toggle());

        // Add to navbar
        const navContainer = document.querySelector('.nav-container');
        navContainer.appendChild(toggleBtn);
    }

    toggle() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);

        const icon = document.querySelector('.theme-toggle i');
        icon.className = this.currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Uncomment to enable theme toggle
// document.addEventListener('DOMContentLoaded', () => {
//     new ThemeToggle();
// });

// Export functions for global access
window.scrollToSection = scrollToSection;
