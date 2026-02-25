document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Image Sequence Background ---
    const canvas = document.getElementById('hero-canvas');
    const context = canvas.getContext('2d');
    const frameCount = 65;

    // Generate image paths
    const currentFrame = index => (
        `imagens/hero-sequence/Cinematic_commercial_food_202602251026_ejv69_${index.toString().padStart(3, '0')}.jpg`
    );

    const images = [];
    const airbnb = { frame: 0 };
    const loader = document.getElementById('loader');
    const progressBar = document.getElementById('progress');

    // Preload images
    let loadedImages = 0;
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        img.onload = () => {
            loadedImages++;
            const progress = (loadedImages / frameCount) * 100;
            progressBar.style.width = `${progress}%`;

            if (loadedImages === frameCount) {
                setTimeout(() => {
                    loader.style.opacity = '0';
                    setTimeout(() => loader.style.display = 'none', 800);
                    initAnimation();
                }, 500);
            }
        };
        images.push(img);
    }

    function resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';

        context.scale(dpr, dpr);
        render();
    }

    function render() {
        if (images[airbnb.frame]) {
            const img = images[airbnb.frame];
            const width = window.innerWidth;
            const height = window.innerHeight;
            const canvasRatio = width / height;
            const imgRatio = img.width / img.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasRatio > imgRatio) {
                drawWidth = width;
                drawHeight = width / imgRatio;
                offsetX = 0;
                offsetY = (height - drawHeight) / 2;
            } else {
                drawWidth = height * imgRatio;
                drawHeight = height;
                offsetX = (width - drawWidth) / 2;
                offsetY = 0;
            }

            context.clearRect(0, 0, width, height);
            context.imageSmoothingEnabled = true;
            context.imageSmoothingQuality = 'high';
            context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
    }

    function initAnimation() {
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        let lastTime = performance.now();
        const fps = 30; // Aumentado ligeiramente para mais fluidez se os frames permitirem
        const interval = 1000 / fps;

        function animate(time) {
            const deltaTime = time - lastTime;

            if (deltaTime >= interval) {
                airbnb.frame = (airbnb.frame + 1) % frameCount;
                render();
                lastTime = time - (deltaTime % interval);
            }

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Carousel Arrows
    const menuGrid = document.getElementById('menuGrid');
    const scrollLeftBtn = document.getElementById('scrollLeft');
    const scrollRightBtn = document.getElementById('scrollRight');
    const scrollAmount = 350;

    if (scrollLeftBtn && scrollRightBtn && menuGrid) {
        scrollLeftBtn.addEventListener('click', () => {
            menuGrid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        scrollRightBtn.addEventListener('click', () => {
            menuGrid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    // iFood Redirection Simulation
    const ifoodBtn = document.getElementById('ifoodBtn');
    const ifoodModal = document.getElementById('ifoodModal');
    const cancelIfood = document.getElementById('cancelIfood');
    const countdownEl = document.getElementById('countdown');
    const ifoodProgressBar = document.getElementById('ifoodProgress');

    let countdownInterval;
    let progressInterval;
    let timeoutId;

    if (ifoodBtn && ifoodModal) {
        ifoodBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openIfoodModal();
        });
    }

    function openIfoodModal() {
        ifoodModal.classList.add('active');
        let timeLeft = 3;
        let progress = 0;

        countdownEl.textContent = timeLeft;
        ifoodProgressBar.style.width = '0%';

        // Countdown timer
        countdownInterval = setInterval(() => {
            timeLeft--;
            countdownEl.textContent = timeLeft;
            if (timeLeft <= 0) clearInterval(countdownInterval);
        }, 1000);

        // Progress bar timer
        progressInterval = setInterval(() => {
            progress += 1;
            ifoodProgressBar.style.width = `${progress}%`;
            if (progress >= 100) clearInterval(progressInterval);
        }, 30);

        // Actual redirect simulation
        timeoutId = setTimeout(() => {
            closeIfoodModal();
            window.open('https://www.ifood.com.br', '_blank');
        }, 3100);
    }

    function closeIfoodModal() {
        ifoodModal.classList.remove('active');
        clearInterval(countdownInterval);
        clearInterval(progressInterval);
        clearTimeout(timeoutId);
    }

    if (cancelIfood) {
        cancelIfood.addEventListener('click', closeIfoodModal);
    }

    // Close modal on click outside
    ifoodModal.addEventListener('click', (e) => {
        if (e.target === ifoodModal) closeIfoodModal();
    });
});
