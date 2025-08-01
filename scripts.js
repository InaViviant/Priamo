 // Desplazamiento suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Activar animaciones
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

        // Función de contacto
        function contactar(modelo) {
            const mensaje = `Hola! Me interesa consultar sobre la ${modelo}. ¿Podrían darme más información sobre disponibilidad y envío?`;
            const whatsappUrl = `https://wa.me/5493489621966?text=${encodeURIComponent(mensaje)}`;
            window.open(whatsappUrl, '_blank');
        }

        // Carga del logo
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
                // Error de logo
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