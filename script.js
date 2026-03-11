// ========================================
// Навигация
// ========================================
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// Эффект скролла для навбара
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Мобильное меню
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ========================================
// Анимация при скролле (Intersection Observer)
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Анимация чисел для статистики
            if (entry.target.classList.contains('stats') || 
                entry.target.closest('.stats')) {
                animateNumbers();
            }
        }
    });
}, observerOptions);

// Наблюдаем за элементами
document.querySelectorAll('.feature-card, .stats, .gallery-item').forEach(el => {
    observer.observe(el);
});

// ========================================
// Анимация чисел
// ========================================
let numbersAnimated = false;

function animateNumbers() {
    if (numbersAnimated) return;
    
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
    
    numbersAnimated = true;
}

// ========================================
// Слайдер отзывов
// ========================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        dots[i].classList.remove('active');
    });
    
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    const next = (currentSlide + 1) % testimonialCards.length;
    showSlide(next);
}

// Автопереключение
function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

// Клик по точкам
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        stopSlider();
        showSlide(index);
        startSlider();
    });
});

// Запуск слайдера
startSlider();

// Пауза при наведении
const slider = document.querySelector('.testimonials-slider');
slider.addEventListener('mouseenter', stopSlider);
slider.addEventListener('mouseleave', startSlider);

// ========================================
// Плавный скролл к якорям
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Обработка формы
// ========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Получаем данные формы
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Имитация отправки
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = '✓ Отправлено!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        // Очистка формы
        contactForm.reset();
        
        // Возврат кнопки в исходное состояние
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    }, 1500);
    
    console.log('Форма отправлена:', { name, email, message });
});

// ========================================
// Параллакс эффект для градиентных шаров
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const orbs = document.querySelectorAll('.gradient-orb');
    
    orbs[0].style.transform = `translate(${scrolled * 0.1}px, ${scrolled * 0.05}px)`;
    orbs[1].style.transform = `translate(${-scrolled * 0.08}px, ${-scrolled * 0.03}px)`;
    orbs[2].style.transform = `translate(-50%, ${-50 + scrolled * 0.02}%)`;
});

// ========================================
// Эффект "печатания" для заголовка (опционально)
// ========================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ========================================
// Добавление класса видимости для секций
// ========================================
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// ========================================
// Инициализация после загрузки DOM
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Добавляем класс для анимации feature cards с задержкой
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 100}ms`;
    });
    
    console.log('🚀 Nexus Landing загружен и готов!');
});

// ========================================
// Эффект курсора (опционально, для десктопа)
// ========================================
if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
        const links = document.querySelectorAll('a, button');
        
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                document.body.style.cursor = 'pointer';
            });
            
            link.addEventListener('mouseleave', () => {
                document.body.style.cursor = 'default';
            });
        });
    });
}
