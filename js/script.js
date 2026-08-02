document.addEventListener('DOMContentLoaded', () => {

    const navLinks = document.querySelectorAll('header nav a, .hero-content .btn');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    const formNewsletter = document.querySelector('.form-newsletter');

    if (formNewsletter) {
        formNewsletter.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputEmail = formNewsletter.querySelector('input[type="email"]');
            const emailValue = inputEmail.value.trim();

            if (emailValue !== "") {
                alert(`Obrigado por se inscrever! Enviamos um cupom de boas-vindas para: ${emailValue}`);
                inputEmail.value = ''; 
            }
        });
    }

    const cards = document.querySelectorAll('.card, .faixa-item, .depoimento');

    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.classList.add('hidden');
        observer.observe(card);
    });
});