// выбираем весь main
const mainBlock = document.querySelector('main.fade-up');

// создаём наблюдателя
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // добавляем класс show, чтобы main плавно появился
            entry.target.classList.add('show');

            // плавное появление картинок по очереди
            const imgs = entry.target.querySelectorAll('img');
            imgs.forEach((img, index) => {
                img.style.opacity = 0;
                img.style.transform = 'translateY(30px)';
                img.style.transition = `opacity 0.6s ease-out ${0.3 + index*0.2}s, transform 0.6s ease-out ${0.3 + index*0.2}s`;
                setTimeout(() => {
                    img.style.opacity = 1;
                    img.style.transform = 'translateY(0)';
                }, 50); // маленькая задержка для корректного запуска transition
            });

            observer.unobserve(entry.target); // больше не наблюдаем
        }
    });
}, { threshold: 0.1 }); // срабатывает, когда видна хотя бы 10% main

observer.observe(mainBlock);