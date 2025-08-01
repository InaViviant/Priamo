   // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.product-card').forEach(card => {
            observer.observe(card);
        });

        // Contact function
        function contactar(modelo) {
            const mensaje = `Hola! Me interesa consultar sobre la ${modelo}. ¿Podrían darme más información sobre disponibilidad y envío?`;
            const whatsappUrl = `https://wa.me/5491123456789?text=${encodeURIComponent(mensaje)}`;
            window.open(whatsappUrl, '_blank');
        }

        // Load the uploaded logo image
        window.addEventListener('DOMContentLoaded', async function() {
            try {
                const logoImg = document.getElementById('logo-image');
                if (logoImg && window.fs) {
                    const logoData = await window.fs.readFile('logo.png');
                    const blob = new Blob([logoData], { type: 'image/png' });
                    const imageUrl = URL.createObjectURL(blob);
                    logoImg.src = imageUrl;
                }
            } catch (error) {
                // If file reading fails, keep the placeholder
                console.log('Logo file not found, using placeholder');
            }
        });
        document.querySelectorAll('.social-icon').forEach((icon, index) => {
            icon.style.animationDelay = `${index * 0.1}s`;
            icon.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.1) rotate(5deg)';
            });
            icon.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
            });
        });

        // Parallax effect for hero section (removed to fix z-index issue)
        // window.addEventListener('scroll', () => {
        //     const scrolled = window.pageYOffset;
        //     const hero = document.querySelector('.hero');
        //     if (hero) {
        //         hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        //     }
        // });