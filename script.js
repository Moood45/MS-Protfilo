// ============================================
// Mohamed Samir Portfolio — Professional JS
// Features: Preloader, Custom Cursor, Typed Text,
// Magnetic Buttons, Parallax, Scroll Spy,
// Skill Tabs, Project Filter, Smooth Scroll
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    Preloader.init();
    CustomCursor.init();
    ScrollProgress.init();
    Navbar.init();
    MobileMenu.init();
    TypedEffect.init();
    ScrollAnimations.init();
    CounterAnimations.init();
    SkillBars.init();
    SkillTabs.init();
    ContactForm.init();
    BackToTop.init();
    SmoothScroll.init();
    ParallaxEffect.init();
    FloatingShapes.init();
});

// ===== 1. PRELOADER =====
const Preloader = {
    init() {
        const preloader = document.getElementById('preloader');
        if (!preloader) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('loaded');
                document.body.style.overflow = '';
                // Trigger hero animations after preloader
                setTimeout(() => {
                    document.querySelectorAll('.hero .fade-in').forEach((el, i) => {
                        setTimeout(() => el.classList.add('visible'), i * 150);
                    });
                }, 300);
            }, 2200);
        });

        // Fallback
        setTimeout(() => {
            preloader.classList.add('loaded');
            document.body.style.overflow = '';
        }, 4000);

        document.body.style.overflow = 'hidden';
    }
};

// ===== 2. CUSTOM CURSOR =====
const CustomCursor = {
    init() {
        if (window.innerWidth < 768) return;

        const cursor = document.getElementById('customCursor');
        const follower = document.getElementById('cursorFollower');
        if (!cursor || !follower) return;

        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX - 4 + 'px';
            cursor.style.top = mouseY - 4 + 'px';
        });

        const animateFollower = () => {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            follower.style.left = followerX - 17.5 + 'px';
            follower.style.top = followerY - 17.5 + 'px';
            requestAnimationFrame(animateFollower);
        };
        animateFollower();

        // Hover effect on interactive elements
        const hoverTargets = document.querySelectorAll('a, button, .service-card, .project-card, .skill-card, input, textarea');
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
            el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
        });
    }
};

// ===== 3. SCROLL PROGRESS BAR =====
const ScrollProgress = {
    init() {
        const progressBar = document.getElementById('scrollProgress');
        if (!progressBar) return;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }
};

// ===== 4. NAVBAR =====
const Navbar = {
    init() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
};

// ===== 5. MOBILE MENU =====
const MobileMenu = {
    init() {
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        if (!hamburger || !mobileMenu) return;

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
};

// ===== 6. TYPED TEXT EFFECT =====
const TypedEffect = {
    init() {
        const typedEl = document.getElementById('typedText');
        if (!typedEl) return;

        const phrases = [
            'Graphic Designer',
            'UI/UX Designer',
            'Brand Identity Specialist',
            'Creative Problem Solver',
            'Visual Storyteller'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        const type = () => {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typingSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 300;
            }

            setTimeout(type, typingSpeed);
        };

        setTimeout(type, 2500);
    }
};

// ===== 7. SCROLL ANIMATIONS =====
const ScrollAnimations = {
    init() {
        const fadeElements = document.querySelectorAll('.fade-in');
        if (!fadeElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(el => observer.observe(el));
    }
};

// ===== 8. COUNTER ANIMATIONS =====
const CounterAnimations = {
    init() {
        const counters = document.querySelectorAll('[data-target]');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000;
                    const startTime = performance.now();

                    const updateCounter = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        counter.textContent = Math.floor(eased * target);

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };

                    requestAnimationFrame(updateCounter);
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }
};

// ===== 9. SKILL BARS ANIMATION =====
const SkillBars = {
    init() {
        const skillFills = document.querySelectorAll('.skill-level-fill');
        if (!skillFills.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fill = entry.target;
                    const width = fill.getAttribute('data-width');

                    setTimeout(() => {
                        fill.style.width = width + '%';
                    }, 200);

                    observer.unobserve(fill);
                }
            });
        }, { threshold: 0.5 });

        skillFills.forEach(fill => observer.observe(fill));
    }
};

// ===== 10. SKILL TABS =====
const SkillTabs = {
    init() {
        const tabs = document.querySelectorAll('.skill-tab');
        const panels = document.querySelectorAll('.skills-panel');
        if (!tabs.length || !panels.length) return;

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetPanel = tab.getAttribute('data-tab');

                // Remove active from all tabs
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Hide all panels, show target
                panels.forEach(panel => panel.classList.remove('active'));
                const targetPanelEl = document.getElementById('panel-' + targetPanel);
                if (targetPanelEl) {
                    targetPanelEl.classList.add('active');

                    // Re-trigger skill bar animations for new panel
                    const newFills = targetPanelEl.querySelectorAll('.skill-level-fill');
                    newFills.forEach(fill => {
                        fill.style.width = '0%';
                        setTimeout(() => {
                            fill.style.width = fill.getAttribute('data-width') + '%';
                        }, 100);
                    });
                }
            });
        });
    }
};

