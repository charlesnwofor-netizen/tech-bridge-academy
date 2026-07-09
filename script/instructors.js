/* ============================================ */
/* TechBridge Academy - Instructors Page Script */
/* File: instructors.js                           */
/* ============================================ */

/**
 * Instructors Page JavaScript
 * Handles card interactions, scroll animations, rating counters,
 * and accessibility enhancements for the instructors grid.
 */

(function() {
    'use strict';

    /* ============================================ */
    /* CONFIGURATION                                */
    /* ============================================ */

    const CONFIG = {
        // Animation settings
        animation: {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px',
            staggerDelay: 100
        },
        // Smooth scroll settings
        scroll: {
            duration: 800,
            easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
        },
        // Rating counter animation
        counter: {
            duration: 1500,
            easing: 'easeOutQuart'
        }
    };

    /* ============================================ */
    /* DOM ELEMENTS                                 */
    /* ============================================ */

    const DOM = {
        instructorCards: null,
        heroStats: null,
        ratingValues: null,
        ctaSection: null,
        pageHero: null
    };

    /* ============================================ */
    /* UTILITY FUNCTIONS                            */
    /* ============================================ */

    /**
     * Check if user prefers reduced motion
     * @returns {boolean}
     */
    function prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * Debounce function to limit execution rate
     * @param {Function} func - Function to debounce
     * @param {number} wait - Milliseconds to wait
     * @returns {Function}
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
     * Easing function for smooth animations
     * @param {number} t - Time (0 to 1)
     * @returns {number}
     */
    function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    /**
     * Animate a number counting up
     * @param {HTMLElement} element - Element to animate
     * @param {number} target - Target number
     * @param {number} duration - Animation duration in ms
     * @param {string} suffix - Optional suffix (e.g., '+', '%')
     */
    function animateCounter(element, target, duration, suffix = '') {
        if (prefersReducedMotion()) {
            element.textContent = target + suffix;
            return;
        }

        const startTime = performance.now();
        const startValue = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuart(progress);
            const currentValue = Math.floor(startValue + (target - startValue) * easedProgress);

            element.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    /* ============================================ */
    /* SCROLL ANIMATIONS (Intersection Observer)    */
    /* ============================================ */

    /**
     * Initialize scroll-triggered animations for instructor cards
     */
    function initScrollAnimations() {
        if (prefersReducedMotion()) {
            // Show all cards immediately without animation
            DOM.instructorCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'none';
            });
            return;
        }

        const observerOptions = {
            threshold: CONFIG.animation.threshold,
            rootMargin: CONFIG.animation.rootMargin
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger the animation based on card index
                    const cardIndex = Array.from(DOM.instructorCards).indexOf(entry.target);
                    const delay = cardIndex * CONFIG.animation.staggerDelay;

                    setTimeout(() => {
                        entry.target.classList.add('is-visible');
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay);

                    // Unobserve after animation triggers
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        DOM.instructorCards.forEach(card => {
            // Set initial state for animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = `opacity 0.6s ${CONFIG.scroll.easing}, transform 0.6s ${CONFIG.scroll.easing}`;
            observer.observe(card);
        });
    }

    /* ============================================ */
    /* HERO STAT COUNTER ANIMATION                  */
    /* ============================================ */

    /**
     * Animate hero statistics when they come into view
     */
    function initHeroStatsAnimation() {
        if (!DOM.heroStats) return;

        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.page-hero__stat-number');

                    statNumbers.forEach(stat => {
                        const text = stat.textContent.trim();
                        const numericValue = parseFloat(text.replace(/[^0-9.]/g, ''));
                        const suffix = text.replace(/[0-9.]/g, '');

                        if (!isNaN(numericValue)) {
                            animateCounter(stat, numericValue, CONFIG.counter.duration, suffix);
                        }
                    });

                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statObserver.observe(DOM.heroStats);
    }

    /* ============================================ */
    /* INSTRUCTOR CARD INTERACTIONS                 */
    /* ============================================ */

    /**
     * Initialize card hover effects and interactions
     */
    function initCardInteractions() {
        DOM.instructorCards.forEach(card => {
            // Add keyboard navigation support
            card.setAttribute('tabindex', '0');

            // Handle Enter/Space key for card focus
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Scroll to card and focus it
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });

            // Track card hover for analytics (optional)
            card.addEventListener('mouseenter', () => {
                card.setAttribute('data-hovered', 'true');
            });

            card.addEventListener('mouseleave', () => {
                card.removeAttribute('data-hovered');
            });
        });
    }

    /* ============================================ */
    /* SOCIAL LINK TRACKING                         */
    /* ============================================ */

    /**
     * Initialize social link click tracking
     */
    function initSocialLinks() {
        const socialLinks = document.querySelectorAll('.instructor-full-card__social-link');

        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Add visual feedback
                link.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    link.style.transform = '';
                }, 150);
            });
        });
    }

    /* ============================================ */
    /* SKILL TAG INTERACTIONS                       */
    /* ============================================ */

    /**
     * Add interactive behavior to skill tags
     */
    function initSkillTags() {
        const skillLists = document.querySelectorAll('.instructor-full-card__skill-list');

        skillLists.forEach(list => {
            const skills = list.querySelectorAll('.instructor-full-card__skill');

            skills.forEach((skill, index) => {
                // Stagger entrance animation for skills within each card
                skill.style.transitionDelay = `${index * 50}ms`;

                // Add click to copy functionality
                skill.addEventListener('click', () => {
                    const skillText = skill.textContent.trim();

                    // Visual feedback
                    skill.style.backgroundColor = 'var(--color-bridge-blue)';
                    skill.style.color = 'var(--color-white)';

                    setTimeout(() => {
                        skill.style.backgroundColor = '';
                        skill.style.color = '';
                    }, 300);
                });
            });
        });
    }

    /* ============================================ */
    /* SMOOTH SCROLL FOR ANCHOR LINKS               */
    /* ============================================ */

    /**
     * Initialize smooth scrolling for internal anchor links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                        block: 'start'
                    });

                    // Set focus for accessibility
                    targetElement.setAttribute('tabindex', '-1');
                    targetElement.focus({ preventScroll: true });
                }
            });
        });
    }

    /* ============================================ */
    /* HEADER SCROLL EFFECT                         */
    /* ============================================ */

    /**
     * Add shadow to header when scrolled
     */
    function initHeaderScroll() {
        const header = document.querySelector('.site-header');
        if (!header) return;

        const scrollThreshold = 10;
        let lastScrollY = 0;

        const handleScroll = debounce(() => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > scrollThreshold) {
                header.classList.add('site-header--scrolled');
            } else {
                header.classList.remove('site-header--scrolled');
            }

            lastScrollY = currentScrollY;
        }, 10);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    /* ============================================ */
    /* CTA SECTION ANIMATION                        */
    /* ============================================ */

    /**
     * Animate CTA section elements on scroll
     */
    function initCtaAnimation() {
        if (!DOM.ctaSection) return;

        const ctaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const benefits = entry.target.querySelectorAll('.cta-instructor__benefit');

                    benefits.forEach((benefit, index) => {
                        setTimeout(() => {
                            benefit.style.opacity = '1';
                            benefit.style.transform = 'translateX(0)';
                        }, index * 150);
                    });

                    ctaObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        // Set initial state
        const benefits = DOM.ctaSection.querySelectorAll('.cta-instructor__benefit');
        benefits.forEach(benefit => {
            benefit.style.opacity = '0';
            benefit.style.transform = 'translateX(-20px)';
            benefit.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });

        ctaObserver.observe(DOM.ctaSection);
    }

    /* ============================================ */
    /* RATING BADGE ENHANCEMENT                     */
    /* ============================================ */

    /**
     * Enhance rating badges with tooltip-like behavior
     */
    function initRatingBadges() {
        const ratings = document.querySelectorAll('.instructor-full-card__rating');

        ratings.forEach(rating => {
            const value = rating.querySelector('.instructor-full-card__rating-value');
            if (!value) return;

            const ratingNum = parseFloat(value.textContent);

            // Add color coding based on rating value
            if (ratingNum >= 4.9) {
                rating.style.border = '2px solid var(--color-emerald)';
            } else if (ratingNum >= 4.8) {
                rating.style.border = '2px solid var(--color-amber)';
            } else {
                rating.style.border = '2px solid var(--color-ocean)';
            }
        });
    }

    /* ============================================ */
    /* LAZY LOAD IMAGES                             */
    /* ============================================ */

    /**
     * Initialize lazy loading for instructor images
     */
    function initLazyImages() {
        const images = document.querySelectorAll('.instructor-full-card__image');

        if ('loading' in HTMLImageElement.prototype) {
            // Browser supports native lazy loading
            images.forEach(img => {
                img.loading = 'lazy';
            });
        } else {
            // Fallback for browsers without native lazy loading
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('is-loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    }

    /* ============================================ */
    /* PERFORMANCE: CLEANUP ON VISIBILITY CHANGE    */
    /* ============================================ */

    /**
     * Pause animations when tab is not visible
     */
    function initVisibilityHandling() {
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                document.body.classList.add('page-hidden');
            } else {
                document.body.classList.remove('page-hidden');
            }
        });
    }

    /* ============================================ */
    /* INITIALIZATION                               */
    /* ============================================ */

    /**
     * Cache DOM elements
     */
    function cacheDOM() {
        DOM.instructorCards = document.querySelectorAll('.instructor-full-card');
        DOM.heroStats = document.querySelector('.page-hero__stats');
        DOM.ratingValues = document.querySelectorAll('.instructor-full-card__rating-value');
        DOM.ctaSection = document.querySelector('.section--cta-instructor');
        DOM.pageHero = document.querySelector('.page-hero');
    }

    /**
     * Initialize all modules
     */
    function init() {
        // Cache DOM references
        cacheDOM();

        // Initialize all features
        initScrollAnimations();
        initHeroStatsAnimation();
        initCardInteractions();
        initSocialLinks();
        initSkillTags();
        initSmoothScroll();
        initHeaderScroll();
        initCtaAnimation();
        initRatingBadges();
        initLazyImages();
        initVisibilityHandling();

        // Log initialization (remove in production)
        console.log('Instructors page initialized:', {
            cards: DOM.instructorCards.length,
            ratings: DOM.ratingValues.length,
            reducedMotion: prefersReducedMotion()
        });
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
