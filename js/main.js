/**
 * Jardins Íntegra - Main JavaScript
 * Handles navigation, smooth scrolling, animations, and mobile interactions
 */

(function() {
    'use strict';

    // DOM Elements
    const header = document.querySelector('.header');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const heroImage = document.querySelector('.hero-image img');
    const serviceCards = document.querySelectorAll('.service-card');
    const contactForm = document.querySelector('.contact-form');

    // Initialize when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initSmoothScroll();
        initScrollSpy();
        initAnimations();
        initMobileMenu();
        initLazyLoading();
        // Formulário estático: sem JS de validação/enviar
    });

    /**
     * Navigation Functions
     */
    function initNavigation() {
        // Add scroll effect to header
        window.addEventListener('scroll', throttle(function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, 100));

        // Add active class to current navigation link
        window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
    }

    /**
     * Smooth Scrolling
     */
    function initSmoothScroll() {
        // Smooth scroll for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId.startsWith('#')) {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        smoothScrollTo(targetElement);
                        
                        // Close mobile menu if open
                        if (navMenu.classList.contains('active')) {
                            closeMobileMenu();
                        }
                    }
                }
            });
        });

        // Smooth scroll for CTA buttons
        const ctaButtons = document.querySelectorAll('[data-scroll-target]');
        ctaButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('data-scroll-target');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    smoothScrollTo(targetElement);
                }
            });
        });
    }

    /**
     * Smooth Scroll Implementation
     */
    function smoothScrollTo(element) {
        const headerHeight = header.offsetHeight;
        const targetPosition = element.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }

    /**
     * Scroll Spy - Update active navigation link
     */
    function initScrollSpy() {
        updateActiveNavLink();
    }

    function updateActiveNavLink() {
        const scrollY = window.pageYOffset;
        const headerHeight = header.offsetHeight;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }

    /**
     * Mobile Menu Functions
     */
    function initMobileMenu() {
        if (!navToggle || !navMenu) return;

        navToggle.addEventListener('click', toggleMobileMenu);
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }

    function toggleMobileMenu() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Accessibility
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
    }

    function closeMobileMenu() {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.classList.remove('menu-open');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    /**
     * Animations and Interactions
     */
    function initAnimations() {
        // Animate service cards on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        serviceCards.forEach(card => {
            observer.observe(card);
        });

        // Animate hero image
        if (heroImage) {
            heroImage.addEventListener('load', function() {
                this.classList.add('loaded');
            });
        }

        // Add hover effects to service cards
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.classList.add('hovered');
            });

            card.addEventListener('mouseleave', function() {
                this.classList.remove('hovered');
            });
        });
    }

    /**
     * Lazy Loading for Images
     */
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => {
                imageObserver.observe(img);
            });
        } else {
            // Fallback for browsers without IntersectionObserver
            lazyImages.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            });
        }
    }


    /**
     * Utility Functions
     */
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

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
     * Performance Monitoring
     */
    function initPerformanceMonitoring() {
        // Monitor Core Web Vitals
        if ('web-vitals' in window) {
            getCLS(console.log);
            getFID(console.log);
            getLCP(console.log);
        }

        // Monitor page load time
        window.addEventListener('load', function() {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page load time: ${loadTime}ms`);
            
            // Send to analytics if available
            if (typeof gtag !== 'undefined') {
                gtag('event', 'page_load_time', {
                    'load_time': loadTime
                });
            }
        });
    }

    // Initialize performance monitoring
    initPerformanceMonitoring();

    /**
     * Accessibility Improvements
     */
    function initAccessibility() {
        // Add skip to content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.className = 'skip-link';
        skipLink.textContent = 'Pular para o conteúdo principal';
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Add focus management
        navLinks.forEach(link => {
            link.addEventListener('focus', function() {
                this.classList.add('focused');
            });
            
            link.addEventListener('blur', function() {
                this.classList.remove('focused');
            });
        });
    }

    initAccessibility();

})();