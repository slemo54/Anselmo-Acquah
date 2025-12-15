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

        roleElement.textContent = displayText;
        roleElement.innerHTML += '<span class="cursor"></span>'; // Aggiungi cursore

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

});
