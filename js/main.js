/**
 * TravelVista - Travel Agency Landing Page
 * main.js - Core functionality and interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    // ===============================================
    // Mobile Menu Toggle
    // ===============================================
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // ===============================================
    // Hero Section Animations
    // ===============================================
    setTimeout(() => {
        const heroTitle = document.getElementById('hero-title');
        if (heroTitle) heroTitle.classList.remove('opacity-0', 'translate-y-10');
    }, 300);
    
    setTimeout(() => {
        const heroSubtitle = document.getElementById('hero-subtitle');
        if (heroSubtitle) heroSubtitle.classList.remove('opacity-0', 'translate-y-10');
    }, 600);
    
    setTimeout(() => {
        const heroButtons = document.getElementById('hero-buttons');
        if (heroButtons) heroButtons.classList.remove('opacity-0', 'translate-y-10');
    }, 900);

    // ===============================================
    // Smooth Scrolling for Anchor Links
    // ===============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===============================================
    // Scroll Animation for Elements
    // ===============================================
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animated');
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run on initial load

    // ===============================================
    // Gallery Filtering and Lightbox
    // ===============================================
    // Gallery filtering
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            document.querySelector('.gallery-filter-btn.active').classList.remove('active');
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Lightbox functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const zoomButtons = document.querySelectorAll('.gallery-zoom-btn');
    
    let currentImageIndex = 0;
    const galleryImages = [];
    
    // Collect all gallery images
    zoomButtons.forEach((btn, index) => {
        const imgSrc = btn.getAttribute('data-src');
        galleryImages.push(imgSrc);
        
        btn.addEventListener('click', () => {
            openLightbox(index);
        });
    });
    
    function openLightbox(index) {
        currentImageIndex = index;
        lightboxImg.src = galleryImages[index];
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.add('hidden');
            document.body.style.overflow = ''; // Re-enable scrolling
        });
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
            lightboxImg.src = galleryImages[currentImageIndex];
        });
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
            lightboxImg.src = galleryImages[currentImageIndex];
        });
    }
    
    // Close lightbox with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && !lightbox.classList.contains('hidden')) {
            lightbox.classList.add('hidden');
            document.body.style.overflow = '';
        }
    });

    // ===============================================
    // Testimonial Slider
    // ===============================================
    const track = document.getElementById('testimonial-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('testimonial-dots');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    
    if (track && slides.length > 0 && dotsContainer && prevBtn && nextBtn) {
        let currentIndex = 0;
        let slideWidth = slides[0].clientWidth;
        const slidesToShow = window.innerWidth >= 1024 ? 3 : 1; // Show 3 on large screens, 1 on small
        
        // Create dots
        slides.forEach((_, index) => {
            if (index % slidesToShow === 0) {
                const dot = document.createElement('button');
                dot.classList.add('testimonial-dot', 'w-3', 'h-3', 'rounded-full', 'bg-gray-300', 'hover:bg-primary', 'transition');
                
                if (index === 0) {
                    dot.classList.add('bg-primary');
                }
                
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
                
                dotsContainer.appendChild(dot);
            }
        });
        
        const dots = document.querySelectorAll('.testimonial-dot');
        
        // Update dots active state
        function updateDots() {
            dots.forEach((dot, index) => {
                dot.classList.remove('bg-primary');
                if (index === Math.floor(currentIndex / slidesToShow)) {
                    dot.classList.add('bg-primary');
                }
            });
        }
        
        // Go to specific slide
        function goToSlide(index) {
            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            updateDots();
        }
        
        // Next slide
        nextBtn.addEventListener('click', () => {
            if (currentIndex < slides.length - slidesToShow) {
                currentIndex += slidesToShow;
                track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
                updateDots();
            }
        });
        
        // Previous slide
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex -= slidesToShow;
                track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
                updateDots();
            }
        });
        
        // Adjust on window resize
        window.addEventListener('resize', () => {
            slideWidth = slides[0].clientWidth;
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        });
    }

    // ===============================================
    // Contact Form Validation
    // ===============================================
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate Name
            const nameInput = document.getElementById('name');
            const nameError = document.getElementById('name-error');
            
            if (nameInput.value.trim() === '') {
                nameError.classList.remove('hidden');
                nameInput.classList.add('border-red-500');
                isValid = false;
            } else {
                nameError.classList.add('hidden');
                nameInput.classList.remove('border-red-500');
            }
            
            // Validate Email
            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('email-error');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailPattern.test(emailInput.value.trim())) {
                emailError.classList.remove('hidden');
                emailInput.classList.add('border-red-500');
                isValid = false;
            } else {
                emailError.classList.add('hidden');
                emailInput.classList.remove('border-red-500');
            }
            
            // Validate Destination
            const destinationInput = document.getElementById('destination');
            const destinationError = document.getElementById('destination-error');
            
            if (destinationInput.value === '') {
                destinationError.classList.remove('hidden');
                destinationInput.classList.add('border-red-500');
                isValid = false;
            } else {
                destinationError.classList.add('hidden');
                destinationInput.classList.remove('border-red-500');
            }
            
            // Validate Message
            const messageInput = document.getElementById('message');
            const messageError = document.getElementById('message-error');
            
            if (messageInput.value.trim() === '') {
                messageError.classList.remove('hidden');
                messageInput.classList.add('border-red-500');
                isValid = false;
            } else {
                messageError.classList.add('hidden');
                messageInput.classList.remove('border-red-500');
            }
            
            // If form is valid, show success message (in a real app, you would submit to a server)
            if (isValid) {
                // Reset form
                contactForm.reset();
                
                // Show success message
                alert('Thank you for your message! Our travel experts will contact you soon.');
            }
        });
    }

    // ===============================================
    // Scroll to Top Button
    // ===============================================
    // Create scroll-to-top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.classList.add(
        'scroll-top', 'fixed', 'bottom-8', 'right-8', 
        'bg-primary', 'text-white', 'w-12', 'h-12', 
        'rounded-full', 'flex', 'items-center', 'justify-center', 
        'shadow-lg', 'opacity-0', 'invisible', 'transition', 
        'duration-300', 'hover:bg-opacity-90', 'z-20'
    );
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide scroll button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.remove('opacity-0', 'invisible');
            scrollTopBtn.classList.add('opacity-100', 'visible');
        } else {
            scrollTopBtn.classList.remove('opacity-100', 'visible');
            scrollTopBtn.classList.add('opacity-0', 'invisible');
        }
    });
    
    // Scroll to top on click
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===============================================
    // Navbar Color Change on Scroll
    // ===============================================
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 50) {
            header.classList.add('shadow-md');
            header.classList.remove('bg-transparent');
        } else {
            header.classList.remove('shadow-md');
            if (window.location.hash === '' || window.location.hash === '#hero') {
                header.classList.add('bg-transparent');
            }
        }
    });
});