let currentIndex = 0;
let autoSlideInterval;

function moveSlide(direction) {
    const track = document.querySelector('.carousel-track');
    const cards = document.querySelectorAll('.card');
    
    if (!track || cards.length === 0) return;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 25; 
    
    let cardsVisible = 3;
    if (window.innerWidth <= 900) cardsVisible = 2;
    if (window.innerWidth <= 600) cardsVisible = 1;

    const maxIndex = cards.length - cardsVisible;

    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = maxIndex;
    } else if (currentIndex > maxIndex) {
        currentIndex = 0;
    }

    const amountToMove = (cardWidth + gap) * currentIndex;
    track.style.transform = `translateX(-${amountToMove}px)`;
}

function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        moveSlide(1);
    }, 5000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.carousel-container');
    const track = document.querySelector('.carousel-track');

    if (container) {
        startAutoSlide();
        container.addEventListener('mouseenter', stopAutoSlide);
        container.addEventListener('mouseleave', startAutoSlide);
    }
    window.addEventListener('resize', () => {
        currentIndex = 0;
        if (track) track.style.transform = `translateX(0px)`;
    });

    let startX = 0;
    let endX = 0;

    if (track) {
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const threshold = 50; 
        if (startX - endX > threshold) {
            moveSlide(1); 
        } else if (endX - startX > threshold) {
            moveSlide(-1);
        }
    }
});