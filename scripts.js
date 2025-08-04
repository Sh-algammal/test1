// scripts.js
document.addEventListener('DOMContentLoaded', () => {
    // Initial animations
    gsap.from('.profile-image', { duration: 1, x: -100, opacity: 0, ease: 'power2.out' });
    gsap.from('.profile-info', { duration: 1, x: 100, opacity: 0, ease: 'power2.out', delay: 0.5 });
    gsap.from('.social-links a', { duration: 0.5, opacity: 0, stagger: 0.2, ease: 'power1.out', delay: 1 });

    // Scroll-triggered animations
    gsap.utils.toArray('section').forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none reset'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        });
    });
});