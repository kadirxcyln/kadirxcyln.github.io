// Uygulama yüklendiğinde çalışacak işlevler
document.addEventListener('DOMContentLoaded', () => {

    /* 1. Kayan Menü (Sticky Navbar) Arkaplan Efekti */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* 2. Mobil Menü (Hamburger) İşlevselliği */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // İkonu değiştir
        const isMeniOpen = navLinks.classList.contains('active');
        hamburger.innerHTML = isMeniOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Menüden bir linke tıklandığında menüyü kapat
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    /* 3. Sayfa Kaydırma Animasyonları (Scroll Reveal) */
    const revealElements = document.querySelectorAll('.section-reveal');

    const revealOptions = {
        threshold: 0.15, // Elemanın %15'i göründüğünde tetikle
        rootMargin: "0px 0px -50px 0px" // Ekranın en altına gelmeden biraz önce çalış
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                // Performans için zaten göründüyse izlemeyi bırak
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* 4. Form Gönderimi Artık Formsubmit'e Yönlendirildi (Simülasyon iptal) */
    // Sistem artık bilgileri doğrudan Formsubmit altyapısına yollayacaktır.

});
