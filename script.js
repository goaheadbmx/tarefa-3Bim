document.addEventListener('DOMContentLoaded', function() {
    // Dados das imagens
    const slidesData = [
        {
            id: 1,
            imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            title: 'Montanhas Majestosas',
            description: 'Paisagem impressionante das montanhas cobertas de neve.'
        },
        {
            id: 2,
            imageUrl: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            title: 'Floresta Encantada',
            description: 'Caminho através de uma densa floresta com luzes naturais.'
        },
        {
            id: 3,
            imageUrl: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            title: 'Lago Sereno',
            description: 'Águas tranquilas refletindo as montanhas ao redor.'
        },
        {
            id: 4,
            imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            title: 'Aurora Boreal',
            description: 'Esse fenômeno natural ilumina o céu noturno.'
        },
        {
            id: 5,
            imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            title: 'Pôr do Sol na Montanha',
            description: 'O sol se pondo atrás das montanhas em um dia claro.'
        }
    ];
    
    // Estado do slider
    let currentSlideIndex = 0;

    // Elementos do DOM
    const sliderContainer = document.querySelector('.slider');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const indicatorsContainer = document.querySelector('.indicators');
    const currentSlideElement = document.getElementById('current-slide');
    const totalSlidesElement = document.getElementById('total-slides');

    // Inicializar o slider
    function initSlider() {
        // Atualizar contador total
        totalSlidesElement.textContent = slidesData.length;

        // Criar slides
        slidesData.forEach((slide, index) => {
            // Criar elemento do slide
            const slideElement = document.createElement('div');
            slideElement.className = `slide ${index === 0 ? 'active' : ''}`;
            slideElement.style.backgroundImage = `url('${slide.imageUrl}')`;
            slideElement.setAttribute('data-index', index);

            // Criar conteúdo do slide
            const slideContent = document.createElement('div');
            slideContent.className = 'slide-content';

            const slideTitle = document.createElement('h2');
            slideTitle.className = 'slide-title';
            slideTitle.textContent = slide.title;

            const slideDescription = document.createElement('p');
            slideDescription.className = 'slide-description';
            slideDescription.textContent = slide.description;

            slideContent.appendChild(slideTitle);
            slideContent.appendChild(slideDescription);
            slideElement.appendChild(slideContent);

            sliderContainer.appendChild(slideElement);

            // Criar indicadores (bolinhas)
            const indicator = document.createElement('div');
            indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
            indicator.setAttribute('data-index', index);
            indicator.addEventListener('click', () => goToSlide(index));
            indicatorsContainer.appendChild(indicator);
        });// fim initSlider()

        // Atualizar o estado inicial
        updateSlideCounter();

    }

    // Ir para um slide específico
    function goToSlide(index) {
        // Validar índice
        if (index < 0) {
            index = slidesData.length - 1;
        } else if (index >= slidesData.length) {
            index = 0;
        }

        // Remover classe 'active' do slide atual
        document.querySelector('.slide.active').classList.remove('active');
        document.querySelector('.indicator.active').classList.remove('active');

        // Atualizar índice atual
        currentSlideIndex = index;

        // Adicionar classe 'active' ao novo slide
        document.querySelector(`.slide[data-index="${index}"]`).classList.add('active');
        document.querySelector(`.indicator[data-index="${index}"]`).classList.add('active');

        // Atualizar contador
        updateSlideCounter();

    }// fim goToSlide()

    // Ir para o próximo slide
    function nextSlide() {
        goToSlide(currentSlideIndex + 1);
    }

    // Ir para o slide anterior
    function prevSlide() {
        goToSlide(currentSlideIndex - 1);
    }

    // Atualizar contador de slides
    function updateSlideCounter() {
        currentSlideElement.textContent = currentSlideIndex + 1;
    }

   
    // Event listeners para os botões de navegação
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Event listeners para os botões de controle
    document.querySelector('.prev-btn').addEventListener('click', prevSlide);
    document.querySelector('.next-btn').addEventListener('click', nextSlide);

    initSlider();

});// fim eventListener