// ===== 12. CONTACT FORM =====
const ContactForm = {
    init() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            const btn = form.querySelector('.form-submit');
            const originalHTML = btn.innerHTML;

            // Loading state
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
            btn.disabled = true;

            // Send via FormSubmit AJAX
            fetch('https://formsubmit.co/ajax/modyjob500@gmail.com', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(data => {
                btn.innerHTML = '<i class="fas fa-check"></i> <span>Message Sent!</span>';
                btn.style.background = 'linear-gradient(135deg, #00ff99, #00cc7a)';

                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    btn.style.background = '';
                    form.reset();
                }, 3000);
            })
            .catch(error => {
                console.error('Error:', error);
                btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> <span>Failed. Try again.</span>';
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                }, 3000);
            });
        });
    }
};

// ===== 13. BACK TO TOP =====
const BackToTop = {
    init() {
        const btn = document.getElementById('backToTop');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 600) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
};

// ===== 14. SMOOTH SCROLL =====
const SmoothScroll = {
    init() {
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
    }
};

// ===== 15. PARALLAX EFFECT =====
const ParallaxEffect = {
    init() {
        if (window.innerWidth < 768) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            // Hero image parallax
            const heroPhoto = document.getElementById('heroPhoto');
            if (heroPhoto && scrolled < window.innerHeight) {
                heroPhoto.style.transform = `translateY(${scrolled * 0.1}px)`;
            }

            // Hero background gradient parallax
            const heroGradient = document.querySelector('.hero-bg-gradient');
            if (heroGradient && scrolled < window.innerHeight) {
                heroGradient.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    }
};

// ===== 16. FLOATING SHAPES =====
const FloatingShapes = {
    init() {
        const container = document.getElementById('floatingShapes');
        if (!container) return;

        const shapeCount = window.innerWidth < 768 ? 5 : 10;

        for (let i = 0; i < shapeCount; i++) {
            const shape = document.createElement('div');
            shape.classList.add('floating-shape');

            const size = Math.random() * 200 + 50;
            shape.style.width = size + 'px';
            shape.style.height = size + 'px';
            shape.style.left = Math.random() * 100 + '%';
            shape.style.top = Math.random() * 100 + '%';
            shape.style.animationDuration = (Math.random() * 20 + 15) + 's';
            shape.style.animationDelay = (Math.random() * 10) + 's';

            container.appendChild(shape);
        }
    }
};

// ===== 17. SCROLL SPY (Active Nav Link) =====
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a:not(.nav-cta)');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== 18. MAGNETIC BUTTON EFFECT =====
if (window.innerWidth > 768) {
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// ===== 19. TILT EFFECT ON CARDS =====
if (window.innerWidth > 768) {
    document.querySelectorAll('.service-card, .project-card, .education-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 25;
            const rotateY = (centerX - x) / 25;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ===== 20. DESIGNS GALLERY - Filter & Lightbox =====
const DesignGallery = {
    init() {
        this.designs = [];
        this.currentIndex = 0;
        this.loadDesigns();
        this.initFilters();
    },

    loadDesigns() {
        const designItems = document.querySelectorAll('.design-item');
        designItems.forEach((item, index) => {
            const img = item.querySelector('img');
            const title = item.querySelector('.design-info h4');
            const category = item.querySelector('.design-category-tag');
            
            this.designs.push({
                index: index,
                src: img.src,
                alt: img.alt,
                title: title ? title.textContent : '',
                category: category ? category.textContent : ''
            });
        });
    },

    initFilters() {
        const filterBtns = document.querySelectorAll('.design-filter-btn');
        if (!filterBtns.length) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');

                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter designs
                const designItems = document.querySelectorAll('.design-item');
                designItems.forEach((item, index) => {
                    const category = item.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        item.style.animation = 'none';
                        setTimeout(() => {
                            item.style.animation = `designSlideIn 0.6s ease ${index * 0.05}s forwards`;
                        }, 50);
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    }
};

// Lightbox Functions - Global scope
let currentLightboxIndex = 0;

function openDesignLightbox(index) {
    event.stopPropagation();
    const lightbox = document.getElementById('designLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');

    const design = DesignGallery.designs[index];
    if (!design) return;

    currentLightboxIndex = index;
    lightboxImage.src = design.src;
    lightboxImage.alt = design.alt;
    lightboxTitle.textContent = design.title;
    lightboxCategory.textContent = design.category;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDesignLightbox() {
    const lightbox = document.getElementById('designLightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    event.stopPropagation();
    let newIndex = currentLightboxIndex + direction;

    // Loop around
    if (newIndex < 0) {
        newIndex = DesignGallery.designs.length - 1;
    } else if (newIndex >= DesignGallery.designs.length) {
        newIndex = 0;
    }

    openDesignLightbox(newIndex);
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('designLightbox');
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
        closeDesignLightbox();
    } else if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
    } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
    }
});

// Initialize Design Gallery
document.addEventListener('DOMContentLoaded', () => {
    DesignGallery.init();
});

// ===== 21. TILT EFFECT ON DESIGN CARDS =====
if (window.innerWidth > 768) {
    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.design-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    });
}

// ===== 22. UI/UX SHOWCASE CAROUSEL (SWIPER) =====
const UiShowcase = {
    init() {
        const swiperContainer = document.querySelector('.ui-showcase-slider');
        if (!swiperContainer) return;

        // Initialize Swiper with 3D Coverflow or a sleek modern slide
        const swiper = new Swiper('.ui-showcase-slider', {
            effect: 'coverflow',
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: 'auto',
            loop: true,
            speed: 800,
            coverflowEffect: {
                rotate: 0,
                stretch: 0,
                depth: 150,
                modifier: 1.5,
                slideShadows: false,
            },
            autoplay: {
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            keyboard: {
                enabled: true,
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    UiShowcase.init();
});
