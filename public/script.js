// Space background animation
const canvas = document.getElementById('spaceBackground');
const ctx = canvas.getContext('2d');

// Set canvas size to window size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Initial resize
resizeCanvas();

// Resize on window change
window.addEventListener('resize', resizeCanvas);

// Star class
class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 1500; // Star depth
        this.previousZ = this.z;
        this.size = Math.random() * 2;
        this.speed = Math.random() * 2 + 1;
        this.brightness = Math.random();
        this.color = `hsla(${200 + Math.random() * 40}, 100%, ${90 + Math.random() * 10}%, ${this.brightness})`;
    }

    update() {
        this.previousZ = this.z;
        this.z -= this.speed;
        
        if (this.z < 1) {
            this.reset();
            this.z = 1500;
        }

        // Create shooting star effect occasionally
        if (Math.random() < 0.0001) {
            this.speed = 15 + Math.random() * 10;
            this.brightness = 1;
        }
    }

    draw() {
        const sx = (this.x - canvas.width / 2) * (800 / this.z);
        const sy = (this.y - canvas.height / 2) * (800 / this.z);
        const px = (this.x - canvas.width / 2) * (800 / this.previousZ);
        const py = (this.y - canvas.height / 2) * (800 / this.previousZ);
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.size * (1000 / this.z);
        ctx.beginPath();
        ctx.moveTo(px + canvas.width / 2, py + canvas.height / 2);
        ctx.lineTo(sx + canvas.width / 2, sy + canvas.height / 2);
        ctx.stroke();
    }
}

// Create star field
const stars = Array(300).fill().map(() => new Star());

// Nebula class for background effects
class Nebula {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 300 + 200;
        this.color = Math.random() < 0.5 ? 
            `rgba(70, 100, 255, 0.03)` : 
            `rgba(255, 70, 100, 0.03)`;
        this.angle = Math.random() * Math.PI * 2;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

// Create nebulas
const nebulas = Array(15).fill().map(() => new Nebula());

// Animation loop
function animate() {
    // Clear canvas with fade effect
    ctx.fillStyle = 'rgba(4, 11, 28, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw nebulas
    nebulas.forEach(nebula => nebula.draw());

    // Update and draw stars
    stars.forEach(star => {
        star.update();
        star.draw();
    });

    requestAnimationFrame(animate);
}

// Start animation
animate();

// Language switcher functionality
document.addEventListener('DOMContentLoaded', () => {
    const langButtons = document.querySelectorAll('.lang-btn');
    let currentLang = 'en';

    function updateContent(lang) {
        // Update navigation
        document.querySelectorAll('nav ul li a').forEach(link => {
            const key = link.getAttribute('href').replace('#', '');
            link.textContent = translations[lang][key];
        });

        // Update hero section
        document.querySelector('.hero-content h1').textContent = translations[lang].welcome;
        document.querySelector('.hero-content p').textContent = translations[lang].subtitle;

        // Update section title
        document.querySelector('.section-title h2').textContent = translations[lang].featuredArticles;

        // Update read more buttons and reading time
        document.querySelectorAll('.read-more').forEach(btn => {
            const star = btn.querySelector('.star').outerHTML;
            btn.innerHTML = translations[lang].readMore + ' ' + star;
        });

        document.querySelectorAll('.reading-time').forEach(span => {
            const minutes = span.textContent.split(' ')[0];
            span.textContent = `${minutes} ${translations[lang].minRead}`;
        });

        // Update footer
        document.querySelector('footer p').textContent = translations[lang].footer;
    }

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang === currentLang) return;

            // Update active state
            document.querySelector('.lang-btn.active').classList.remove('active');
            btn.classList.add('active');

            // Update content
            currentLang = lang;
            updateContent(lang);

            // Add smooth transition effect to all changing elements
            const elements = document.querySelectorAll('[data-lang]');
            elements.forEach(el => {
                el.style.opacity = '0';
                setTimeout(() => {
                    el.style.opacity = '1';
                }, 200);
            });
        });
    });
});

document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

const postImages = {
    'Black Holes': 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564',
    'Mars Exploration': 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9',
    'Deep Space': 'https://images.unsplash.com/photo-1462332420958-a05d1e002413'
};

document.querySelectorAll('.post-card').forEach(card => {
    const category = card.querySelector('.post-category').textContent;
    const image = card.querySelector('.post-image');
    if (postImages[category]) {
        image.style.backgroundImage = `url(${postImages[category]})`;
        image.style.backgroundSize = 'cover';
        image.style.backgroundPosition = 'center';
    }
});

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
});

window.addEventListener('DOMContentLoaded', () => {
    const posts = document.querySelectorAll('.post-card');
    posts.forEach((post, index) => {
        setTimeout(() => {
            post.style.opacity = '1';
            post.style.transform = 'translateY(0)';
        }, 200 * index);
    });
});