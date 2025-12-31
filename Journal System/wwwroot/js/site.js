// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Throttled scroll handler (requestAnimationFrame)
let ticking = false;
const headerOffset = 100; // same offset you used for highlight logic

window.addEventListener('scroll', onScroll, { passive: true });

function onScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Navbar scroll effect (merged here to avoid duplicate listeners)
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');

            // Active nav link highlighting
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');
            let current = '';

            sections.forEach(section => {
                const top = section.getBoundingClientRect().top + window.scrollY - headerOffset;
                const height = section.offsetHeight; // offsetHeight is usually more reliable than clientHeight
                if (window.scrollY >= top && window.scrollY < top + height) {
                    current = section.id;
                }
            });

            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
            });

            ticking = false;
        });
        ticking = true;
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Button shine effect enhancement
document.querySelectorAll('.btn-write, .btn-write-large').forEach(btn => {
    btn.addEventListener('mousemove', function (e) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        btn.style.setProperty('--x', `${x}px`);
        btn.style.setProperty('--y', `${y}px`);
    });
});



// Add CSS for shine effect
const style = document.createElement('style');
style.textContent = `
            .btn-write::after, .btn-write-large::after {
                content: '';
                position: absolute;
                top: var(--y, 0);
                left: var(--x, 0);
                width: 200px;
                height: 200px;
                background: radial-gradient(circle closest-side at center, rgba(255,255,255,0.3), transparent);
                transform: translate(-50%, -50%) scale(0);
                transition: transform 0.6s ease;
                pointer-events: none;
            }
            .btn-write:hover::after, .btn-write-large:hover::after {
                transform: translate(-50%, -50%) scale(1);
            }
        `;
document.head.appendChild(style);

AOS.init({ duration: 800, once: true });

tinymce.init({
    selector: '#af-c-editor',
    height: 500,
    menubar: false,
    plugins: 'lists link image table code wordcount fullscreen',
    toolbar: 'undo redo | formatselect | bold italic underline | alignleft aligncenter alignright | bullist numlist outdent indent | link image | code fullscreen',
    branding: false,
    content_style: "body{font-family:'Inter',sans-serif;font-size:16px;}",
    placeholder: "Start writing your amazing story..."
});

document.getElementById('af-c-image').addEventListener('change', function (e) {
    const file = e.target.files[0];
    const img = document.getElementById('af-c-preview-img');
    const container = document.getElementById('af-c-preview');
    const name = document.getElementById('af-c-filename');
    if (file) {
        const reader = new FileReader();
        reader.onload = e => { img.src = e.target.result; container.style.display = 'block'; name.textContent = file.name; };
        reader.readAsDataURL(file);
    } else {
        container.style.display = 'none';
    }
});

document.getElementById('af-c-form').addEventListener('submit', e => {
    e.preventDefault();
    alert('Article created (demo)');
});

// Sample Data
const articles = [
    { title: "The Future of AI in 2025", category: "technology", excerpt: "Explore how artificial intelligence will reshape industries and daily life in the coming year.", author: "Sarah Chen", date: "Nov 10, 2025", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
    { title: "10 Mindfulness Practices for Daily Life", category: "lifestyle", excerpt: "Simple techniques to reduce stress and improve mental clarity in your busy routine.", author: "James Liu", date: "Nov 8, 2025", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
    { title: "Building a Startup: Lessons Learned", category: "business", excerpt: "Real-world advice from founders who survived the startup rollercoaster.", author: "Emma Wilson", date: "Nov 5, 2025", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
    { title: "Hidden Gems of Southeast Asia", category: "travel", excerpt: "Off-the-beaten-path destinations that will take your breath away.", author: "Alex Rivera", date: "Nov 3, 2025", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b795?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", avatar: "https://randomuser.me/api/portraits/men/86.jpg" },
    { title: "The Science of Perfect Pasta", category: "food", excerpt: "Master the art of Italian cooking with these pro tips and secrets.", author: "Maria Rossi", date: "Nov 1, 2025", img: "https://images.unsplash.com/photo-1563379926893-0f7e8b3d6e6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", avatar: "https://randomuser.me/api/portraits/women/22.jpg" },
    { title: "Sleep Better: Science-Backed Tips", category: "health", excerpt: "Improve your sleep quality and wake up refreshed every morning.", author: "Dr. Mark Lee", date: "Oct 30, 2025", img: "https://images.unsplash.com/photo-1541781777318-17d6f7f9a6e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", avatar: "https://randomuser.me/api/portraits/men/45.jpg" }
];

// Render Blogs
const grid = document.getElementById('blogGrid');
const template = document.getElementById('blogTemplate');

articles.forEach((art, i) => {
    const clone = template.content.cloneNode(true);
    const card = clone.querySelector('.forge-blog-card');
    card.querySelector('.forge-blog-img').src = art.img;
    card.querySelector('.forge-category-badge').textContent = art.category.charAt(0).toUpperCase() + art.category.slice(1);
    card.querySelector('.forge-blog-title').textContent = art.title;
    card.querySelector('.forge-blog-excerpt').textContent = art.excerpt;
    card.querySelector('.forge-author-name').textContent = art.author;
    card.querySelector('.forge-date').textContent = art.date;
    card.querySelector('.forge-avatar').src = art.avatar;
    card.querySelector('.forge-read-more').href = `#article-${i}`;
    card.style.transitionDelay = `${i * 0.1}s`;
    grid.appendChild(clone);
});

// Stagger Animation on Load
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.forge-blog-card').forEach(card => {
    observer.observe(card);
});

// 3D Tilt
VanillaTilt.init(document.querySelectorAll(".forge-blog-card"), {
    max: 8,
    speed: 400,
    glare: true,
    "max-glare": 0.3,
});

// Search
document.getElementById('searchInput').addEventListener('input', function (e) {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll('.forge-blog-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(term) ? 'flex' : 'none';
    });
});

// Category Filter
document.querySelectorAll('.forge-pill').forEach(pill => {
    pill.addEventListener('click', function () {
        document.querySelectorAll('.forge-pill').forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        const cat = this.getAttribute('data-category');
        document.querySelectorAll('.forge-blog-card').forEach(card => {
            const cardCat = card.querySelector('.forge-category-badge').textContent.toLowerCase();
            card.style.display = (cat === 'all' || cardCat === cat) ? 'flex' : 'none';
        });
    });
});

// Progress Bar
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progressBar').style.width = scrolled + '%';
});

// Floating Particles
function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('forge-particle');
    particle.style.width = Math.random() * 5 + 'px';
    particle.style.height = particle.style.width;
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = Math.random() * 20 + 10 + 's';
    document.getElementById('particles').appendChild(particle);
    setTimeout(() => particle.remove(), 30000);
}
setInterval(createParticle, 300);

// Dark Mode
const toggle = document.getElementById('themeToggle');
const sun = document.getElementById('sunIcon');
const moon = document.getElementById('moonIcon');
toggle.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    sun.style.display = isDark ? 'none' : 'block';
    moon.style.display = isDark ? 'block' : 'none';
});
AOS.init({ duration: 800, once: true });

// Reading progress
window.addEventListener('scroll', () => {
    const article = document.querySelector('.af-article-body');
    const rect = article.getBoundingClientRect();
    const articleHeight = article.offsetHeight;
    const scrolled = window.innerHeight - rect.top;
    const progress = Math.min(Math.max(scrolled / articleHeight, 0), 1) * 100;
    document.getElementById('readingProgress').style.width = progress + '%';
});