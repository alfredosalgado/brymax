// Navegación móvil
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle del menú móvil
navToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Cerrar menú al hacer click fuera de él
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Scroll suave para enlaces internos
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Solo aplicar scroll suave a enlaces internos válidos
        if (href && href !== '#' && href.startsWith('#')) {
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Efecto de navbar al hacer scroll
const header = document.querySelector('.header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Agregar/quitar clase para efecto de scroll
    if (currentScrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = '#ffffff';
        header.style.backdropFilter = 'none';
    }
    
    lastScrollY = currentScrollY;
});

// Animación de elementos al entrar en viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
const animatedElements = document.querySelectorAll('.service-card, .value-item, .testimonial-card, .contact-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Contador animado para números (si se agregan estadísticas en el futuro)
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
};

// Validación y mejora de formularios (para futuras implementaciones)
const validateForm = (form) => {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
};

// Lazy loading para imágenes
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => {
    imageObserver.observe(img);
});

// Función para manejar clicks en botones de WhatsApp
const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');

whatsappButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Agregar analytics o tracking aquí si es necesario
        console.log('WhatsApp button clicked:', button.href);
    });
});

// Función para mostrar/ocultar elementos basado en el scroll
const toggleElementsOnScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    // Calcular porcentaje de scroll
    const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
    
    // Aquí se pueden agregar efectos basados en el porcentaje de scroll
    if (scrollPercent > 50) {
        // Mostrar botón de "volver arriba" si se implementa
        // backToTopButton.style.display = 'block';
    }
};

window.addEventListener('scroll', toggleElementsOnScroll);

// Función para optimizar el rendimiento de eventos de scroll
const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// Aplicar throttle a eventos de scroll para mejor rendimiento
window.addEventListener('scroll', throttle(() => {
    // Funciones de scroll optimizadas
    toggleElementsOnScroll();
}, 100));

// Función para detectar dispositivo móvil
const isMobile = () => {
    return window.innerWidth <= 768;
};

// Ajustes específicos para móvil
if (isMobile()) {
    // Optimizaciones para dispositivos móviles
    document.body.classList.add('mobile-device');
    
    // Prevenir zoom en inputs en iOS
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            if (window.innerWidth < 768) {
                document.querySelector('meta[name="viewport"]').setAttribute(
                    'content', 
                    'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
                );
            }
        });
        
        input.addEventListener('blur', () => {
            document.querySelector('meta[name="viewport"]').setAttribute(
                'content', 
                'width=device-width, initial-scale=1.0'
            );
        });
    });
}

// Función para manejar redimensionamiento de ventana
window.addEventListener('resize', throttle(() => {
    // Cerrar menú móvil si se cambia a desktop
    if (window.innerWidth > 1024) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
    
    // Recalcular alturas si es necesario
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}, 250));

// Establecer altura de viewport inicial
const vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', `${vh}px`);

// Función para precargar imágenes críticas
const preloadImages = (urls) => {
    urls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
};

// Precargar logo y otras imágenes críticas
preloadImages(['logo.jpg']);

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('Brymax SPA website loaded successfully!');
    
    // Agregar clase para indicar que JS está cargado
    document.body.classList.add('js-loaded');
    
    // Inicializar cualquier funcionalidad adicional aquí
});

// Manejo de errores globales
window.addEventListener('error', (e) => {
    console.error('Error en la página:', e.error);
    // Aquí se puede agregar logging o reporting de errores
});

// Service Worker para PWA (opcional, para futuras mejoras)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => {
        //         console.log('SW registered: ', registration);
        //     })
        //     .catch(registrationError => {
        //         console.log('SW registration failed: ', registrationError);
        //     });
    });
}