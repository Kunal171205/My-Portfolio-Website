// Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
const links = document.querySelectorAll('a, .hover-trigger');

document.addEventListener('mousemove', (e) => {
    // Check if cursor is hidden (scrolled out of view or mobile) is handled by CSS display: none
    if (window.innerWidth > 768) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Slight delay for follower
        setTimeout(() => {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }, 50);
    }
});

// Hover effects for cursor
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
        if (link.getAttribute('data-cursor-text')) {
            // Optional: You could add text inside the cursor here
            // cursor.innerText = link.getAttribute('data-cursor-text');
        }
    });
    
    link.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
        // cursor.innerText = '';
    });
});

// Smooth Scroll for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Select elements to animate
const animatedElements = document.querySelectorAll('.project-card, .about-text, .skills-list, .contact-text, .section-title');

// Apply initial styles and observe
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});
