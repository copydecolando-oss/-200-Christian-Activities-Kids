document.addEventListener('DOMContentLoaded', () => {

    // ===============================================
    // Scroll Animation (Fade Up)
    // ===============================================
    const fadeElements = document.querySelectorAll('.fade-up');

    if (!('IntersectionObserver' in window)) {
        fadeElements.forEach(el => el.classList.add('visible'));
    } else {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px 80px 0px',
            threshold: 0.05
        };

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => observer.observe(el));
    }

    // ===============================================
    // FAQ Accordion
    // ===============================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // If not active, open this one
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // ===============================================
    // UTM Parameters (Advanced Tracking)
    // ===============================================
    const checkoutLinks = document.querySelectorAll('a[href*="pay.hotmart.com"]');

    if (checkoutLinks.length > 0) {
        checkoutLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();

                try {
                    const targetUrl = new URL(link.href);
                    const currentParams = new URLSearchParams(window.location.search);

                    // Append all URL parameters to destination link
                    currentParams.forEach((value, key) => {
                        targetUrl.searchParams.set(key, value);
                    });

                    // Force redirect using window.location.href
                    window.location.href = targetUrl.toString();
                } catch (error) {
                    // Fallback in case of error in URL construction
                    console.error("Error in redirect:", error);
                    window.location.href = link.href;
                }
            });
        });
    }

    // ===============================================
    // Video Placeholder Click (Simulation)
    // ===============================================
    const videoPlaceholder = document.querySelector('.video-placeholder');
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', () => {
            // In production, open modal or replace with iframe
            // For demo, log action
            console.log("User clicked to play video");
            // Example: replace content with YouTube iframe
            // videoPlaceholder.innerHTML = '<iframe width="100%" height="100%" src="..." ... ></iframe>';
        });
    }

});

