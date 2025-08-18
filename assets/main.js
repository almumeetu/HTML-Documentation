document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll('.tab-link');
    const sections = Array.from(document.querySelectorAll('.section'));

    // Helper: Find which section is currently MOST in view
    function getCurrentSectionId() {
        let index = 0;
        let minDiff = Infinity;
        const scrollY = window.scrollY || window.pageYOffset;
        const viewportHeight = window.innerHeight;

        // If bottom of page, always highlight last
        if ((window.innerHeight + scrollY + 2) >= document.body.scrollHeight) {
            return sections[sections.length - 1].id;
        }

        sections.forEach((section, i) => {
            // Distance from top of viewport to section top (positive if below top)
            const rect = section.getBoundingClientRect();
            // Prefer section whose top is closest to top (but not far above)
            const diff = Math.abs(rect.top - 100); // 100px offset for nav

            if (rect.top <= 100 && diff < minDiff) {
                minDiff = diff;
                index = i;
            }
        });

        return sections[index].id;
    }

    function updateActiveNav() {
        const currentId = getCurrentSectionId();
        navLinks.forEach(link => {
            if (link.getAttribute('href') === '#' + currentId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Throttle scroll events for performance
    let ticking = false;
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateActiveNav();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Smooth scroll on click
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').replace('#', '');
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Initial highlight
    updateActiveNav();
});