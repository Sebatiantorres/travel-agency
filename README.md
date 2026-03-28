# TravelVista - Travel Agency Landing Page

A modern, responsive landing page for a travel agency built with HTML, Tailwind CSS, and JavaScript. This project showcases various travel destinations, provides an image gallery, customer testimonials, and a contact form.

## Project Overview

TravelVista is a portfolio project that demonstrates front-end development skills, focusing on modern design principles, responsive layouts, and interactive elements. The landing page includes:

- Responsive navigation with mobile menu
- Hero section with animated elements
- Featured destinations with hover effects
- Interactive image gallery with filtering
- Testimonial slider
- Contact form with validation
- Footer with subscription form and quick links

## Technologies Used

- HTML5
- CSS3 with Tailwind CSS
- JavaScript (ES6+)
- FontAwesome icons
- Google Fonts

## File Structure

```
travel-agency-landing/
├── index.html               # Main HTML file
├── css/
│   └── custom.css           # Custom CSS styles beyond Tailwind
├── js/
│   └── main.js              # JavaScript for interactions and animations
├── assets/
│   ├── images/              # Website images (destinations, gallery, etc.)
│   ├── icons/               # Icon assets
│   └── favicon/             # Favicon files
├── plans/                   # Project documentation
└── README.md                # This file
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Clone or download this repository
2. Open the `index.html` file in your browser to view the landing page

### Adding Images

To complete the visual experience, you need to add images to the following directories:

```
assets/images/
```

Required images:
- `hero-bg.jpg` - Hero background (1920×1080px, landscape orientation)
- `destination-1.jpg` through `destination-4.jpg` - Destination images (800×600px)
- `gallery-1.jpg` through `gallery-8.jpg` - Gallery images (square format, 600×600px)
- `testimonial-1.jpg` through `testimonial-3.jpg` - Testimonial avatars (100×100px, square)

You can find free stock images at:
- [Unsplash](https://unsplash.com/) - Search for "travel destinations"
- [Pexels](https://www.pexels.com/search/travel/)
- [Pixabay](https://pixabay.com/images/search/travel/)

## Features

### Responsive Design
- Mobile-first approach with responsive breakpoints
- Hamburger menu for mobile devices
- Flexible layouts that adapt to any screen size

### Interactive Elements
- Image gallery with category filtering
- Lightbox for enlarged image viewing
- Testimonial slider with navigation
- Form validation for contact form
- Smooth scrolling for navigation links
- Animated elements on scroll

### Customization

The landing page can be easily customized:

1. **Colors**: Modify the Tailwind configuration in the `<script>` section of `index.html` to change primary, secondary, and accent colors.

2. **Content**: Update the text and images in `index.html` to match your requirements.

3. **Styles**: Add or modify styles in `css/custom.css` for custom styling beyond Tailwind.

4. **Scripts**: Enhance functionality by editing `js/main.js`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Considerations

The landing page is optimized for performance:

- Lazy loading for images
- Minified CSS and JavaScript (in production)
- Optimized image formats and sizes
- Efficient animations using CSS transforms

## License

This project is available for personal and commercial use as part of your portfolio.

## Acknowledgments

- Tailwind CSS for the utility-first CSS framework
- Font Awesome for the icons
- Google Fonts for the typography
- Unsplash/Pexels for image placeholder suggestions