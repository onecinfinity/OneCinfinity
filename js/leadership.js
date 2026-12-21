if ('IntersectionObserver' in window) {
    // Keep the mobile WhatsApp button clear of the profiles while they are visible.
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            const className = entry.target.matches('.people-section') ? 'reading-team' : 'reading-profile';
            document.body.classList.toggle(className, entry.isIntersecting);
        }
    });

    document.querySelectorAll('.director-copy, .people-section').forEach(section => {
        observer.observe(section);
    });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add('people-enter');
                reveal.unobserve(entry.target);
            }
        }
    }, { threshold: 0.08 });

    document.querySelectorAll('#team-title, .people-card, .people-feature > *').forEach(element => {
        reveal.observe(element);
    });
}
