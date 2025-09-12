/**
 * Inicialización de la galería interactiva
 * Maneja el carrusel, modal y todas las interacciones
 */
function initGallery() {
    // CONFIGURACIÓN PRINCIPAL
    const TOTAL_IMAGES = 15; // Número total de imágenes en la carpeta galeria
    const AUTO_ADVANCE_INTERVAL = 4000; // Tiempo para avance automático (4 segundos)
    
    // Elementos DOM principales
    const galleryContainer = document.querySelector('.gallery-container');
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImage');
    const closeModal = document.querySelector('.modal-close');
    const prevModalBtn = document.querySelector('.modal-prev');
    const nextModalBtn = document.querySelector('.modal-next');
    const prevCarouselBtn = document.querySelector('.gallery-prev');
    const nextCarouselBtn = document.querySelector('.gallery-next');
    const indicators = document.querySelector('.gallery-indicators');
    
    // Variables de estado
    let currentCarouselIndex = 0; // Índice actual del carrusel
    let currentModalIndex = 0; // Índice actual del modal
    let imagesPerView = getImagesPerView(); // Imágenes por vista según pantalla
    let totalSlides = Math.ceil(TOTAL_IMAGES / imagesPerView); // Total de slides
    let autoAdvanceTimer = null; // Timer para avance automático
    let isUserInteracting = false; // Flag para pausar auto-avance
    
    /**
     * Determina cuántas imágenes mostrar según el tamaño de pantalla
     * @returns {number} Número de imágenes por vista
     */
    function getImagesPerView() {
        const width = window.innerWidth;
        if (width >= 768) {
            return 4; // PC/Desktop - mostrar 4 imágenes
        } else {
            return 2; // Mobile - mostrar 2 imágenes
        }
    }

    /**
     * Genera dinámicamente las imágenes para el slide actual
     * Crea elementos DOM y asigna eventos de click
     */
    function generateGalleryImages() {
        if (!galleryContainer) return;
        
        galleryContainer.innerHTML = ''; // Limpia contenedor
        
        // Calcula qué imágenes mostrar en el slide actual
        const startIndex = currentCarouselIndex * imagesPerView;
        const endIndex = Math.min(startIndex + imagesPerView, TOTAL_IMAGES);
        
        // Crea elementos para cada imagen
        for (let i = startIndex; i < endIndex; i++) {
            const imageNumber = i + 1;
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="galeria/${imageNumber}.jpg" alt="Proyecto ${imageNumber}" loading="lazy">
                <div class="gallery-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            `;
            
            // Asigna evento click para abrir modal
            galleryItem.addEventListener('click', () => {
                openModal(i);
            });
            
            galleryContainer.appendChild(galleryItem);
        }
    }
    
    /**
     * Genera los indicadores del carrusel
     * Crea puntos que muestran la posición actual
     */
    function generateIndicators() {
        if (!indicators) return;
        
        indicators.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const indicator = document.createElement('span');
            indicator.className = 'gallery-indicator';
            if (i === 0) indicator.classList.add('active');
            indicators.appendChild(indicator);
        }
        // Asigna eventos después de crear indicadores
        attachIndicatorListeners();
    }

    /**
     * Actualiza la vista del carrusel
     * Regenera imágenes y actualiza indicadores
     */
    function updateCarousel() {
        generateGalleryImages();
        
        // Actualiza estado de indicadores
        const allIndicators = document.querySelectorAll('.gallery-indicator');
        allIndicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentCarouselIndex);
        });
    }
    
    /**
     * Navega a un slide específico
     * @param {number} index - Índice del slide destino
     */
    function goToSlide(index) {
        currentCarouselIndex = index;
        updateCarousel();
    }
    
    // FUNCIONES DE AVANCE AUTOMÁTICO
    
    /**
     * Inicia el avance automático del carrusel
     */
    function startAutoAdvance() {
        if (autoAdvanceTimer) {
            clearInterval(autoAdvanceTimer);
        }
        autoAdvanceTimer = setInterval(() => {
            if (!isUserInteracting && totalSlides > 1) {
                nextSlide();
            }
        }, AUTO_ADVANCE_INTERVAL);
    }
    
    /**
     * Detiene el avance automático
     */
    function stopAutoAdvance() {
        if (autoAdvanceTimer) {
            clearInterval(autoAdvanceTimer);
            autoAdvanceTimer = null;
        }
    }
    
    /**
     * Reinicia el avance automático después de interacción
     */
    function resetAutoAdvance() {
        stopAutoAdvance();
        setTimeout(() => {
            if (!isUserInteracting) {
                startAutoAdvance();
            }
        }, 1000); // Espera 1 segundo antes de reanudar
    }
    
    // NAVEGACIÓN DEL CARRUSEL
    
    /**
     * Avanza al siguiente slide
     */
    function nextSlide() {
        currentCarouselIndex = (currentCarouselIndex + 1) % totalSlides;
        updateCarousel();
    }
    
    /**
     * Retrocede al slide anterior
     */
    function prevSlide() {
        currentCarouselIndex = (currentCarouselIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    // FUNCIONES DEL MODAL
    
    /**
     * Abre el modal con una imagen específica
     * @param {number} imageIndex - Índice de la imagen a mostrar
     */
    function openModal(imageIndex) {
        currentModalIndex = imageIndex;
        if (modalImg) {
            modalImg.src = `galeria/${imageIndex + 1}.jpg`;
            modalImg.alt = `Proyecto ${imageIndex + 1}`;
        }
        if (modal) {
            modal.style.display = 'flex';
        }
        document.body.style.overflow = 'hidden'; // Previene scroll del body
        stopAutoAdvance(); // Pausa el auto-avance
    }
    
    /**
     * Cierra el modal
     */
    function closeModalFunc() {
        if (modal) {
            modal.style.display = 'none';
        }
        document.body.style.overflow = 'auto'; // Restaura scroll del body
        startAutoAdvance(); // Reinicia el auto-avance
    }
    
    /**
     * Navega a la siguiente imagen en el modal
     */
    function nextModalImage() {
        currentModalIndex = (currentModalIndex + 1) % TOTAL_IMAGES;
        if (modalImg) {
            modalImg.src = `galeria/${currentModalIndex + 1}.jpg`;
            modalImg.alt = `Proyecto ${currentModalIndex + 1}`;
        }
    }
    
    /**
     * Navega a la imagen anterior en el modal
     */
    function prevModalImage() {
        currentModalIndex = (currentModalIndex - 1 + TOTAL_IMAGES) % TOTAL_IMAGES;
        if (modalImg) {
            modalImg.src = `galeria/${currentModalIndex + 1}.jpg`;
            modalImg.alt = `Proyecto ${currentModalIndex + 1}`;
        }
    }
    
    // EVENT LISTENERS DEL CARRUSEL
    
    // Botón siguiente con control de auto-avance
    if (nextCarouselBtn) {
        nextCarouselBtn.addEventListener('click', () => {
            isUserInteracting = true;
            nextSlide();
            resetAutoAdvance();
            setTimeout(() => { isUserInteracting = false; }, 500);
        });
    }
    
    // Botón anterior con control de auto-avance
    if (prevCarouselBtn) {
        prevCarouselBtn.addEventListener('click', () => {
            isUserInteracting = true;
            prevSlide();
            resetAutoAdvance();
            setTimeout(() => { isUserInteracting = false; }, 500);
        });
    }
    
    /**
     * Asigna eventos a los indicadores
     */
    function attachIndicatorListeners() {
        const allIndicators = document.querySelectorAll('.gallery-indicator');
        allIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                isUserInteracting = true;
                goToSlide(index);
                resetAutoAdvance();
                setTimeout(() => { isUserInteracting = false; }, 500);
            });
        });
    }

    // EVENT LISTENERS DEL MODAL
    
    // Cerrar modal
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    
    // Navegación en modal
    if (nextModalBtn) {
        nextModalBtn.addEventListener('click', nextModalImage);
    }
    
    if (prevModalBtn) {
        prevModalBtn.addEventListener('click', prevModalImage);
    }
    
    // Cerrar modal al hacer click fuera de la imagen
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModalFunc();
            }
        });
    }
    
    // NAVEGACIÓN CON TECLADO
    document.addEventListener('keydown', (e) => {
        if (modal && modal.style.display === 'flex') {
            if (e.key === 'Escape') {
                closeModalFunc();
            } else if (e.key === 'ArrowRight') {
                nextModalImage();
            } else if (e.key === 'ArrowLeft') {
                prevModalImage();
            }
        }
    });
    
    // MANEJO DE CAMBIOS DE TAMAÑO DE VENTANA
    function handleResize() {
        const newImagesPerView = getImagesPerView();
        if (newImagesPerView !== imagesPerView) {
            imagesPerView = newImagesPerView;
            totalSlides = Math.ceil(TOTAL_IMAGES / imagesPerView);
            // Asegura que el índice actual sea válido
            if (currentCarouselIndex >= totalSlides) {
                currentCarouselIndex = totalSlides - 1;
            }
            generateIndicators();
            updateCarousel();
        }
    }
    
    // Función debounce para optimizar el resize
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    window.addEventListener('resize', debounce(handleResize, 250));
    
    // CONTROL DE AUTO-AVANCE EN HOVER
    if (galleryContainer) {
        galleryContainer.addEventListener('mouseenter', () => {
            isUserInteracting = true;
            stopAutoAdvance();
        });
        
        galleryContainer.addEventListener('mouseleave', () => {
            isUserInteracting = false;
            startAutoAdvance();
        });
    }
    
    // INICIALIZACIÓN
    generateIndicators();
    updateCarousel();
    
    // Inicia auto-avance si hay más de una imagen
    if (totalSlides > 1) {
        startAutoAdvance();
    }
}

// Inicializar la galería cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Verificar si estamos en una página que tiene la galería
    if (document.querySelector('.gallery')) {
        initGallery();
    }
});