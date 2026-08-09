// ===============================
// SCROLL REVEAL ANIMATION
// ===============================
const sections = document.querySelectorAll('.section, .hero');

const revealSection = () => {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
};

// Initial hidden state
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease';
});

window.addEventListener('scroll', revealSection);
window.addEventListener('load', revealSection);

// ===============================
// ACTIVE NAVIGATION LINK
// ===============================
const navLinks = document.querySelectorAll('nav a');
const pageSections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';

    pageSections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ===============================
// MOUSE GLOW CURSOR EFFECT
// ===============================
const glow = document.createElement('div');
glow.classList.add('cursor-glow');
document.body.appendChild(glow);

// Add glow styles dynamically
glow.style.position = 'fixed';
glow.style.width = '140px';
glow.style.height = '140px';
glow.style.borderRadius = '50%';
glow.style.pointerEvents = 'none';
glow.style.background =
    'radial-gradient(circle, rgba(0,247,255,0.25) 0%, rgba(0,247,255,0.08) 40%, transparent 70%)';
glow.style.transform = 'translate(-50%, -50%)';
glow.style.zIndex = '9999';
glow.style.transition = 'transform 0.08s linear';

document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// ===============================
// PARALLAX EFFECT FOR ART CIRCLES
// ===============================
const circles = document.querySelectorAll('.circle');

document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 30;
    const y = (window.innerHeight / 2 - e.clientY) / 30;

    circles.forEach((circle, index) => {
        const speed = (index + 1) * 0.6;

        circle.style.transform =
            `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// ===============================
// BUTTON HOVER PARTICLE EFFECT
// ===============================
const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {

    btn.addEventListener('mouseenter', () => {
        btn.style.boxShadow = '0 0 25px rgba(0,247,255,0.8)';
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.boxShadow = '';
    });
});

// ===============================
// HEADER SHADOW ON SCROLL
// ===============================
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 8px 30px rgba(0,0,0,0.35)';
        header.style.background = 'rgba(10,10,15,0.8)';
    } else {
        header.style.boxShadow = 'none';
        header.style.background = 'rgba(10,10,15,0.6)';
    }
});

// ===============================
// SMOOTH SCROLL FOR NAV LINKS
// ===============================
navLinks.forEach(link => {

    link.addEventListener('click', (e) => {
        e.preventDefault();

        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// ===============================
// TYPING EFFECT FOR HERO TITLE
// ===============================
const titleSpan = document.querySelector('.hero-content h1 span');

if (titleSpan) {
    const text = titleSpan.textContent;
    titleSpan.textContent = '';

    let i = 0;

    const typeWriter = () => {
        if (i < text.length) {
            titleSpan.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 120);
        }
    };

    window.addEventListener('load', () => {
        setTimeout(typeWriter, 500);
    });
}

// ===============================
// FLOATING PORTFOLIO CARDS
// ===============================
const cards = document.querySelectorAll('.portfolio-card');

cards.forEach((card, index) => {
    card.animate(
        [
            { transform: 'translateY(0px)' },
            { transform: 'translateY(-10px)' },
            { transform: 'translateY(0px)' }
        ],
        {
            duration: 4000 + index * 500,
            iterations: Infinity,
            easing: 'ease-in-out'
        }
    );
});

// ===============================
// CONSOLE SIGNATURE
// ===============================
console.log('%c🎨 Hunter Creative Portfolio Loaded',
    'color:#00f7ff; font-size:18px; font-weight:bold;');