// Custom Cursor Logic
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');
const magneticLinks = document.querySelectorAll('.magnetic-link, .magnetic-button, .accordion-header');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;

    // Slight delay for follower
    setTimeout(() => {
        follower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }, 50);
});

magneticLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        follower.classList.add('hover-active');
        cursor.style.display = 'none';
    });

    link.addEventListener('mouseleave', () => {
        follower.classList.remove('hover-active');
        cursor.style.display = 'block';

        // Reset transform if magnetic
        if(link.classList.contains('magnetic-button')) {
            link.style.transform = 'translate(0px, 0px)';
        }
    });

    // Magnetic effect
    if(link.classList.contains('magnetic-button')) {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            link.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
    }
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    cursor.style.opacity = 0;
    follower.style.opacity = 0;
});
document.addEventListener('mouseenter', () => {
    cursor.style.opacity = 1;
    follower.style.opacity = 1;
});

// Canvas Background Particle/Grid Effect
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;

        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
    }
    draw() {
        ctx.fillStyle = `rgba(212, 255, 0, ${this.opacity})`; // Accent color
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    let numberOfParticles = (canvas.width * canvas.height) / 15000;
    for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw subtle grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 1;
    const gridSize = 100;

    for(let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for(let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

// Scroll Animations (Intersection Observer)
const scrollElements = document.querySelectorAll('[data-scroll-fade], [data-scroll-up]');

const elementInView = (el, percentageScroll = 100) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <=
        ((window.innerHeight || document.documentElement.clientHeight) * (percentageScroll/100))
    );
};

const displayScrollElement = (element) => {
    // Check if element has a stagger delay
    const delay = element.getAttribute('data-delay');
    if(delay) {
        element.style.transitionDelay = `${delay}s`;
    }
    element.classList.add('is-visible');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 85)) {
            displayScrollElement(el);
        }
    });
};

window.addEventListener('scroll', () => {
    handleScrollAnimation();
});

// Initial check on load
handleScrollAnimation();

// Accordion Logic
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');

    header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all
        accordionItems.forEach(acc => {
            acc.classList.remove('active');
        });

        // Open clicked if it wasn't active
        if(!isActive) {
            item.classList.add('active');
        }
    });
});

// Set first accordion active by default
if(accordionItems.length > 0) {
    accordionItems[0].classList.add('active');
}
