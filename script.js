document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------
    // Fade in elements on scroll
    // ----------------------------
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOption = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOption);

    fadeElements.forEach(el => observer.observe(el));
    
    // Initial fade in for hero section, with a slight delay for aesthetic
    setTimeout(() => {
        const hero = document.getElementById('hero');
        if (hero) {
            hero.classList.add('visible');
        }
    }, 150);

    // ----------------------------
    // 3D Parallax Effect for Hero
    // ----------------------------
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            // Normalize mouse coordinates from -1 to 1 based on screen size
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            
            // Apply slight rotation based on cursor
            heroContent.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
        });
    }

    // ----------------------------
    // 3D Tilt Cards effect
    // ----------------------------
    const tiltCards = document.querySelectorAll('.tilt-card');
    
    tiltCards.forEach(card => {
        // Create shine element
        const shine = document.createElement('div');
        shine.classList.add('shine');
        card.appendChild(shine);

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            // Mouse position relative to the card
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Center of the card
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 15 degrees)
            const rotateX = ((y - centerY) / centerY) * -15; 
            const rotateY = ((x - centerX) / centerX) * 15;
            
            // Update card transform
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none';

            // Move shine effect
            shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.15) 0%, transparent 60%)`;
        });
        
        card.addEventListener('mouseleave', () => {
            // Reset transforms with transition
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
            shine.style.opacity = '0';
        });
        
        card.addEventListener('mouseenter', () => {
            shine.style.opacity = '1';
        });
    });
});
