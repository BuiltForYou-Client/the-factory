/* ========================================
   THE FACTORY - Premium Bakery Website
   JavaScript - Animations & Interactivity
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ========================================
    // PRELOADER
    // ========================================
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'auto';
            initAnimations();
        }, 2000);
    });

    // Fallback: hide preloader after 4 seconds regardless
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 4000);

    // ========================================
    // NAVBAR
    // ========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar
    const handleNavbar = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavbar);

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    const handleActiveNav = () => {
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', handleActiveNav);

    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================
    const initAnimations = () => {
        const revealElements = document.querySelectorAll('[data-scroll-reveal]');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 100);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    };

    // Initialize animations immediately if preloader is already hidden
    if (preloader.classList.contains('hidden')) {
        initAnimations();
    }

    // ========================================
    // COUNTER ANIMATION
    // ========================================
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const isDecimal = target % 1 !== 0;
            const duration = 2000;
            const startTime = performance.now();
            
            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = target * easeOut;
                
                if (isDecimal) {
                    counter.textContent = current.toFixed(1);
                } else {
                    counter.textContent = Math.floor(current);
                }
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            };
            
            requestAnimationFrame(updateCounter);
        });
    };

    // Trigger counter animation when hero is visible
    const heroSection = document.querySelector('.hero');
    const heroObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            setTimeout(animateCounters, 500);
            heroObserver.unobserve(heroSection);
        }
    }, { threshold: 0.5 });

    if (heroSection) {
        heroObserver.observe(heroSection);
    }

    // ========================================
    // MENU FILTER
    // ========================================
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuItems = document.querySelectorAll('.menu-item');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const category = tab.getAttribute('data-category');
            
            // Filter items
            menuItems.forEach((item, index) => {
                const itemCategory = item.getAttribute('data-category');
                
                if (category === 'all' || itemCategory === category) {
                    item.classList.remove('hidden');
                    item.style.animation = `fadeInUp 0.4s ease forwards ${index * 0.05}s`;
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ========================================
    // REVIEWS SLIDER
    // ========================================
    const reviewsTrack = document.getElementById('reviews-track');
    const reviewPrev = document.getElementById('review-prev');
    const reviewNext = document.getElementById('review-next');
    const reviewDots = document.getElementById('review-dots');
    const reviewCards = document.querySelectorAll('.review-card');
    
    let currentReview = 0;
    let reviewsPerView = getReviewsPerView();
    const totalReviews = reviewCards.length;
    let maxReviewIndex = Math.max(0, totalReviews - reviewsPerView);
    let autoSlideInterval;

    function getReviewsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    // Create dots
    const createDots = () => {
        reviewDots.innerHTML = '';
        const dotCount = maxReviewIndex + 1;
        
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('review-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToReview(i));
            reviewDots.appendChild(dot);
        }
    };

    const updateDots = () => {
        const dots = document.querySelectorAll('.review-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentReview);
        });
    };

    const goToReview = (index) => {
        currentReview = Math.max(0, Math.min(index, maxReviewIndex));
        
        const cardWidth = reviewCards[0].offsetWidth + 24; // width + gap
        reviewsTrack.style.transform = `translateX(-${currentReview * cardWidth}px)`;
        
        updateDots();
        resetAutoSlide();
    };

    const nextReview = () => {
        goToReview(currentReview >= maxReviewIndex ? 0 : currentReview + 1);
    };

    const prevReview = () => {
        goToReview(currentReview <= 0 ? maxReviewIndex : currentReview - 1);
    };

    if (reviewNext) reviewNext.addEventListener('click', nextReview);
    if (reviewPrev) reviewPrev.addEventListener('click', prevReview);

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextReview, 5000);
    };

    createDots();
    autoSlideInterval = setInterval(nextReview, 5000);

    // Touch/Swipe support for reviews
    let touchStartX = 0;
    let touchEndX = 0;

    if (reviewsTrack) {
        reviewsTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        reviewsTrack.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextReview();
                } else {
                    prevReview();
                }
            }
        }, { passive: true });
    }

    // Handle resize
    window.addEventListener('resize', () => {
        reviewsPerView = getReviewsPerView();
        maxReviewIndex = Math.max(0, totalReviews - reviewsPerView);
        createDots();
        goToReview(Math.min(currentReview, maxReviewIndex));
    });

    // ========================================
    // RESERVATION FORM
    // ========================================
    const reservationForm = document.getElementById('reservation-form');
    
    if (reservationForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('res-date');
        const today = new Date().toISOString().split('T')[0];
        if (dateInput) dateInput.setAttribute('min', today);

        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('res-name').value,
                phone: document.getElementById('res-phone').value,
                guests: document.getElementById('res-guests').value,
                date: document.getElementById('res-date').value,
                time: document.getElementById('res-time').value,
                requests: document.getElementById('res-requests').value
            };
            
            // Validate
            if (!formData.name || !formData.phone || !formData.guests || !formData.date || !formData.time) {
                showToast('Please fill in all required fields');
                return;
            }
            
            // Phone validation
            const phoneRegex = /^[\+]?[0-9]{10,13}$/;
            if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
                showToast('Please enter a valid phone number');
                return;
            }
            
            // Success
            showToast('Reservation confirmed! We will call you shortly to confirm.');
            reservationForm.reset();
        });
    }

    // ========================================
    // TOAST NOTIFICATION
    // ========================================
    function showToast(message) {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) existingToast.remove();
        
        const toast = document.createElement('div');
        toast.classList.add('toast');
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ========================================
    // BACK TO TOP
    // ========================================
    const backToTop = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================================
    // SMOOTH SCROLL FOR ALL ANCHORS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // MENU ITEM BUTTON CLICK
    // ========================================
    document.querySelectorAll('.menu-item-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemName = this.closest('.menu-item').querySelector('.menu-item-name').textContent;
            showToast(`${itemName} added to your order!`);
            
            // Button animation
            this.style.transform = 'scale(1.3)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // ========================================
    // HERO PARTICLES (Floating Food Emojis)
    // ========================================
    const createParticles = () => {
        const container = document.getElementById('hero-particles');
        if (!container) return;
        
        const emojis = ['🍞', '🥐', '🧁', '🍰', '🍕', '🍔', '🥤', '🥖'];
        const particleCount = 15;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 20 + 15}px;
                opacity: ${Math.random() * 0.15 + 0.05};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: floatParticle ${Math.random() * 10 + 10}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
                pointer-events: none;
            `;
            particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            container.appendChild(particle);
        }
        
        // Add floating animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatParticle {
                0% { transform: translateY(0) rotate(0deg); opacity: 0; }
                10% { opacity: 0.1; }
                90% { opacity: 0.1; }
                100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    };

    createParticles();

    // ========================================
    // GALLERY LIGHTBOX EFFECT
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (!img) return;
            
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.95);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                cursor: pointer;
                animation: fadeIn 0.3s ease;
                padding: 40px;
            `;
            
            const largeImg = document.createElement('img');
            largeImg.src = img.src;
            largeImg.style.cssText = `
                max-width: 90%;
                max-height: 90vh;
                object-fit: contain;
                border-radius: 8px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            `;
            
            const closeBtn = document.createElement('button');
            closeBtn.innerHTML = '<i class="fas fa-times"></i>';
            closeBtn.style.cssText = `
                position: absolute;
                top: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                background: rgba(255, 255, 255, 0.1);
                border: none;
                border-radius: 50%;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                transition: all 0.3s;
            `;
            
            overlay.appendChild(largeImg);
            overlay.appendChild(closeBtn);
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';
            
            const closeLightbox = () => {
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.remove();
                    document.body.style.overflow = 'auto';
                }, 300);
            };
            
            overlay.addEventListener('click', closeLightbox);
            closeBtn.addEventListener('click', closeLightbox);
            
            document.addEventListener('keydown', function handler(e) {
                if (e.key === 'Escape') {
                    closeLightbox();
                    document.removeEventListener('keydown', handler);
                }
            });
        });
    });

    // ========================================
    // PARALLAX EFFECT ON HERO
    // ========================================
    const heroBg = document.querySelector('.hero-bg');
    
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    // ========================================
    // TILT EFFECT ON CARDS
    // ========================================
    const addTiltEffect = (elements) => {
        elements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    };

    addTiltEffect(document.querySelectorAll('.speciality-card'));

    // ========================================
    // CURSOR GLOW EFFECT
    // ========================================
    const createCursorGlow = () => {
        const glow = document.createElement('div');
        glow.style.cssText = `
            position: fixed;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, rgba(255, 122, 0, 0.08) 0%, transparent 70%);
            pointer-events: none;
            z-index: 1;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s;
            opacity: 0;
        `;
        document.body.appendChild(glow);
        
        document.addEventListener('mousemove', (e) => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
            glow.style.opacity = '1';
        });
        
        document.addEventListener('mouseleave', () => {
            glow.style.opacity = '0';
        });
    };

    // Only add cursor glow on desktop
    if (window.innerWidth > 768) {
        createCursorGlow();
    }

    // ========================================
    // PERFORMANCE: LAZY LOAD IMAGES
    // ========================================
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports lazy loading
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
        });
    }
});

// ========================================
// SERVICE WORKER REGISTRATION (Optional)
// ========================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you add a service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}
