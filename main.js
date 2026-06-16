// Navigation & Scroll Logic
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // Simple Router (Hash-based)
    const handleRoute = () => {
        const hash = window.location.hash || '#home';
        const sections = document.querySelectorAll('.page-section');
        
        sections.forEach(section => {
            if (`#${section.id}` === hash) {
                section.style.display = 'block';
                // Trigger animations for the newly shown section
                section.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
            } else {
                section.style.display = 'none';
            }
        });

        // Smooth scroll to top when changing "pages"
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleRoute);
    handleRoute(); // Initial load

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(10, 25, 47, 0.95)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.03)';
        }
    });
});
