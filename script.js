document.addEventListener('DOMContentLoaded', function() {

    // --- TYPING ANIMATION ---
    const roleElement = document.querySelector('.hero .role');
    const roles = ["Web Developer Junior", "IT Specialist"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 60;
    const delayBetweenRoles = 1500;

    // Create cursor element once to avoid DOM reparsing on every keystroke
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'cursor';

    function type() {
        const currentRole = roles[roleIndex];
        let displayText = '';

        if (isDeleting) {
            displayText = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            displayText = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        // Efficient DOM update: only update textContent, cursor stays in place
        roleElement.textContent = displayText;
        roleElement.appendChild(cursorSpan);

        let speed = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            speed = delayBetweenRoles;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

        setTimeout(type, speed);
    }

    // Inizia l'animazione solo se l'elemento esiste
    if(roleElement) {
        type();
    }


    // --- SCROLL FADE-IN ANIMATION ---
    const sections = document.querySelectorAll('section:not(.hero)');

    // --- NAVIGATION VISIBILITY ---
    const nav = document.querySelector('.main-nav');
    const heroSection = document.querySelector('.hero');

    const navObserverOptions = {
        root: null,
        threshold: 0,
        rootMargin: "-100px 0px 0px 0px"
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                nav.classList.add('visible');
            } else {
                nav.classList.remove('visible');
            }
        });
    }, navObserverOptions);

    if (heroSection) {
        navObserver.observe(heroSection);
    }

    const observerOptions = {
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
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // --- ICON REPLACEMENT ---
    feather.replace();
});
