const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');

menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
});

navAnchors.forEach((anchor) => {
    anchor.addEventListener('click', () => {
        navLinks?.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
    });
});

const sections = document.querySelectorAll('header[id], section[id]');
const updateActiveLink = () => {
    let current = '';

    sections.forEach((section) => {
        const top = section.offsetTop - 130;
        const height = section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
            current = section.id;
        }
    });

    navAnchors.forEach((anchor) => {
        anchor.classList.toggle('active', anchor.getAttribute('href') === `#${current}`);
    });
};

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const counters = document.querySelectorAll('.counter');
const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1400;
    let startTime = null;

    const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        el.textContent = String(Math.floor(progress * target));

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = String(target);
        }
    };

    requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const typedText = document.querySelector('.typed-text');
const titles = [
    'Software Engineer',
    'Full Stack Product Builder',
    'Payment Integration Specialist',
    'CRM and HRMS Developer',
    'Adobe UXP Automation Engineer'
];

let titleIndex = 0;
let charIndex = 0;
let deleting = false;

const runTyping = () => {
    if (!typedText) return;

    const current = titles[titleIndex];

    if (!deleting && charIndex <= current.length) {
        typedText.textContent = current.slice(0, charIndex);
        charIndex += 1;
        setTimeout(runTyping, 65);
        return;
    }

    if (!deleting && charIndex > current.length) {
        deleting = true;
        setTimeout(runTyping, 1100);
        return;
    }

    if (deleting && charIndex >= 0) {
        typedText.textContent = current.slice(0, charIndex);
        charIndex -= 1;
        setTimeout(runTyping, 35);
        return;
    }

    deleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    charIndex = 0;
    setTimeout(runTyping, 240);
};

runTyping();

const yearText = document.getElementById('yearText');
if (yearText) {
    yearText.textContent = `Copyright ${new Date().getFullYear()} Muhammad Safnad. All rights reserved.`;
}

const spotlight = document.querySelector('.spotlight');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (spotlight && !prefersReducedMotion) {
    window.addEventListener('pointermove', (event) => {
        spotlight.style.transform = `translate(${event.clientX - 130}px, ${event.clientY - 130}px)`;
    });
}

const tiltCards = document.querySelectorAll('.tilt-card');

if (!prefersReducedMotion) {
    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (event) => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX = ((y / rect.height) - 0.5) * -8;
            const rotateY = ((x / rect.width) - 0.5) * 10;

            card.style.transform = `translateY(-6px) perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) perspective(700px) rotateX(0deg) rotateY(0deg)';
        });
    });
}
