/* ============================================ */
/* TechBridge Academy - Courses Page JavaScript   */
/* File: courses.js                               */
/* ============================================ */

/**
 * Courses Page Script
 * Handles category filtering, level filtering,
 * scroll animations, and FAQ accordion behavior.
 */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION
    // ============================================
    const CONFIG = {
        observer: {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        },
        animation: {
            staggerDelay: 0.1
        }
    };

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const elements = {
        categoryCards: document.querySelectorAll('.category-card'),
        filterButtons: document.querySelectorAll('.filter-btn'),
        courseCards: document.querySelectorAll('.course-detail-card'),
        noResults: document.getElementById('no-results'),
        clearFiltersBtn: document.getElementById('clear-filters'),
        faqItems: document.querySelectorAll('.faq-item'),
        header: document.querySelector('.site-header')
    };

    // ============================================
    // CATEGORY FILTERING
    // ============================================
    /**
     * Filters course cards by category.
     * @param {string} category - The category to filter by
     */
    function filterByCategory(category) {
        let visibleCount = 0;

        elements.courseCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const shouldShow = category === 'all' || cardCategory === category;

            if (shouldShow) {
                card.style.display = '';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                visibleCount++;

                // Staggered fade-in
                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, visibleCount * 80);
            } else {
                card.style.display = 'none';
                card.style.opacity = '';
                card.style.transform = '';
            }
        });

        // Show/hide no results message
        if (elements.noResults) {
            elements.noResults.hidden = visibleCount > 0;
        }
    }

    /**
     * Updates active state of category cards.
     * @param {HTMLElement} activeCard - The card to activate
     */
    function setActiveCategory(activeCard) {
        elements.categoryCards.forEach(card => {
            card.classList.remove('category-card--active');
            card.setAttribute('aria-pressed', 'false');
        });
        activeCard.classList.add('category-card--active');
        activeCard.setAttribute('aria-pressed', 'true');
    }

    // ============================================
    // LEVEL FILTERING
    // ============================================
    /**
     * Filters course cards by difficulty level.
     * @param {string} level - The level to filter by
     */
    function filterByLevel(level) {
        let visibleCount = 0;

        elements.courseCards.forEach(card => {
            const cardLevel = card.dataset.level;
            const shouldShow = level === 'all' || cardLevel === level;

            if (shouldShow) {
                card.style.display = '';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                visibleCount++;

                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, visibleCount * 80);
            } else {
                card.style.display = 'none';
                card.style.opacity = '';
                card.style.transform = '';
            }
        });

        if (elements.noResults) {
            elements.noResults.hidden = visibleCount > 0;
        }
    }

    /**
     * Updates active state of filter buttons.
     * @param {HTMLElement} activeBtn - The button to activate
     */
    function setActiveFilter(activeBtn) {
        elements.filterButtons.forEach(btn => {
            btn.classList.remove('filter-btn--active');
            btn.setAttribute('aria-pressed', 'false');
        });
        activeBtn.classList.add('filter-btn--active');
        activeBtn.setAttribute('aria-pressed', 'true');
    }

    // ============================================
    // COMBINED FILTERING
    // ============================================
    let currentCategory = 'all';
    let currentLevel = 'all';

    /**
     * Applies both category and level filters.
     */
    function applyFilters() {
        let visibleCount = 0;

        elements.courseCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const cardLevel = card.dataset.level;

            const categoryMatch = currentCategory === 'all' || cardCategory === currentCategory;
            const levelMatch = currentLevel === 'all' || cardLevel === currentLevel;
            const shouldShow = categoryMatch && levelMatch;

            if (shouldShow) {
                card.style.display = '';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                visibleCount++;

                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, visibleCount * 80);
            } else {
                card.style.display = 'none';
                card.style.opacity = '';
                card.style.transform = '';
            }
        });

        if (elements.noResults) {
            elements.noResults.hidden = visibleCount > 0;
        }
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================
    function initFilters() {
        // Category card clicks
        elements.categoryCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const filter = card.dataset.filter;
                currentCategory = filter;
                setActiveCategory(card);
                applyFilters();
            });
        });

        // Level filter button clicks
        elements.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                currentLevel = filter;
                setActiveFilter(btn);
                applyFilters();
            });
        });

        // Clear filters button
        if (elements.clearFiltersBtn) {
            elements.clearFiltersBtn.addEventListener('click', () => {
                currentCategory = 'all';
                currentLevel = 'all';

                // Reset category cards
                elements.categoryCards.forEach(card => {
                    card.classList.remove('category-card--active');
                    card.setAttribute('aria-pressed', 'false');
                });
                const allCategory = document.querySelector('[data-filter="all"].category-card');
                if (allCategory) {
                    allCategory.classList.add('category-card--active');
                    allCategory.setAttribute('aria-pressed', 'true');
                }

                // Reset filter buttons
                elements.filterButtons.forEach(btn => {
                    btn.classList.remove('filter-btn--active');
                    btn.setAttribute('aria-pressed', 'false');
                });
                const allFilter = document.querySelector('[data-filter="all"].filter-btn');
                if (allFilter) {
                    allFilter.classList.add('filter-btn--active');
                    allFilter.setAttribute('aria-pressed', 'true');
                }

                applyFilters();
            });
        }
    }

    // ============================================
    // FAQ ACCORDION
    // ============================================
    /**
     * Ensures only one FAQ item is open at a time.
     */
    function initFAQ() {
        elements.faqItems.forEach(item => {
            item.addEventListener('toggle', () => {
                if (item.open) {
                    elements.faqItems.forEach(otherItem => {
                        if (otherItem !== item && otherItem.open) {
                            otherItem.open = false;
                        }
                    });
                }
            });
        });
    }

    // ============================================
    // SCROLL-TRIGGERED ANIMATIONS
    // ============================================
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.category-card, .course-detail-card, .certification__content, .faq-item'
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
            threshold: CONFIG.observer.threshold,
            rootMargin: CONFIG.observer.rootMargin
        });

        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
            observer.observe(el);
        });
    }

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    function initHeaderScroll() {
        if (!elements.header) return;

        let ticking = false;

        function updateHeader() {
            if (window.scrollY > 10) {
                elements.header.classList.add('site-header--scrolled');
            } else {
                elements.header.classList.remove('site-header--scrolled');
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
    // SMOOTH SCROLL
    // ============================================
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
    // ANIMATE-IN CSS CLASS
    // ============================================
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
    function init() {
        addAnimateInStyles();
        initFilters();
        initFAQ();
        initScrollAnimations();
        initHeaderScroll();
        initSmoothScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
