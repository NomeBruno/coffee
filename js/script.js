document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. ARRAY DE DADOS DOS CARDS DE CAFÉ
    // ==========================================
    const listaCafes = [
        {
            nome: "Espresso Intenso",
            preco: "R$ 12,90",
            descricao: "Corpo denso, notas marcantes de chocolate amargo e acidez equilibrada.",
            imagem: "img/caffe_banner.jpg" 
        },
        {
            nome: "Cappuccino Gourmet",
            preco: "R$ 16,50",
            descricao: "A combinação perfeita de café especial, leite vaporizado e cacau 70%.",
            imagem: "img/caffe_banner.jpg"
        },
        {
            nome: "Cold Brew Especial",
            preco: "R$ 18,00",
            descricao: "Extração a frio por 18 horas. Leve, refrescante e naturalmente doce.",
            imagem: "img/caffe_banner.jpg"
        }
    ];

    // Renderiza os Cards no HTML
    const cardsContainer = document.getElementById('cards-container');
    if (cardsContainer) {
        cardsContainer.innerHTML = listaCafes.map(cafe => `
            <div class="card">
                <img src="${cafe.imagem}" alt="${cafe.nome}" class="card-img">
                <div class="card-body">
                    <h3>${cafe.nome}</h3>
                    <div class="card-preco">${cafe.preco}</div>
                    <p>${cafe.descricao}</p>
                    <button class="btn-card" onclick="alert('Pedido de ${cafe.nome} adicionado!')">Pedir Agora</button>
                </div>
            </div>
        `).join('');
    }

    // ==========================================
    // 2. ARRAY DE IMAGENS DO CARROSSEL (5 IMAGENS)
    // ==========================================
    const imagensCarrossel = [
        "img/caffe_banner.jpg",
        "img/caffe_banner_final.png",
        "img/caffe_banner.jpg",
        "img/caffe_banner_final.png",
        "img/caffe_banner.jpg"
    ];

    let indexAtual = 0;
    const slidesContainer = document.getElementById('carrossel-slides');
    const indicadoresContainer = document.getElementById('carrossel-indicadores');
    const btnPrev = document.getElementById('prev-btn');
    const btnNext = document.getElementById('next-btn');

    // Inicializa o Carrossel
    function initCarrossel() {
        if (!slidesContainer) return;

        // Renderiza slides
        slidesContainer.innerHTML = imagensCarrossel.map(img => `
            <img src="${img}" alt="Galeria Coffee" class="slide-img">
        `).join('');

        // Renderiza indicadores
        indicadoresContainer.innerHTML = imagensCarrossel.map((_, i) => `
            <div class="indicador ${i === 0 ? 'ativo' : ''}" data-index="${i}"></div>
        `).join('');
    }

    function atualizarCarrossel() {
        slidesContainer.style.transform = `translateX(-${indexAtual * 100}%)`;
        
        const todosIndicadores = document.querySelectorAll('.indicador');
        todosIndicadores.forEach((ind, i) => {
            ind.classList.toggle('ativo', i === indexAtual);
        });
    }

    if (btnNext && btnPrev) {
        btnNext.addEventListener('click', () => {
            indexAtual = (indexAtual + 1) % imagensCarrossel.length;
            atualizarCarrossel();
        });

        btnPrev.addEventListener('click', () => {
            indexAtual = (indexAtual - 1 + imagensCarrossel.length) % imagensCarrossel.length;
            atualizarCarrossel();
        });

        indicadoresContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('indicador')) {
                indexAtual = parseInt(e.target.getAttribute('data-index'));
                atualizarCarrossel();
            }
        });
    }

    initCarrossel();

    // ==========================================
    // 3. SCROLL SUAVE
    // ==========================================
    const navLinks = document.querySelectorAll('header nav a, .hero-content .btn, .banner-promo .btn');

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

    // ==========================================
    // 4. HEADER COM SCROLL
    // ==========================================
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    // ==========================================
    // 5. MENSAGEM NEWSLETTER
    // ==========================================
    const formNewsletter = document.querySelector('.form-newsletter');
    if (formNewsletter) {
        formNewsletter.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputEmail = formNewsletter.querySelector('input[type="email"]');
            if (inputEmail && inputEmail.value.trim() !== "") {
                alert(`Obrigado por se inscrever! Enviamos um cupom de boas-vindas para: ${inputEmail.value.trim()}`);
                inputEmail.value = '';
            }
        });
    }

    // ==========================================
    // 6. ANIMAÇÃO INTERSECTION OBSERVER
    // ==========================================
    const elementosAnimados = document.querySelectorAll('.card, .faixa-item, .depoimento, .carrossel-wrapper');

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    elementosAnimados.forEach(el => {
        el.classList.add('hidden');
        observer.observe(el);
    });
});