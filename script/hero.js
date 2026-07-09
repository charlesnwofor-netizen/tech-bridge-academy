/**
 * ============================================
 * TechBridge Academy - Hero Section JavaScript
 * File: hero.js
 * ============================================
 * 
 * This module enhances the hero section with:
 * 
 * 1. Staggered entrance animations for text elements
 * 2. Parallax effect on background shapes
 * 3. Intersection Observer for scroll-triggered animations
 * 4. Smooth scroll for the scroll indicator
 * 5. Header scroll shadow (shared with navigation)
 * 
 * All animations respect prefers-reduced-motion.
 */

(function() {
    'use strict';

    // ============================================
    // DOM ELEMENT REFERENCES
    // ============================================

    /**
     * The main header element for scroll shadow effect.
     */
    const header = document.querySelector('.site-header');
    
    /**
     * The hero section element.
     */
    const hero = document.querySelector('.hero');
    
    /**
     * The scroll indicator anchor link.
     */
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    /**
     * Background shapes for parallax effect.
     */
    const shapes = document.querySelectorAll('.shape');
    
    /**
     * Statistics cards for scroll-triggered animation.
     */
    const statCards = document.querySelectorAll('.stat-card');
    
    /**
     * Success highlight component.
     */
    const successHighlight = document.querySelector('.success-highlight');

    // ============================================
    // REDUCED MOTION CHECK
    // ============================================
    
    /**
     * Check if the user prefers reduced motion.
     * If true, we skip all animation effects.
     */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ============================================
    // HEADER SCROLL SHADOW
    // ============================================
    
    /**
     * Adds a shadow to the header when the user
     * scrolls past a small threshold. This provides
     * visual separation between the header and
     * the hero content.
     */
    function handleHeaderScroll() {
        const scrollThreshold = 10;
        
        if (window.scrollY > scrollThreshold) {
            header.classList.add('site-header--scrolled');
        } else {
            header.classList.remove('site-header--scrolled');
        }
    }
    
    // Use passive listener for better scroll performance
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    // ============================================
    // PARALLAX BACKGROUND SHAPES
    // ============================================
    
    /**
     * Creates a subtle parallax effect on the decorative
     * background shapes as the user scrolls. Each shape
     * moves at a slightly different rate for depth.
     * 
     * Disabled if user prefers reduced motion.
     */
    function handleParallax() {
        if (prefersReducedMotion) return;
        
        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;
        
        // Only apply parallax while hero is in view
        if (scrollY > heroHeight) return;
        
        // Apply different parallax speeds to each shape
        shapes.forEach((shape, index) => {
            const speed = 0.05 + (index * 0.02);
            const yPos = scrollY * speed;
            shape.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // Throttle parallax to animation frames for performance
    let parallaxFrame;
    window.addEventListener('scroll', function() {
        if (parallaxFrame) return;
        parallaxFrame = requestAnimationFrame(function() {
            handleParallax();
            parallaxFrame = null;
        });
    }, { passive: true });

    // ============================================
    // SCROLL INDICATOR SMOOTH SCROLL
    // ============================================
    
    /**
     * Handles smooth scrolling when the scroll
     * indicator is clicked. Uses scrollIntoView
     * with smooth behavior for modern browsers.
     */
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function(event) {
            event.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
                
                // Set focus to the target for accessibility
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus({ preventScroll: true });
            }
        });
    }

    // ============================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ============================================
    
    /**
     * Uses Intersection Observer to trigger entrance
     * animations for stat cards and success highlight
     * when they scroll into view. This ensures
     * animations only run when visible, improving
     * performance and user experience.
     */
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };
        
        const animationObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    animationObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe stat cards for scroll-triggered animation
        statCards.forEach(function(card) {
            // Initially hide cards for animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            
            animationObserver.observe(card);
        });
        
        // Observe success highlight
        if (successHighlight) {
            successHighlight.style.opacity = '0';
            successHighlight.style.transform = 'translateY(30px)';
            successHighlight.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            
            animationObserver.observe(successHighlight);
        }
    }
    
    /**
     * Add CSS class for visible state when Intersection
     * Observer triggers. This is handled via inline styles
     * above, but we also add a class for potential
     * future CSS-based animations.
     */
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        .stat-card.is-visible,
        .success-highlight.is-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleSheet);

    // ============================================
    // STAT CARD COUNTER ANIMATION
    // ============================================
    
    /**
     * Animates the numbers in stat cards from 0 to
     * their final value when scrolled into view.
     * Adds a dynamic, engaging effect to the statistics.
     */
    function animateCounter(element, target, suffix, duration) {
        const start = 0;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function: ease-out-cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    // Observe stat card numbers for counter animation
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const numberEl = entry.target.querySelector('.stat-card__number');
                    
                    if (numberEl) {
                        const text = numberEl.textContent;
                        const target = parseInt(text.replace(/\D/g, ''), 10);
                        const suffix = text.replace(/[\d]/g, '');
                        
                        if (!isNaN(target)) {
                            animateCounter(numberEl, target, suffix, 1500);
                        }
                    }
                    
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statCards.forEach(function(card) {
            counterObserver.observe(card);
        });
    }

    // ============================================
    // INITIALIZATION
    // ============================================
    
    /**
     * Initialize all hero section behaviors.
     */
    function init() {
        handleHeaderScroll();
        
        // Trigger initial parallax position
        if (!prefersReducedMotion) {
            handleParallax();
        }
    }
    
    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();