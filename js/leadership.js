if ('IntersectionObserver' in window) {
    const directorCopy = document.querySelector('.director-copy');
    if (directorCopy) {
        // Keep the floating WhatsApp button clear of the biography on narrow screens.
        const observer = new IntersectionObserver(([entry]) => {
            document.body.classList.toggle('reading-profile', entry.isIntersecting);
        });
        observer.observe(directorCopy);
    }
}
