/**
 * ============================================
 * TechBridge Academy - Navigation JavaScript
 * File: navigation.js
 * ============================================
 * 
 * This module handles all interactive behaviors
 * for the responsive navigation component:
 * 
 * 1. Mobile menu toggle (hamburger)
 * 2. Dropdown menu toggle (Courses submenu)
 * 3. Sticky header scroll shadow
 * 4. Keyboard navigation (Escape, Arrow keys)
 * 5. Click-outside-to-close behavior
 * 6. Focus trap for mobile menu
 * 
 * All functionality is progressively enhanced;
 * the navigation works without JavaScript for
 * basic link navigation.
 */

(function() {
    'use strict';

    // ============================================
    // DOM ELEMENT REFERENCES
    // ============================================
    
    /**
     * The main header element. We track scroll
     * position to add/remove the scrolled shadow.
     */
    const header = document.querySelector('.site-header');
    
    /**
     * The hamburger menu toggle button.
     * Controls the mobile navigation overlay.
     */
    const menuToggle = document.getElementById('menu-toggle');
    
    /**
     * The primary navigation container.
     * Receives the 'is-open' class when active.
     */
    const primaryNav = document.getElementById('primary-navigation');
    
    /**
     * All navigation links within the primary nav.
     * Used for focus management and keyboard nav.
     */
    const navLinks = primaryNav.querySelectorAll('.nav-link, .dropdown-link');
    
    /**
     * The Courses dropdown toggle button.
     * Controls the submenu visibility.
     */
    const dropdownToggle = document.getElementById('courses-dropdown-toggle');
    
    /**
     * The Courses dropdown submenu.
     * Receives the 'is-open' class when active.
     */
    const dropdownMenu = document.getElementById('courses-submenu');
    
    /**
     * The dropdown icon (chevron) for visual feedback.
     */
    const dropdownIcon = dropdownToggle.querySelector('.dropdown-icon');
    
    /**
     * The menu toggle label for screen readers.
     */
    const menuToggleLabel = menuToggle.querySelector('.menu-toggle__label');

    // ============================================
    // STATE TRACKING
    // ============================================
    
    /**
     * Tracks whether the mobile menu is currently open.
     * Used to prevent duplicate state changes.
     */
    let isMenuOpen = false;
    
    /**
     * Tracks whether the dropdown is currently open.
     */
    let isDropdownOpen = false;
    
    /**
     * Stores the element that had focus before the
     * mobile menu was opened. Used to restore focus
     * when the menu closes (focus management).
     */
    let lastFocusedElement = null;

    // ============================================
    // STICKY HEADER SCROLL SHADOW
    // ============================================
    
    /**
     * Adds a shadow to the header when the user
     * scrolls past a threshold. This provides
     * visual separation between the header and
     * content when scrolled.
     */
    function handleScroll() {
        const scrollThreshold = 10;
        
        if (window.scrollY > scrollThreshold) {
            header.classList.add('site-header--scrolled');
        } else {
            header.classList.remove('site-header--scrolled');
        }
    }
    
    // Use passive listener for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    
    /**
     * Opens the mobile navigation menu.
     * 
     * - Adds 'is-open' class to nav container
     * - Sets aria-expanded to true
     * - Updates screen reader label
     * - Traps focus within the menu
     * - Disables body scroll
     * - Stores reference to previously focused element
     */
    function openMobileMenu() {
        if (isMenuOpen) return;
        
        isMenuOpen = true;
        
        // Store the element that had focus before opening
        lastFocusedElement = document.activeElement;
        
        // Update ARIA state
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggleLabel.textContent = 'Close menu';
        
        // Show the navigation overlay
        primaryNav.classList.add('is-open');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
        
        // Move focus to the first nav link for accessibility
        if (navLinks.length > 0) {
            navLinks[0].focus();
        }
    }
    
    /**
     * Closes the mobile navigation menu.
     * 
     * - Removes 'is-open' class
     * - Sets aria-expanded to false
     * - Restores focus to the toggle button
     * - Re-enables body scroll
     * - Also closes any open dropdowns
     */
    function closeMobileMenu() {
        if (!isMenuOpen) return;
        
        isMenuOpen = false;
        
        // Update ARIA state
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggleLabel.textContent = 'Open menu';
        
        // Hide the navigation overlay
        primaryNav.classList.remove('is-open');
        
        // Re-enable body scroll
        document.body.style.overflow = '';
        
        // Close any open dropdown when menu closes
        closeDropdown();
        
        // Return focus to the toggle button
        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }
    
    /**
     * Toggles the mobile menu open/closed state.
     */
    function toggleMobileMenu() {
        if (isMenuOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    // ============================================
    // DROPDOWN MENU TOGGLE
    // ============================================
    
    /**
     * Opens the Courses dropdown submenu.
     * 
     * - Adds 'is-open' class to dropdown
     * - Sets aria-expanded to true
     * - On desktop, positions the dropdown
     */
    function openDropdown() {
        if (isDropdownOpen) return;
        
        isDropdownOpen = true;
        
        // Update ARIA state
        dropdownToggle.setAttribute('aria-expanded', 'true');
        
        // Show the dropdown menu
        dropdownMenu.classList.add('is-open');
    }
    
    /**
     * Closes the Courses dropdown submenu.
     */
    function closeDropdown() {
        if (!isDropdownOpen) return;
        
        isDropdownOpen = false;
        
        // Update ARIA state
        dropdownToggle.setAttribute('aria-expanded', 'false');
        
        // Hide the dropdown menu
        dropdownMenu.classList.remove('is-open');
    }
    
    /**
     * Toggles the dropdown open/closed state.
     */
    function toggleDropdown(event) {
        // Prevent the click from bubbling to document
        // (which would trigger the close-on-click-outside handler)
        event.stopPropagation();
        
        if (isDropdownOpen) {
            closeDropdown();
        } else {
            openDropdown();
        }
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================
    
    /**
     * Mobile menu toggle button click handler.
     */
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    /**
     * Dropdown toggle button click handler.
     */
    dropdownToggle.addEventListener('click', toggleDropdown);
    
    /**
     * Close dropdown when clicking outside of it.
     * This improves usability by dismissing the
     * dropdown when the user clicks elsewhere.
     */
    document.addEventListener('click', function(event) {
        // Check if the click was outside the dropdown
        const isClickInsideDropdown = dropdownToggle.contains(event.target) || 
                                       dropdownMenu.contains(event.target);
        
        if (!isClickInsideDropdown && isDropdownOpen) {
            closeDropdown();
        }
    });

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================
    
    /**
     * Handles keyboard interactions for the navigation.
     * 
     * - Escape: Closes mobile menu and dropdowns
     * - ArrowDown: Opens dropdown and moves to first item
     * - ArrowUp: Moves to last dropdown item
     * - Tab: Natural tab order (handled by browser)
     */
    document.addEventListener('keydown', function(event) {
        const key = event.key;
        
        // ESCAPE KEY: Close open menus
        if (key === 'Escape') {
            if (isMenuOpen) {
                closeMobileMenu();
                event.preventDefault();
            } else if (isDropdownOpen) {
                closeDropdown();
                dropdownToggle.focus();
                event.preventDefault();
            }
        }
        
        // ARROW DOWN: Open dropdown and focus first item
        if (key === 'ArrowDown' && document.activeElement === dropdownToggle) {
            if (!isDropdownOpen) {
                openDropdown();
            }
            const firstDropdownLink = dropdownMenu.querySelector('.dropdown-link');
            if (firstDropdownLink) {
                firstDropdownLink.focus();
                event.preventDefault();
            }
        }
    });
    
    /**
     * Handle keyboard navigation within the dropdown menu.
     * Arrow keys allow cycling through dropdown items.
     */
    dropdownMenu.addEventListener('keydown', function(event) {
        const dropdownLinks = Array.from(dropdownMenu.querySelectorAll('.dropdown-link'));
        const currentIndex = dropdownLinks.indexOf(document.activeElement);
        
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            const nextIndex = (currentIndex + 1) % dropdownLinks.length;
            dropdownLinks[nextIndex].focus();
        }
        
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            const prevIndex = (currentIndex - 1 + dropdownLinks.length) % dropdownLinks.length;
            dropdownLinks[prevIndex].focus();
        }
        
        // Tab from last item closes dropdown and moves to next nav item
        if (event.key === 'Tab' && !event.shiftKey && currentIndex === dropdownLinks.length - 1) {
            closeDropdown();
        }
    });

    // ============================================
    // FOCUS TRAP FOR MOBILE MENU
    // ============================================
    
    /**
     * When the mobile menu is open, Tab and Shift+Tab
     * should cycle focus within the menu rather than
     * moving to elements behind the overlay.
     */
    primaryNav.addEventListener('keydown', function(event) {
        if (!isMenuOpen) return;
        if (event.key !== 'Tab') return;
        
        const focusableElements = primaryNav.querySelectorAll(
            'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        // Shift + Tab on first element -> move to last element
        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        }
        
        // Tab on last element -> move to first element
        else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    });

    // ============================================
    // RESIZE HANDLER
    // ============================================
    
    /**
     * When the window is resized from mobile to desktop
     * (or vice versa), reset menu states to prevent
     * visual inconsistencies.
     */
    let resizeTimeout;
    
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        
        resizeTimeout = setTimeout(function() {
            const isDesktop = window.innerWidth >= 1024;
            
            if (isDesktop && isMenuOpen) {
                // Close mobile menu when transitioning to desktop
                closeMobileMenu();
            }
            
            if (isDesktop && isDropdownOpen) {
                // Keep dropdown open on desktop if it was open
                // (desktop dropdowns behave differently)
            } else if (!isDesktop && isDropdownOpen) {
                // Close dropdown when transitioning to mobile
                closeDropdown();
            }
        }, 150);
    });

    // ============================================
    // INITIALIZATION
    // ============================================
    
    /**
     * Initialize the navigation on DOM ready.
     * Check initial scroll position for header shadow.
     */
    function init() {
        handleScroll();
    }
    
    // Run initialization
    init();

})();