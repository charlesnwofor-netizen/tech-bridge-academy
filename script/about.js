/* ============================================ */
/* TechBridge Academy - About Page JavaScript   */
/* File: about.js                               */
/* ============================================ */

/**
 * About Page Script
 * Handles animated number counters for statistics,
 * scroll-triggered animations, and intersection
 * observer-based reveals.
 */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION
    // ============================================
    const CONFIG = {
        counter: {
            duration: 2000,      // Animation duration in ms
            easing: 'easeOutExpo'  // Easing function name
        },
        observer: {
            threshold: 0.2,       // Intersection threshold
            rootMargin: '0px 0px -50px 0px'
        }
    };

    // ============================================
    // EASING FUNCTIONS
    // ============================================
    const EASING = {
        easeOutExpo: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
        easeOutQuart: (t) => 1 - Math.pow(1 - t, 4),
        easeInOutCubic: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    };

    // ============================================
    // ANIMATED NUMBER COUNTER
    // ============================================
    /**
     * Animates a number from 0 to target value.
     * @param {HTMLElement} element - The element to animate
     * @param {number} target - The target number
     * @param {string} suffix - Optional suffix (e.g., '+', '%')
     * @param {number} duration - Animation duration in ms
     */
    function animateCounter(element, target, suffix = '', duration = CONFIG.counter.duration) {
        const startTime = performance.now();
        const easingFn = EASING[CONFIG.counter.easing] || EASING.easeOutExpo;

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easingFn(progress);
            const currentValue = Math.round(easedProgress * target);

            element.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
                element.classList.add('counter--complete');
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // ============================================
    // INTERSECTION OBSERVER FOR COUNTERS
    // ============================================
    /**
     * Sets up intersection observer to trigger
     * counter animations when elements enter viewport.
     */
    function initCounterObserver() {
        const counterElements = document.querySelectorAll('.success-stat-item__number[data-target]');

        if (!counterElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counter--animated')) {
                    const target = parseInt(entry.target.dataset.target, 10);
                    const suffix = entry.target.dataset.suffix || '';

                    entry.target.classList.add('counter--animated');
                    animateCounter(entry.target, target, suffix);
                }
            });
        }, {
            threshold: CONFIG.observer.threshold,
            rootMargin: CONFIG.observer.rootMargin
        });

        counterElements.forEach(el => observer.observe(el));
    }

    // ============================================
    // SCROLL-TRIGGERED FADE-IN ANIMATIONS
    // ============================================
    /**
     * Adds fade-in animation classes to elements
     * as they scroll into view.
     */
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.story-grid, .vision-card, .value-card, .timeline-milestone, ' +
            '.why-choose-card, .leader-card, .success-stat-item'
        );

        if (!animatedElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -30px 0px'
        });

        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }

    // ============================================
    // STAGGERED ANIMATION HELPER
    // ============================================
    /**
     * Applies staggered animation delays to child elements.
     * @param {string} selector - Parent selector
     * @param {string} childSelector - Child elements to animate
     * @param {number} delayIncrement - Delay between each child
     */
    function applyStaggeredAnimation(selector, childSelector, delayIncrement = 0.1) {
        const parents = document.querySelectorAll(selector);

        parents.forEach(parent => {
            const children = parent.querySelectorAll(childSelector);
            children.forEach((child, index) => {
                child.style.animationDelay = `${index * delayIncrement}s`;
            });
        });
    }

    // ============================================
    // TIMELINE DOT PULSE ANIMATION
    // ============================================
    /**
     * Adds pulse effect to the latest timeline milestone.
     */
    function initTimelinePulse() {
        const lastDot = document.querySelector('.timeline-milestone:last-child .timeline-milestone__dot');
        if (lastDot) {
            lastDot.classList.add('timeline-milestone__dot--pulse');
        }
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    /**
     * Enables smooth scrolling for internal anchor links.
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
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    /**
     * Adds shadow to header when scrolled.
     */
    function initHeaderScroll() {
        const header = document.querySelector('.site-header');
        if (!header) return;

        let ticking = false;

        function updateHeader() {
            if (window.scrollY > 10) {
                header.classList.add('site-header--scrolled');
            } else {
                header.classList.remove('site-header--scrolled');
            }
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        });
    }

    // ============================================
    // PARALLAX EFFECT FOR HERO SHAPES
    // ============================================
    /**
     * Subtle parallax movement for hero background shapes.
     */
    function initParallax() {
        const shapes = document.querySelectorAll('.about-hero__shape');
        if (!shapes.length) return;

        let ticking = false;

        function updateParallax() {
            const scrollY = window.scrollY;
            shapes.forEach((shape, index) => {
                const speed = 0.05 + (index * 0.02);
                shape.style.transform = `translateY(${scrollY * speed}px)`;
            });
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }

    // ============================================
    // ANIMATE-IN CSS CLASS
    // ============================================
    /**
     * Adds CSS for the animate-in effect.
     */
    function addAnimateInStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }

    // ============================================
    // INITIALIZATION
    // ============================================
    /**
     * Initializes all about page functionality.
     */
    function init() {
        addAnimateInStyles();
        initCounterObserver();
        initScrollAnimations();
        initTimelinePulse();
        initSmoothScroll();
        initHeaderScroll();
        initParallax();

        // Apply staggered animations
        applyStaggeredAnimation('.vision-grid', '.vision-card', 0.15);
        applyStaggeredAnimation('.values-grid', '.value-card', 0.1);
        applyStaggeredAnimation('.why-choose-grid', '.why-choose-card', 0.15);
        applyStaggeredAnimation('.leadership-grid', '.leader-card', 0.15);
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
