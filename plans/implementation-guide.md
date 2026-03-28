# Travel Agency Landing Page - Implementation Guide

This guide provides specific technical instructions for implementing the travel agency landing page according to the project plan.

## 1. Project Setup

### Create Project Structure
```
mkdir -p css js assets/images assets/icons assets/favicon
touch index.html
touch css/custom.css
touch js/main.js
touch tailwind.config.js
```

### Initial HTML File Structure
Create a basic HTML file with the following structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Discover amazing travel destinations and book your next adventure with our travel agency">
    <title>TravelVista | Discover Your Next Adventure</title>
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Custom CSS -->
    <link rel="stylesheet" href="css/custom.css">
    
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Open+Sans:wght@300;400;600&display=swap" rel="stylesheet">
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body class="font-sans text-gray-800 bg-gray-50">
    <!-- Header/Navbar -->
    <header>
        <!-- Navbar content will go here -->
    </header>
    
    <!-- Hero Section -->
    <section id="hero">
        <!-- Hero content will go here -->
    </section>
    
    <!-- Destinations Section -->
    <section id="destinations" class="py-16">
        <!-- Destinations content will go here -->
    </section>
    
    <!-- Gallery Section -->
    <section id="gallery" class="py-16 bg-gray-100">
        <!-- Gallery content will go here -->
    </section>
    
    <!-- Testimonials Section -->
    <section id="testimonials" class="py-16">
        <!-- Testimonials content will go here -->
    </section>
    
    <!-- Contact Form Section -->
    <section id="contact" class="py-16 bg-gray-100">
        <!-- Contact form will go here -->
    </section>
    
    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-8">
        <!-- Footer content will go here -->
    </footer>
    
    <!-- JavaScript -->
    <script src="js/main.js"></script>
