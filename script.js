/* Matrix Rain Background Implementation */
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const katakana = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789🧬💻⚡🤖';
const alphabet = katakana.split('');
const fontSize = 16;
let columns = canvas.width / fontSize;
const rainDrops = [];

for (let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

function drawMatrix() {
    const isLight = document.body.classList.contains('light-mode');
    ctx.fillStyle = isLight ? 'rgba(244, 246, 249, 0.08)' : 'rgba(10, 10, 18, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isLight ? 'rgba(30, 144, 255, 0.15)' : 'rgba(57, 255, 20, 0.2)'; 
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}
setInterval(drawMatrix, 33);

/* Light/Dark Theme Switcher */
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    
    if (body.classList.contains('light-mode')) {
        body.classList.remove('light-mode');
        body.setAttribute('data-bs-theme', 'dark');
        themeIcon.className = 'fa-solid fa-moon';
    } else {
        body.classList.add('light-mode');
        body.setAttribute('data-bs-theme', 'light');
        themeIcon.className = 'fa-solid fa-sun';
    }
}

/* Portfolio Filter Logic */
function filterProjects(category, event) {
    const items = document.querySelectorAll('.project-item');
    const buttons = document.querySelectorAll('.btn-group .btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    if(event) {
        event.currentTarget.classList.add('active');
    }

    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.classList.remove('d-none');
        } else {
            item.classList.add('d-none');
        }
    });
}

/* Contact Form Submission Sandbox */
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    const mailtoUri = `mailto:juancito.pena@gmail.com?subject=Contacto Portafolio de ${encodeURIComponent(name)}&body=Email: ${encodeURIComponent(email)}%0ATeléfono: ${encodeURIComponent(phone)}%0AMensaje: ${encodeURIComponent(message)}`;
    
    window.location.href = mailtoUri;

    const successAlert = document.getElementById('contactSuccessMsg');
    successAlert.classList.remove('d-none');
    
    document.getElementById('contactForm').reset();
}

/* Scroll To Top Logic */
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.onscroll = function() { scrollFunction() };

function scrollFunction() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}