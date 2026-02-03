document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.category-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            console.log('Выбрана категория:', this.textContent);
        });
    });
    
    const detailButtons = document.querySelectorAll('.product-card .btn');
    detailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.closest('.product-card').querySelector('h3').textContent;
            alert(`Подробная информация о товаре: ${productName}`);
        });
    });
    
    const questionForm = document.querySelector('.question-form');
    if (questionForm) {
        questionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            console.log('Данные формы:', data);
            
            alert('Ваш вопрос отправлен! Мы свяжемся с вами в ближайшее время.');
            this.reset();
        });
    }
    
    const callbackBtn = document.querySelector('.header-right .btn');
    if (callbackBtn) {
        callbackBtn.addEventListener('click', function() {
            const phone = document.querySelector('.phone').textContent;
            alert(`Мы перезвоним вам по номеру: ${phone}\nВ ближайшее время с вами свяжется наш менеджер.`);
        });
    }
    
    const quizOptions = document.querySelectorAll('.quiz-option');
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            const progressBar = document.querySelector('.progress');
            const currentWidth = parseInt(progressBar.style.width) || 16.6;
            const newWidth = Math.min(currentWidth + 16.6, 100);
            progressBar.style.width = newWidth + '%';
            
            const questionText = document.querySelector('.quiz-progress p');
            const currentQuestion = parseInt(questionText.textContent.match(/Вопрос (\d+)/)[1]);
            if (currentQuestion < 6) {
                questionText.textContent = questionText.textContent.replace(
                    `Вопрос ${currentQuestion} из 6`,
                    `Вопрос ${currentQuestion + 1} из 6`
                );
            }
        });
    });
});
const floatingIcons = document.querySelectorAll('.floating-icon');
floatingIcons.forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const title = this.getAttribute('title');
        
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        if (title.includes('прайс-лист')) {
            console.log('Скачивание прайс-листа');
            setTimeout(() => {
                alert('Прайс-лист начнет скачиваться...');
            }, 300);
            
        } else if (title.includes('Каталог')) {
            document.querySelector('#catalog').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            
            setTimeout(() => {
                const tabs = document.querySelectorAll('.catalog-tab');
                tabs.forEach(tab => tab.classList.remove('active'));
                if (tabs[0]) tabs[0].classList.add('active');
            }, 500);
            
        } else if (title.includes('Вопрос online')) {
            document.querySelector('.questions').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            
            setTimeout(() => {
                const textarea = document.querySelector('.questions-form textarea');
                if (textarea) textarea.focus();
            }, 800);
        }
    });
});

let lastScrollTop = 0;
const floatingSidebar = document.querySelector('.floating-icons-sidebar');

if (floatingSidebar) {
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 300) {
            // Скролл вниз - прячем
            floatingSidebar.style.transform = 'translateY(-50%) translateX(100%)';
            floatingSidebar.style.opacity = '0';
        } else {
            // Скролл вверх или в начале - показываем
            floatingSidebar.style.transform = 'translateY(-50%) translateX(0)';
            floatingSidebar.style.opacity = '1';
        }
        
        lastScrollTop = scrollTop;
    });
}