</body>
</html>
```

## 2. Tailwind CSS Installation and Configuration

### Option 1: Using CDN (Quick Start)
The HTML template above already includes the Tailwind CSS CDN. This is the simplest approach for a small project, but has limitations.

### Option 2: Installing via npm (Recommended for Production)

1. Initialize npm:
```bash
npm init -y
```

2. Install Tailwind CSS and dependencies:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Configure Tailwind (tailwind.config.js):
```javascript
module.exports = {
  content: ['./*.html', './js/*.js'],
  theme: {
    extend: {
      colors: {
        primary: '#0F52BA',    // Deep blue
        secondary: '#FF8C42',  // Sunset orange
        accent: '#2EC4B6',     // Teal
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
```

4. Create a CSS file (css/input.css):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom styles */
@layer components {
  .btn-primary {
    @apply bg-primary text-white font-bold py-2 px-4 rounded transition duration-300 hover:bg-opacity-90;
  }
  
  .btn-secondary {
    @apply bg-secondary text-white font-bold py-2 px-4 rounded transition duration-300 hover:bg-opacity-90;
  }
  
  .section-title {
    @apply text-3xl md:text-4xl font-heading font-bold text-primary mb-6 text-center;
  }
  
  .card {
    @apply bg-white rounded-lg overflow-hidden shadow-lg transition duration-300 hover:shadow-xl;
  }
}
```

5. Add build script to package.json:
```json
"scripts": {
  "dev": "tailwindcss -i ./css/input.css -o ./css/custom.css --watch",
  "build": "tailwindcss -i ./css/input.css -o ./css/custom.css --minify"
}
```

6. Update HTML to use the compiled CSS file instead of CDN.

## 3. Navbar Implementation

Replace the header section in your HTML with this responsive navbar:

```html
<header class="bg-white shadow-md fixed w-full z-10">
  <div class="container mx-auto px-4">
    <div class="flex justify-between items-center py-4">
      <!-- Logo -->
      <div class="flex items-center">
        <a href="#" class="text-2xl font-bold text-primary">
          <span class="text-secondary">Travel</span>Vista
        </a>
      </div>
      
      <!-- Desktop Navigation -->
      <nav class="hidden md:flex space-x-8">
        <a href="#hero" class="text-gray-600 hover:text-primary transition">Home</a>
        <a href="#destinations" class="text-gray-600 hover:text-primary transition">Destinations</a>
        <a href="#gallery" class="text-gray-600 hover:text-primary transition">Gallery</a>
        <a href="#testimonials" class="text-gray-600 hover:text-primary transition">Testimonials</a>
        <a href="#contact" class="text-gray-600 hover:text-primary transition">Contact</a>
      </nav>
      
      <!-- CTA Button -->
      <div class="hidden md:block">
        <a href="#contact" class="btn-primary">Book Now</a>
      </div>
      
      <!-- Mobile Menu Button -->
      <div class="md:hidden">
        <button id="mobile-menu-button" class="text-gray-500 hover:text-primary focus:outline-none">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <div id="mobile-menu" class="md:hidden hidden">
      <div class="py-2 space-y-2">
        <a href="#hero" class="block px-4 py-2 text-gray-600 hover:text-primary transition">Home</a>
        <a href="#destinations" class="block px-4 py-2 text-gray-600 hover:text-primary transition">Destinations</a>
        <a href="#gallery" class="block px-4 py-2 text-gray-600 hover:text-primary transition">Gallery</a>
        <a href="#testimonials" class="block px-4 py-2 text-gray-600 hover:text-primary transition">Testimonials</a>
        <a href="#contact" class="block px-4 py-2 text-gray-600 hover:text-primary transition">Contact</a>
        <a href="#contact" class="block px-4 py-3 mt-2 btn-primary">Book Now</a>
      </div>
    </div>
  </div>
</header>
```

Add this JavaScript to your main.js file to toggle the mobile menu:

```javascript
// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  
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
});

// Smooth scrolling for anchor links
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
```

## 4. Hero Section Implementation

Replace the hero section in your HTML with this engaging hero:

```html
<section id="hero" class="pt-24 md:pt-0 md:h-screen flex items-center relative overflow-hidden">
  <!-- Background Image -->
  <div class="absolute inset-0 z-0">
    <img src="assets/images/hero-bg.jpg" alt="Tropical beach destination" class="w-full h-full object-cover">
    <div class="absolute inset-0 bg-black opacity-50"></div>
  </div>
  
  <!-- Content -->
  <div class="container mx-auto px-4 relative z-1">
    <div class="text-center text-white max-w-3xl mx-auto">
      <h1 class="text-4xl md:text-6xl font-heading font-bold mb-4 transition duration-700 transform translate-y-10 opacity-0" id="hero-title">
        Discover Your Dream Destination
      </h1>
      <p class="text-xl md:text-2xl mb-8 transition duration-700 delay-300 transform translate-y-10 opacity-0" id="hero-subtitle">
        Unforgettable experiences and exotic locations await your arrival
      </p>
      <div class="flex flex-col sm:flex-row justify-center gap-4 transition duration-700 delay-500 transform translate-y-10 opacity-0" id="hero-buttons">
        <a href="#destinations" class="btn-primary text-lg py-3 px-8">Explore Destinations</a>
        <a href="#contact" class="bg-white text-primary font-bold text-lg py-3 px-8 rounded transition duration-300 hover:bg-gray-100">
          Book Now
        </a>
      </div>
    </div>
  </div>
  
  <!-- Scroll Down Indicator -->
  <div class="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
    <a href="#destinations" class="flex flex-col items-center">
      <span class="mb-2">Scroll Down</span>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
      </svg>
    </a>
  </div>
</section>
```

Add this animation code to your main.js file:

```javascript
// Hero section animations
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    document.getElementById('hero-title').classList.remove('opacity-0', 'translate-y-10');
  }, 300);
  
  setTimeout(() => {
    document.getElementById('hero-subtitle').classList.remove('opacity-0', 'translate-y-10');
  }, 600);
  
  setTimeout(() => {
    document.getElementById('hero-buttons').classList.remove('opacity-0', 'translate-y-10');
  }, 900);
});

// Animation on scroll for sections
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
document.addEventListener('DOMContentLoaded', animateOnScroll);
```

## 5. Next Steps

After implementing the above components, you'll need to:

1. Create the destinations section with card components
2. Build the image gallery with a masonry layout
3. Add testimonials section with a carousel
4. Implement the contact form with validation
5. Create the footer section
6. Add additional animations and transitions
7. Test responsiveness across devices

The next implementation guide will cover these sections in detail after the initial setup is complete.