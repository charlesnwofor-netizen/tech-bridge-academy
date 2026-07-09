/* ============================================ */
/* TechBridge Academy - Events Page JavaScript  */
/* File: events.js                                */
/* ============================================ */

/**
 * Events Page Script
 * Handles calendar navigation, scroll-triggered animations,
 * card interactions, form validation, and accessibility
 * enhancements for the events page.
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
        // Calendar settings
        calendar: {
            currentMonth: 6, // July (0-indexed)
            currentYear: 2026
        },
        // Smooth scroll settings
        scroll: {
            duration: 800,
            easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
        }
    };

    /* ============================================ */
    /* DOM ELEMENTS                                 */
    /* ============================================ */
    const DOM = {
        calendarMonthLabel: null,
        calendarNavPrev: null,
        calendarNavNext: null,
        calendarGrid: null,
        eventCards: null,
        categoryGroups: null,
        galleryItems: null,
        ctaForm: null,
        ctaEmailInput: null,
        header: null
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
     * Format month name from index
     * @param {number} monthIndex - 0-11
     * @returns {string}
     */
    function getMonthName(monthIndex) {
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        return months[monthIndex] || 'January';
    }

    /**
     * Get number of days in a month
     * @param {number} year
     * @param {number} month - 0-11
     * @returns {number}
     */
    function getDaysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }

    /**
     * Get the day of week for the first day of a month
     * @param {number} year
     * @param {number} month - 0-11
     * @returns {number} 0-6 (Sunday-Saturday)
     */
    function getFirstDayOfMonth(year, month) {
        return new Date(year, month, 1).getDay();
    }

    /* ============================================ */
    /* CALENDAR FUNCTIONALITY                       */
    /* ============================================ */

    /**
     * Event data for the calendar
     * Maps date strings (YYYY-MM-DD) to event info
     */
    const calendarEvents = {
        '2026-07-06': { title: 'UX Design Sprint', category: 'workshop' },
        '2026-07-15': { title: 'AI & Machine Learning Workshop', category: 'workshop' },
        '2026-07-21': { title: 'Tech Career Fair 2026', category: 'conf' },
        '2026-07-22': { title: 'Tech Career Fair 2026', category: 'conf' },
        '2026-07-25': { title: 'Summer Hackathon 2026', category: 'hackathon' },
        '2026-07-26': { title: 'Summer Hackathon 2026', category: 'hackathon' },
        '2026-07-27': { title: 'Summer Hackathon 2026', category: 'hackathon' },
        '2026-08-01': { title: 'Full-Stack Intensive Bootcamp', category: 'bootcamp' },
        '2026-08-08': { title: 'Advanced React Patterns', category: 'workshop' },
        '2026-08-15': { title: 'Women in Tech Hackathon', category: 'hackathon' },
        '2026-09-05': { title: 'Data Science Bootcamp', category: 'bootcamp' },
        '2026-09-18': { title: 'Future of Tech Summit', category: 'conf' },
        '2026-09-19': { title: 'Future of Tech Summit', category: 'conf' }
    };

    /**
     * Initialize calendar navigation and rendering
     */
    function initCalendar() {
        DOM.calendarMonthLabel = document.getElementById('calendar-month-label');
        DOM.calendarNavPrev = document.querySelector('.calendar-nav-btn[aria-label="Previous month"]');
        DOM.calendarNavNext = document.querySelector('.calendar-nav-btn[aria-label="Next month"]');
        DOM.calendarGrid = document.querySelector('.calendar-grid');

        if (!DOM.calendarMonthLabel || !DOM.calendarGrid) return;

        // Bind navigation buttons
        if (DOM.calendarNavPrev) {
            DOM.calendarNavPrev.addEventListener('click', () => navigateCalendar(-1));
        }
        if (DOM.calendarNavNext) {
            DOM.calendarNavNext.addEventListener('click', () => navigateCalendar(1));
        }

        // Initial render
        renderCalendar(CONFIG.calendar.currentYear, CONFIG.calendar.currentMonth);
    }

    /**
     * Navigate calendar by month offset
     * @param {number} offset - -1 for previous, 1 for next
     */
    function navigateCalendar(offset) {
        CONFIG.calendar.currentMonth += offset;

        if (CONFIG.calendar.currentMonth > 11) {
            CONFIG.calendar.currentMonth = 0;
            CONFIG.calendar.currentYear++;
        } else if (CONFIG.calendar.currentMonth < 0) {
            CONFIG.calendar.currentMonth = 11;
            CONFIG.calendar.currentYear--;
        }

        renderCalendar(CONFIG.calendar.currentYear, CONFIG.calendar.currentMonth);

        // Announce change to screen readers
        announceToScreenReader(`Showing ${getMonthName(CONFIG.calendar.currentMonth)} ${CONFIG.calendar.currentYear}`);
    }

    /**
     * Render the calendar grid for a given month/year
     * @param {number} year
     * @param {number} month - 0-11
     */
    function renderCalendar(year, month) {
        if (!DOM.calendarMonthLabel || !DOM.calendarGrid) return;

        // Update month label
        DOM.calendarMonthLabel.textContent = `${getMonthName(month)} ${year}`;

        // Get calendar data
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);

        // Clear existing day cells (keep headers)
        const dayHeaders = DOM.calendarGrid.querySelectorAll('.calendar-day-header');
        DOM.calendarGrid.innerHTML = '';
        dayHeaders.forEach(header => DOM.calendarGrid.appendChild(header));

        // Add empty cells for days before the first day
        for (let i = 0; i < firstDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-day empty';
            emptyCell.setAttribute('role', 'gridcell');
            DOM.calendarGrid.appendChild(emptyCell);
        }

        // Add day cells
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const event = calendarEvents[dateStr];

            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day';
            dayCell.setAttribute('role', 'gridcell');
            dayCell.setAttribute('tabindex', '0');

            if (event) {
                dayCell.classList.add('event-day');
                dayCell.setAttribute('aria-label', `${event.title}, ${getMonthName(month)} ${day}`);

                const dot = document.createElement('span');
                dot.className = `event-dot dot-${event.category}`;
                dot.setAttribute('aria-hidden', 'true');

                dayCell.innerHTML = `<span class="day-num">${day}</span>`;
                dayCell.appendChild(dot);

                // Add click handler for event days
                dayCell.addEventListener('click', () => {
                    scrollToEvent(event.title);
                });

                dayCell.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        scrollToEvent(event.title);
                    }
                });
            } else {
                dayCell.innerHTML = `<span class="day-num">${day}</span>`;
            }

            DOM.calendarGrid.appendChild(dayCell);
        }
    }

    /**
     * Scroll to an event card by title
     * @param {string} title
     */
    function scrollToEvent(title) {
        const cards = document.querySelectorAll('.event-card');
        cards.forEach(card => {
            const cardTitle = card.querySelector('.card-title');
            if (cardTitle && cardTitle.textContent.includes(title.split(' ')[0])) {
                card.scrollIntoView({
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                    block: 'center'
                });
                card.focus();
            }
        });
    }

    /* ============================================ */
    /* SCROLL-TRIGGERED ANIMATIONS                  */
    /* ============================================ */

    /**
     * Initialize scroll reveal animations for event cards,
     * gallery items, and section headers.
     */
    function initScrollAnimations() {
        if (prefersReducedMotion()) {
            // Show all elements immediately without animation
            DOM.eventCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'none';
            });
            DOM.galleryItems.forEach(item => {
                item.style.opacity = '1';
                item.style.transform = 'none';
            });
            return;
        }

        const observerOptions = {
            threshold: CONFIG.animation.threshold,
            rootMargin: CONFIG.animation.rootMargin
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe event cards with stagger
        DOM.eventCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.05}s`;
            observer.observe(card);
        });

        // Observe gallery items with stagger
        DOM.galleryItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;
            observer.observe(item);
        });
    }

    /* ============================================ */
    /* EVENT CARD INTERACTIONS                      */
    /* ============================================ */

    /**
     * Initialize card hover effects and keyboard navigation
     */
    function initCardInteractions() {
        DOM.eventCards.forEach(card => {
            // Make cards focusable for keyboard navigation
            card.setAttribute('tabindex', '0');

            // Handle Enter/Space key for card focus
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const registerBtn = card.querySelector('.btn-card-register');
                    if (registerBtn) {
                        registerBtn.click();
                    }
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
    /* REGISTER BUTTON HANDLING                     */
    /* ============================================ */

    /**
     * Initialize register buttons with feedback
     */
    function initRegisterButtons() {
        const registerButtons = document.querySelectorAll('.btn-card-register');

        registerButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const card = btn.closest('.event-card');
                const title = card ? card.querySelector('.card-title').textContent : 'Event';

                // Visual feedback
                const originalText = btn.textContent;
                btn.textContent = 'Registered!';
                btn.style.backgroundColor = 'var(--color-success)';
                btn.style.borderColor = 'var(--color-success)';
                btn.style.color = 'var(--color-white)';

                // Announce to screen readers
                announceToScreenReader(`Successfully registered for ${title}`);

                // Reset after delay
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                    btn.style.color = '';
                }, 2000);
            });
        });
    }

    /* ============================================ */
    /* GALLERY INTERACTIONS                         */
    /* ============================================ */

    /**
     * Initialize gallery item interactions
     */
    function initGalleryInteractions() {
        DOM.galleryItems.forEach(item => {
            item.setAttribute('tabindex', '0');

            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Could open a lightbox modal here
                    item.click();
                }
            });

            item.addEventListener('click', () => {
                const caption = item.querySelector('.gallery-overlay span');
                if (caption) {
                    announceToScreenReader(`Viewing: ${caption.textContent}`);
                }
            });
        });
    }

    /* ============================================ */
    /* CTA FORM HANDLING                            */
    /* ============================================ */

    /**
     * Initialize newsletter subscription form
     */
    function initCtaForm() {
        DOM.ctaForm = document.querySelector('.cta-form');
        DOM.ctaEmailInput = document.getElementById('email-subscribe');

        if (!DOM.ctaForm || !DOM.ctaEmailInput) return;

        DOM.ctaForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = DOM.ctaEmailInput.value.trim();

            // Basic email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                DOM.ctaEmailInput.setAttribute('aria-invalid', 'true');
                announceToScreenReader('Please enter a valid email address');
                DOM.ctaEmailInput.focus();
                return;
            }

            DOM.ctaEmailInput.setAttribute('aria-invalid', 'false');

            // Success feedback
            const submitBtn = DOM.ctaForm.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Subscribed!';
            submitBtn.disabled = true;
            submitBtn.style.backgroundColor = 'var(--color-success)';

            announceToScreenReader('Thank you for subscribing to our event newsletter!');

            // Reset form
            DOM.ctaEmailInput.value = '';

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.backgroundColor = '';
            }, 3000);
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
        DOM.header = document.querySelector('.site-header');
        if (!DOM.header) return;

        const scrollThreshold = 10;
        let lastScrollY = 0;

        const handleScroll = debounce(() => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > scrollThreshold) {
                DOM.header.classList.add('site-header--scrolled');
            } else {
                DOM.header.classList.remove('site-header--scrolled');
            }

            lastScrollY = currentScrollY;
        }, 10);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    /* ============================================ */
    /* ACCESSIBILITY: LIVE REGION ANNOUNCEMENTS       */
    /* ============================================ */

    /**
     * Announce a message to screen readers via a live region
     * @param {string} message
     */
    function announceToScreenReader(message) {
        let liveRegion = document.getElementById('events-live-region');

        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'events-live-region';
            liveRegion.setAttribute('role', 'status');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'visually-hidden';
            document.body.appendChild(liveRegion);
        }

        liveRegion.textContent = message;
    }

    /* ============================================ */
    /* KEYBOARD NAVIGATION: CALENDAR ARROW KEYS       */
    /* ============================================ */

    /**
     * Enable arrow key navigation within the calendar grid
     */
    function initCalendarKeyboardNav() {
        const calendarGrid = document.querySelector('.calendar-grid');
        if (!calendarGrid) return;

        calendarGrid.addEventListener('keydown', (e) => {
            const focusedCell = document.activeElement;
            if (!focusedCell.classList.contains('calendar-day')) return;

            const cells = Array.from(calendarGrid.querySelectorAll('.calendar-day:not(.empty)'));
            const currentIndex = cells.indexOf(focusedCell);
            const cols = 7;

            let nextIndex = -1;

            switch (e.key) {
                case 'ArrowRight':
                    nextIndex = currentIndex + 1;
                    break;
                case 'ArrowLeft':
                    nextIndex = currentIndex - 1;
                    break;
                case 'ArrowDown':
                    nextIndex = currentIndex + cols;
                    break;
                case 'ArrowUp':
                    nextIndex = currentIndex - cols;
                    break;
                case 'Home':
                    nextIndex = 0;
                    break;
                case 'End':
                    nextIndex = cells.length - 1;
                    break;
            }

            if (nextIndex >= 0 && nextIndex < cells.length) {
                e.preventDefault();
                cells[nextIndex].focus();
            }
        });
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
    /* LAZY LOAD IMAGE ENHANCEMENT                  */
    /* ============================================ */

    /**
     * Add fade-in effect when images load
     */
    function initLazyImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');

        images.forEach(img => {
            if (img.complete) {
                img.classList.add('is-loaded');
            } else {
                img.addEventListener('load', () => {
                    img.classList.add('is-loaded');
                });
                img.addEventListener('error', () => {
                    img.classList.add('is-loaded');
                    // Could add a fallback placeholder here
                });
            }
        });
    }

    /* ============================================ */
    /* CATEGORY FILTERING (Optional Enhancement)      */
    /* ============================================ */

    /**
     * Initialize category filter buttons if added later
     */
    function initCategoryFilters() {
        // This function is prepared for future filter buttons
        // that could be added to filter events by category
        const filterContainer = document.querySelector('.event-filters');
        if (!filterContainer) return;

        const filterButtons = filterContainer.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.filter;
                filterEventsByCategory(category);
            });
        });
    }

    /**
     * Filter events by category
     * @param {string} category
     */
    function filterEventsByCategory(category) {
        DOM.eventCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const shouldShow = category === 'all' || cardCategory === category;

            if (shouldShow) {
                card.style.display = '';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';

                requestAnimationFrame(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            } else {
                card.style.display = 'none';
            }
        });
    }

    /* ============================================ */
    /* CSS INJECTION FOR ANIMATIONS                 */
    /* ============================================ */

    /**
     * Inject CSS for scroll-triggered animations
     */
    function injectAnimationStyles() {
        if (prefersReducedMotion()) return;

        const style = document.createElement('style');
        style.textContent = `
            .event-card.is-visible,
            .gallery-item.is-visible {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }

            img[loading="lazy"] {
                opacity: 0;
                transition: opacity 300ms ease;
            }

            img[loading="lazy"].is-loaded {
                opacity: 1;
            }
        `;
        document.head.appendChild(style);
    }

    /* ============================================ */
    /* CACHE DOM ELEMENTS                           */
    /* ============================================ */

    /**
     * Cache DOM references for performance
     */
    function cacheDOM() {
        DOM.eventCards = document.querySelectorAll('.event-card');
        DOM.categoryGroups = document.querySelectorAll('.event-category-group');
        DOM.galleryItems = document.querySelectorAll('.gallery-item');
    }

    /* ============================================ */
    /* INITIALIZATION                               */
    /* ============================================ */

    /**
     * Initialize all events page functionality
     */
    function init() {
        // Cache DOM references
        cacheDOM();

        // Inject animation styles
        injectAnimationStyles();

        // Initialize all modules
        initCalendar();
        initCalendarKeyboardNav();
        initScrollAnimations();
        initCardInteractions();
        initRegisterButtons();
        initGalleryInteractions();
        initCtaForm();
        initSmoothScroll();
        initHeaderScroll();
        initVisibilityHandling();
        initLazyImages();
        initCategoryFilters();

        // Log initialization (remove in production)
        console.log('[TechBridge Events] All modules initialized:', {
            cards: DOM.eventCards.length,
            galleryItems: DOM.galleryItems.length,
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