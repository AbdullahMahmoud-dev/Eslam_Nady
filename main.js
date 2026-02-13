 // Language Toggle
        let currentLang = 'en';
        
        function toggleLanguage() {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            const html = document.documentElement;
            
            if (currentLang === 'ar') {
                html.setAttribute('lang', 'ar');
                html.setAttribute('dir', 'rtl');
                document.getElementById('lang-text').textContent = 'English';
            } else {
                html.setAttribute('lang', 'en');
                html.setAttribute('dir', 'ltr');
                document.getElementById('lang-text').textContent = 'العربية';
            }
            
            // Update all translatable elements
            document.querySelectorAll('[data-en]').forEach(element => {
                const text = currentLang === 'en' ? element.getAttribute('data-en') : element.getAttribute('data-ar');
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = text;
                } else {
                    element.textContent = text;
                }
            });
            
            // Update placeholders
            document.querySelectorAll('[data-placeholder-en]').forEach(element => {
                const placeholder = currentLang === 'en' 
                    ? element.getAttribute('data-placeholder-en') 
                    : element.getAttribute('data-placeholder-ar');
                element.placeholder = placeholder;
            });
        }
        
        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Show/hide scroll to top button
            const scrollTop = document.querySelector('.scroll-top');
            if (window.scrollY > 300) {
                scrollTop.classList.add('show');
            } else {
                scrollTop.classList.remove('show');
            }
        });
        
        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Scroll to top function
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        
        // Form submission
        document.querySelector('.contact-form form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert(currentLang === 'en' 
                ? 'Thank you for your message! I will get back to you soon.' 
                : 'شكراً لرسالتك! سأتواصل معك قريباً.');
            this.reset();
        });
        
        // Animate timeline items on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
 // تفعيل EmailJS
emailjs.init("-I7EYK_t33XZUeia8");

// الاستماع لحدث إرسال الفورم
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    
    // تغيير نص الزر أثناء الإرسال
    btn.textContent = 'جاري الإرسال...';
    btn.disabled = true;

    // إرسال الإيميل
    emailjs.sendForm(
        'service_s014tat',      // Service ID
        'template_jlv7gfs',     // Template ID
        this                     // الفورم
    )
    .then(function() {
        // رسالة نجاح
        alert('✅ تم إرسال رسالتك بنجاح!');
        document.getElementById('contact-form').reset();
    })
    .catch(function(error) {
        // رسالة خطأ
        alert('❌ حدث خطأ في الإرسال. حاول مرة أخرى.');
        console.error('Error:', error);
    })
    .finally(function() {
        // إرجاع الزر لحالته الطبيعية
        btn.textContent = originalText;
        btn.disabled = false;
    });
});