/* ===================================
   PERSONAL WEBSITE JAVASCRIPT
   Eman Rasool | Bryn Mawr College

   Features:
   - Smooth scrolling for navigation links
   - Active section highlighting in navbar
   =================================== */

// ===================================
// SMOOTH SCROLLING FOR NAVIGATION
// ===================================

/**
 * Adds smooth scrolling behavior to all anchor links that point to page sections.
 * This prevents the default "jump" behavior and creates a smooth scroll animation.
 */
document.addEventListener('DOMContentLoaded', function() {
    // Select all anchor links that start with # (internal page links)
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent the default jump behavior
            e.preventDefault();

            // Get the target section ID from the href attribute
            const targetId = this.getAttribute('href');

            // Find the target element
            const targetSection = document.querySelector(targetId);

            // Check if the target exists before scrolling
            if (targetSection) {
                // Smoothly scroll to the target section
                // The offset is handled by CSS (scroll-padding-top)
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Initialize typing animation
    initTypingAnimation();

    // Initialize scroll animations for cards
    initScrollAnimations();
});

// ===================================
// ACTIVE NAVIGATION HIGHLIGHTING
// ===================================

/**
 * Highlights the navigation link corresponding to the section currently in view.
 * This provides visual feedback to users about their current position on the page.
 */
window.addEventListener('scroll', function() {
    // Get all sections on the page
    const sections = document.querySelectorAll('section');

    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');

    // Variable to track which section is currently active
    let currentSection = '';

    // Loop through each section to find which one is currently in view
    sections.forEach(section => {
        // Get the section's position relative to the top of the page
        const sectionTop = section.offsetTop;

        // Get the section's height
        const sectionHeight = section.clientHeight;

        // Check if the current scroll position is within this section
        // We subtract 100 to trigger the highlight slightly before reaching the section
        if (window.scrollY >= (sectionTop - 100)) {
            // Store the ID of the current section
            currentSection = section.getAttribute('id');
        }
    });

    // Update the active class on navigation links
    navLinks.forEach(link => {
        // Remove active class from all links
        link.classList.remove('active');

        // Get the href attribute (e.g., "#home", "#about")
        const linkTarget = link.getAttribute('href');

        // Add active class to the link that matches the current section
        if (linkTarget === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// ===================================
// OPTIONAL: SCROLL TO TOP FUNCTIONALITY
// ===================================

/**
 * Future enhancement: Add a "scroll to top" button that appears when user scrolls down.
 * Uncomment and customize the code below when you want to add this feature:
 */

/*
// Create a scroll to top button
const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '↑';
scrollTopButton.className = 'scroll-top-button';
scrollTopButton.style.display = 'none';
document.body.appendChild(scrollTopButton);

// Show/hide button based on scroll position
window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        scrollTopButton.style.display = 'block';
    } else {
        scrollTopButton.style.display = 'none';
    }
});

// Scroll to top when clicked
scrollTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add this CSS for the scroll-to-top button:
// .scroll-top-button {
//     position: fixed;
//     bottom: 2rem;
//     right: 2rem;
//     width: 50px;
//     height: 50px;
//     border-radius: 50%;
//     background-color: var(--primary-color);
//     color: white;
//     border: none;
//     font-size: 1.5rem;
//     cursor: pointer;
//     box-shadow: 0 4px 12px var(--shadow-medium);
//     transition: all 0.3s ease;
//     z-index: 999;
// }
//
// .scroll-top-button:hover {
//     background-color: var(--primary-dark);
//     transform: translateY(-4px);
// }
*/

// ===================================
// TYPING ANIMATION
// ===================================

/**
 * Creates a typing animation effect for the name in the hero section.
 */
function initTypingAnimation() {
    const textElement = document.getElementById('typing-text');
    const text = 'Eman Rasool';
    let charIndex = 0;

    function typeCharacter() {
        if (charIndex < text.length) {
            textElement.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeCharacter, 150); // Adjust typing speed here (milliseconds per character)
        }
    }

    // Start typing after a brief delay
    setTimeout(typeCharacter, 500);
}

// ===================================
// SCROLL ANIMATIONS FOR CARDS
// ===================================

/**
 * Animates cards when they scroll into view using Intersection Observer API.
 */
function initScrollAnimations() {
    // Select all cards that should animate on scroll
    const cards = document.querySelectorAll('.interest-card, .project-card');

    // Configure the Intersection Observer
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Start animation slightly before element is fully in view
    };

    // Create the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a staggered delay for multiple cards
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100); // 100ms delay between each card

                // Stop observing this element once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe each card
    cards.forEach(card => {
        card.classList.add('animate-on-scroll'); // Add initial state
        observer.observe(card);
    });
}

// ===================================
// NOTES FOR FUTURE ENHANCEMENTS
// ===================================

/**
 * When you're ready to expand this website, consider adding:
 *
 * 1. Mobile Hamburger Menu:
 *    - Add a toggle button for mobile devices
 *    - Show/hide navigation menu on small screens
 *
 * 2. Form Validation:
 *    - If you add a contact form, validate inputs before submission
 *
 * 3. Project Filters:
 *    - Filter projects by category (tech, finance, etc.)
 *
 * 4. Dark Mode Toggle:
 *    - Add a button to switch between light and dark themes
 *    - Store user preference in localStorage
 */
