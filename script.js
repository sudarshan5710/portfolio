// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active') && 
        !e.target.closest('.nav-menu') && 
        !e.target.closest('.hamburger')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Typing effect function
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    
    typing();
}

// Initialize animations with typing effect
function initAnimations() {
    // Typing effect for profession
    const typingText = document.getElementById('typing-text');
    if (typingText) {
        setTimeout(() => {
            typeWriter(typingText, 'Full Stack Developer', 80);
        }, 1000);
    }
    
    // Animate home section
    const mainTitle = document.querySelector('.main-title');
    const heroButtons = document.querySelectorAll('.cta-button');
    
    if (mainTitle) {
        mainTitle.style.opacity = '0';
        mainTitle.style.transform = 'translateX(-30px)';
        setTimeout(() => {
            mainTitle.style.transition = 'all 0.8s ease';
            mainTitle.style.opacity = '1';
            mainTitle.style.transform = 'translateX(0)';
        }, 300);
    }
    
    heroButtons.forEach((button, index) => {
        button.style.opacity = '0';
        button.style.transform = 'translateY(20px)';
        setTimeout(() => {
            button.style.transition = 'all 0.6s ease';
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, 2000 + (index * 200));
    });

    // REMOVED: Old flip cards animation
    // Animate 3D cards with staggered delay
    const projectCards3D = document.querySelectorAll('.project-card-3d');
    projectCards3D.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px) scale(0.9)';
        card.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, 1500 + (index * 200));
    });

    // Observe other elements for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const detailItems = document.querySelectorAll('.detail-item');
    const statCards = document.querySelectorAll('.stat-card');
    const contactMethods = document.querySelectorAll('.contact-method');
    
    [...detailItems, ...statCards, ...contactMethods].forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        if (name && email && subject && message) {
            const button = this.querySelector('button[type="submit"]');
            const originalText = button.innerHTML;
            
            button.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            button.style.background = '#4CAF50';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
                this.reset();
            }, 3000);
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        }
    }
});

// Horizontal Scroll for About Section with Red Dot Navigation
function initAboutSlider() {
    const aboutScroll = document.querySelector('.about-horizontal-scroll');
    const slides = document.querySelectorAll('.about-slide');
    const redDots = document.querySelectorAll('.red-dot');
    
    if (!aboutScroll) return;

    let currentSlide = 0;
    const totalSlides = slides.length;

    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        aboutScroll.style.transform = `translateX(-${currentSlide * 100}vw)`;
        
        // Update active states for all red dots across all slides
        document.querySelectorAll('.red-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // Update slide active states
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
    }

    // Red dot navigation
    redDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentSlide > 0) {
            goToSlide(currentSlide - 1);
        } else if (e.key === 'ArrowRight' && currentSlide < totalSlides - 1) {
            goToSlide(currentSlide + 1);
        }
    });

    // Swipe support for mobile
    let startX = 0;
    let endX = 0;

    aboutScroll.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });

    aboutScroll.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0 && currentSlide < totalSlides - 1) {
                // Swipe left - next slide
                goToSlide(currentSlide + 1);
            } else if (diff < 0 && currentSlide > 0) {
                // Swipe right - previous slide
                goToSlide(currentSlide - 1);
            }
        }
    }

    // Moving Cursor for About Page Only
    function initMovingCursor() {
        const movingCursor = document.querySelector('.moving-cursor');
        if (!movingCursor) return;
        
        document.addEventListener('mousemove', (e) => {
            movingCursor.style.left = e.clientX + 'px';
            movingCursor.style.top = e.clientY + 'px';
        });

        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            aboutSection.addEventListener('mouseleave', () => {
                movingCursor.style.opacity = '0';
            });

            aboutSection.addEventListener('mouseenter', () => {
                movingCursor.style.opacity = '1';
            });
        }
    }

    initMovingCursor();
}

// REMOVED: Old flip card click functionality
// ADDED: 3D Cards Navigation
function init3DCards() {
    const cards = document.querySelectorAll('.project-card-3d');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');
    
    if (!cards.length) return;
    
    let currentCard = 3; // Start with center card
    
    function updateCards() {
        cards.forEach((card, index) => {
            const cardNumber = parseInt(card.getAttribute('data-card'));
            
            // Remove active class from all
            card.classList.remove('active');
            
            // Update positions based on current card
            if (cardNumber === currentCard) {
                card.classList.add('active');
                card.style.transform = 'translateX(0) rotateY(0deg) scale(1)';
                card.style.zIndex = '5';
                card.style.opacity = '1';
            } else if (cardNumber === currentCard - 1) {
                card.style.transform = 'translateX(-120px) rotateY(8deg) scale(0.95)';
                card.style.zIndex = '2';
                card.style.opacity = '0.8';
            } else if (cardNumber === currentCard - 2) {
                card.style.transform = 'translateX(-350px) rotateY(15deg) scale(0.9)';
                card.style.zIndex = '1';
                card.style.opacity = '0.7';
            } else if (cardNumber === currentCard + 1) {
                card.style.transform = 'translateX(120px) rotateY(-8deg) scale(0.95)';
                card.style.zIndex = '2';
                card.style.opacity = '0.8';
            } else if (cardNumber === currentCard + 2) {
                card.style.transform = 'translateX(350px) rotateY(-15deg) scale(0.9)';
                card.style.zIndex = '1';
                card.style.opacity = '0.7';
            } else {
                card.style.opacity = '0';
            }
        });
        
        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', (index + 1) === currentCard);
        });
        
        // Update button states
        if (prevBtn) prevBtn.disabled = currentCard === 1;
        if (nextBtn) nextBtn.disabled = currentCard === cards.length;
    }
    
    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentCard > 1) {
                currentCard--;
                updateCards();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentCard < cards.length) {
                currentCard++;
                updateCards();
            }
        });
    }
    
    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentCard = index + 1;
            updateCards();
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentCard > 1) {
            currentCard--;
            updateCards();
        } else if (e.key === 'ArrowRight' && currentCard < cards.length) {
            currentCard++;
            updateCards();
        }
    });
    
    // Initialize
    updateCards();
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Page transition
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Initialize all functions
    initAnimations();
    initAboutSlider();
    init3DCards(); // ADDED: Initialize 3D cards
});