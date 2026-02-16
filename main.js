document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initFloatingHearts();
    initScrollIndicator();
    initMusic();
    initFlowerAnimation();
});

/**
 * Trigger the flower bloom animation after a delay
 */
function initFlowerAnimation() {
    setTimeout(() => {
        document.body.classList.remove("not-loaded");
    }, 1000);
}

/**
 * Initialize Intersection Observer for the wish card reveal
 */
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target.querySelector('.glass-card');
                if (card) {
                    card.classList.add('visible');
                    observer.unobserve(entry.target); // Only trigger once
                }
            }
        });
    }, observerOptions);

    const wishSection = document.getElementById('wish-section');
    if (wishSection) {
        observer.observe(wishSection);
    }
}

/**
 * Initialize Floating Hearts Animation
 * Spawns hearts at random intervals and positions
 */
function initFloatingHearts() {
    const heartContainer = document.body;
    const symbols = ['❤', '💖', '💕', '💗']; // Variety of hearts

    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

        // Random horizontal position
        const leftPos = Math.random() * 100;
        heart.style.left = `${leftPos}vw`;

        // Random size
        const size = Math.random() * 20 + 10; // 10px to 30px
        heart.style.fontSize = `${size}px`;

        // Random animation duration
        const duration = Math.random() * 3 + 3; // 3s to 6s
        heart.style.animationDuration = `${duration}s`;

        heartContainer.appendChild(heart);

        // Clean up after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }, 400); // Spawn every 400ms
}

/**
 * Fade out the scroll indicator when user scrolls down
 */
function initScrollIndicator() {
    const indicator = document.querySelector('.scroll-indicator');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            indicator.style.opacity = '0';
        } else {
            indicator.style.opacity = '1';
        }
    });
}

/**
 * Attempt to play music on first interaction
 */
function initMusic() {
    const audio = document.getElementById('bg-music');
    if (!audio) return;

    audio.volume = 0.5;

    const playMusic = () => {
        audio.play().catch(err => {
            console.log("Autoplay prevented:", err);
        });
        // Remove listeners after first interaction
        window.removeEventListener('click', playMusic);
        window.removeEventListener('scroll', playMusic);
    };

    window.addEventListener('click', playMusic);
    window.addEventListener('scroll', playMusic);
}