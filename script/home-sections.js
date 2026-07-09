/* ============================================ */
/* TechBridge Academy - Home Sections Scripts   */
/* File: home-sections.js                       */
/* ============================================ */

(function () {
    'use strict';

    /* ============================================ */
    /* CONFIGURATION                                */
    /* ============================================ */
    const CONFIG = {
        // Intersection Observer settings
        observer: {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        },
        // Animation settings
        animation: {
            staggerDelay: 100,      // ms between staggered items
            revealDuration: 600,    // ms for reveal animation
            counterDuration: 2000,  // ms for number counter
        },
        // Stats counter easing
        easing: {
            easeOutQuart: (t) => 1 - Math.pow(1 - t, 4),
            easeOutExpo: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
        }
    };

    /* ============================================ */
    /* UTILITY FUNCTIONS                            */
    /* ============================================ */

    /**
     * Debounce function to limit execution rate
     * @param {Function} func - Function to debounce
     * @param {number} wait - Milliseconds to wait
     * @returns {Function} Debounced function
     */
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

    /**
     * Check if user prefers reduced motion
     * @returns {boolean}
     */
    function prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * Check if element is in viewport
     * @param {Element} element
     * @returns {boolean}
     */
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom > 0
        );
    }

    /* ============================================ */
    /* SCROLL REVEAL ANIMATION                      */
    /* ============================================ */

    const ScrollReveal = {
        initialized: false,
        observer: null,

        /**
         * Initialize scroll reveal animations
         */
        init() {
            if (this.initialized) return;
            this.initialized = true;

            // Add base styles for reveal animation
            this.injectStyles();

            // Set up intersection observer
            this.observer = new IntersectionObserver(
                (entries) => this.handleEntries(entries),
                CONFIG.observer
            );

            // Observe all sections and cards
            this.observeElements();
        },

        /**
         * Inject CSS for reveal animations
         */
        injectStyles() {
            if (prefersReducedMotion()) return;

            const style = document.createElement('style');
            style.textContent = `
                .reveal {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: opacity ${CONFIG.animation.revealDuration}ms cubic-bezier(0.4, 0, 0.2, 1),
                                transform ${CONFIG.animation.revealDuration}ms cubic-bezier(0.4, 0, 0.2, 1);
                }
                .reveal.revealed {
                    opacity: 1;
                    transform: translateY(0);
                }
                .reveal-delay-1 { transition-delay: 100ms; }
                .reveal-delay-2 { transition-delay: 200ms; }
                .reveal-delay-3 { transition-delay: 300ms; }
                .reveal-delay-4 { transition-delay: 400ms; }
                .reveal-delay-5 { transition-delay: 500ms; }
                .reveal-delay-6 { transition-delay: 600ms; }
                .reveal-delay-7 { transition-delay: 700ms; }
                .reveal-delay-8 { transition-delay: 800ms; }
            `;
            document.head.appendChild(style);
        },

        /**
         * Observe elements for reveal
         */
        observeElements() {
            if (prefersReducedMotion()) return;

            // Section headers
            document.querySelectorAll('.section__header').forEach(el => {
                el.classList.add('reveal');
                this.observer.observe(el);
            });

            // Feature cards with stagger
            document.querySelectorAll('.feature-card').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // Course cards with stagger
            document.querySelectorAll('.course-card').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // Timeline steps with stagger
            document.querySelectorAll('.timeline-step').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // Stat items with stagger
            document.querySelectorAll('.stat-item').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // Instructor cards with stagger
            document.querySelectorAll('.instructor-card').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // Event cards with stagger
            document.querySelectorAll('.event-card').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // Testimonial cards with stagger
            document.querySelectorAll('.testimonial-card').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // Blog cards with stagger
            document.querySelectorAll('.blog-card').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 8)}`);
                this.observer.observe(el);
            });

            // CTA section
            const ctaContent = document.querySelector('.cta-content');
            if (ctaContent) {
                ctaContent.classList.add('reveal');
                this.observer.observe(ctaContent);
            }
        },

        /**
         * Handle intersection observer entries
         * @param {IntersectionObserverEntry[]} entries
         */
        handleEntries(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    this.observer.unobserve(entry.target);
                }
            });
        }
    };

    /* ============================================ */
    /* STATS COUNTER ANIMATION                      */
    /* ============================================ */

    const StatsCounter = {
        initialized: false,
        observer: null,
        counted: new Set(),

        /**
         * Initialize stats counter
         */
        init() {
            if (this.initialized) return;
            this.initialized = true;

            this.observer = new IntersectionObserver(
                (entries) => this.handleEntries(entries),
                { threshold: 0.5 }
            );

            document.querySelectorAll('.stat-item__number').forEach(el => {
                this.observer.observe(el);
            });
        },

        /**
         * Handle intersection observer entries
         * @param {IntersectionObserverEntry[]} entries
         */
        handleEntries(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.counted.has(entry.target)) {
                    this.counted.add(entry.target);
                    this.animateCounter(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        },

        /**
         * Animate a single counter
         * @param {Element} element
         */
        animateCounter(element) {
            const target = parseInt(element.dataset.target, 10);
            const suffix = element.dataset.suffix || '';
            const duration = prefersReducedMotion() ? 0 : CONFIG.animation.counterDuration;
            const startTime = performance.now();

            if (prefersReducedMotion()) {
                element.textContent = target + suffix;
                return;
            }

            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = CONFIG.easing.easeOutQuart(progress);
                const current = Math.floor(easedProgress * target);

                element.textContent = current + suffix;

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    element.textContent = target + suffix;
                }
            };

            requestAnimationFrame(animate);
        }
    };

    /* ============================================ */
    /* SMOOTH SCROLL FOR ANCHOR LINKS               */
    /* ============================================ */

    const SmoothScroll = {
        initialized: false,

        init() {
            if (this.initialized) return;
            this.initialized = true;

            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => this.handleClick(e));
            });
        },

        handleClick(e) {
            const href = e.currentTarget.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const headerOffset = 0;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });

            // Set focus for accessibility
            target.focus({ preventScroll: true });
            if (document.activeElement !== target) {
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        }
    };

    /* ============================================ */
    /* PARALLAX EFFECT FOR CTA SHAPES               */
/* ============================================ */

    const ParallaxShapes = {
        initialized: false,
        shapes: [],
        ticking: false,

        init() {
            if (this.initialized || prefersReducedMotion()) return;
            this.initialized = true;

            const container = document.querySelector('.cta__shapes');
            if (!container) return;

            this.shapes = Array.from(container.querySelectorAll('.cta__shape'));
            if (this.shapes.length === 0) return;

            window.addEventListener('scroll', () => this.onScroll(), { passive: true });
        },

        onScroll() {
            if (!this.ticking) {
                requestAnimationFrame(() => this.update());
                this.ticking = true;
            }
        },

        update() {
            const ctaSection = document.querySelector('.section--cta');
            if (!ctaSection) return;

            const rect = ctaSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Only animate when section is in view
            if (rect.top < windowHeight && rect.bottom > 0) {
                const scrollProgress = (windowHeight - rect.top) / (windowHeight + rect.height);
                const clampedProgress = Math.max(0, Math.min(1, scrollProgress));

                this.shapes.forEach((shape, index) => {
                    const speed = 0.3 + (index * 0.15);
                    const translateY = (clampedProgress - 0.5) * 60 * speed;
                    const scale = 1 + (clampedProgress - 0.5) * 0.1;
                    shape.style.transform = `translateY(${translateY}px) scale(${scale})`;
                });
            }

            this.ticking = false;
        }
    };

    /* ============================================ */
    /* NAVIGATION ACTIVE STATE                      */
    /* ============================================ */

    const NavigationHighlight = {
        initialized: false,
        sections: [],
        navLinks: [],

        init() {
            if (this.initialized) return;
            this.initialized = true;

            // Get all sections with IDs
            this.sections = Array.from(document.querySelectorAll('section[id]'));

            // If no nav exists yet, this will be a no-op
            // (nav is typically in a separate header file)
            this.updateActiveState();

            window.addEventListener('scroll', debounce(() => this.updateActiveState(), 100), { passive: true });
        },

        updateActiveState() {
            const scrollPosition = window.scrollY + (window.innerHeight / 3);

            this.sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');

                if (scrollPosition >= top && scrollPosition < top + height) {
                    // Dispatch custom event for nav highlighting
                    document.dispatchEvent(new CustomEvent('sectionInView', {
                        detail: { sectionId: id }
                    }));
                }
            });
        }
    };

    /* ============================================ */
    /* LAZY LOADING ENHANCEMENT                     */
    /* ============================================ */

    const LazyLoadEnhancement = {
        initialized: false,

        init() {
            if (this.initialized) return;
            this.initialized = true;

            // Add fade-in effect when images load
            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                img.style.opacity = '0';
                img.style.transition = 'opacity 300ms ease';

                if (img.complete) {
                    img.style.opacity = '1';
                } else {
                    img.addEventListener('load', () => {
                        img.style.opacity = '1';
                    });
                    img.addEventListener('error', () => {
                        img.style.opacity = '1';
                        // Could add a fallback placeholder here
                    });
                }
            });
        }
    };

    /* ============================================ */
    /* COURSE CARD HOVER EFFECT                     */
    /* ============================================ */

    const CourseCardEffects = {
        initialized: false,

        init() {
            if (this.initialized || prefersReducedMotion()) return;
            this.initialized = true;

            document.querySelectorAll('.course-card').forEach(card => {
                card.addEventListener('mouseenter', (e) => this.onMouseEnter(e));
                card.addEventListener('mouseleave', (e) => this.onMouseLeave(e));
            });
        },

        onMouseEnter(e) {
            const card = e.currentTarget;
            const image = card.querySelector('.course-card__image');
            if (image) {
                image.style.transition = 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)';
            }
        },

        onMouseLeave(e) {
            const card = e.currentTarget;
            const image = card.querySelector('.course-card__image');
            if (image) {
                image.style.transition = 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)';
            }
        }
    };

    /* ============================================ */
    /* FORM VALIDATION HELPERS (if forms exist)     */
    /* ============================================ */

    const FormHelpers = {
        initialized: false,

        init() {
            if (this.initialized) return;
            this.initialized = true;

            // Add validation styles to any forms that might be added later
            document.querySelectorAll('form').forEach(form => {
                form.addEventListener('submit', (e) => this.handleSubmit(e));
            });

            // Listen for dynamically added forms
            const observer = new MutationObserver((mutations) => {
                mutations.forEach(mutation => {
                    mutation.addedNodes.forEach(node => {
                        if (node.nodeType === 1) { // Element node
                            if (node.tagName === 'FORM') {
                                node.addEventListener('submit', (e) => this.handleSubmit(e));
                            }
                            node.querySelectorAll?.('form').forEach(form => {
                                form.addEventListener('submit', (e) => this.handleSubmit(e));
                            });
                        }
                    });
                });
            });

            observer.observe(document.body, { childList: true, subtree: true });
        },

        handleSubmit(e) {
            const form = e.target;
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('is-invalid');
                    field.setAttribute('aria-invalid', 'true');
                } else {
                    field.classList.remove('is-invalid');
                    field.setAttribute('aria-invalid', 'false');
                }
            });

            if (!isValid) {
                e.preventDefault();
                // Focus first invalid field
                const firstInvalid = form.querySelector('.is-invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
            }
        }
    };

    /* ============================================ */
    /* PERFORMANCE MONITORING                       */
    /* ============================================ */

    const PerformanceMonitor = {
        initialized: false,

        init() {
            if (this.initialized) return;
            this.initialized = true;

            // Log core web vitals if available
            if ('web-vitals' in window || (window.performance && performance.getEntriesByType)) {
                window.addEventListener('load', () => {
                    setTimeout(() => {
                        const paintEntries = performance.getEntriesByType('paint');
                        paintEntries.forEach(entry => {
                            console.log(`[Performance] ${entry.name}: ${Math.round(entry.startTime)}ms`);
                        });
                    }, 0);
                });
            }
        }
    };

    /* ============================================ */
    /* ACCESSIBILITY ENHANCEMENTS                   */
    /* ============================================ */

    const AccessibilityEnhancements = {
        initialized: false,

        init() {
            if (this.initialized) return;
            this.initialized = true;

            // Ensure focusable elements have visible focus
            this.enhanceFocus();

            // Add keyboard navigation for card grids
            this.enhanceKeyboardNavigation();

            // Announce dynamic content changes
            this.setupLiveRegions();
        },

        enhanceFocus() {
            // Add focus-visible polyfill behavior
            document.body.addEventListener('mousedown', () => {
                document.body.classList.add('using-mouse');
            });

            document.body.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    document.body.classList.remove('using-mouse');
                }
            });

            const style = document.createElement('style');
            style.textContent = `
                body.using-mouse *:focus {
                    outline: none !important;
                }
                body.using-mouse *:focus-visible {
                    outline: none !important;
                }
            `;
            document.head.appendChild(style);
        },

        enhanceKeyboardNavigation() {
            // Make cards focusable and interactive with Enter/Space
            const interactiveCards = document.querySelectorAll(
                '.course-card, .instructor-card, .blog-card, .event-card'
            );

            interactiveCards.forEach(card => {
                const link = card.querySelector('a');
                if (link) {
                    card.style.cursor = 'pointer';
                    card.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            link.click();
                        }
                    });
                }
            });
        },

        setupLiveRegions() {
            // Create a live region for dynamic announcements
            const liveRegion = document.createElement('div');
            liveRegion.setAttribute('role', 'status');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'visually-hidden';
            liveRegion.id = 'live-region';
            document.body.appendChild(liveRegion);
        }
    };

    /* ============================================ */
    /* INITIALIZATION                               */
    /* ============================================ */

    function init() {
        // Initialize all modules
        ScrollReveal.init();
        StatsCounter.init();
        SmoothScroll.init();
        ParallaxShapes.init();
        NavigationHighlight.init();
        LazyLoadEnhancement.init();
        CourseCardEffects.init();
        FormHelpers.init();
        PerformanceMonitor.init();
        AccessibilityEnhancements.init();

        console.log('[TechBridge] All modules initialized successfully');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Re-initialize on dynamic content changes (if using a framework)
    document.addEventListener('contentLoaded', init);

})();
