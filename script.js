
function sendMail(){
    let parms = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    return emailjs.send("service_mg6w83q", "template_03xb3as", parms)
        .then(function(response) {
            console.log("Email sent successfully:", response);
            return { success: true, response: response };
        })
        .catch(function(error) {
            console.error("Email sending failed:", error);
            return { success: false, error: error };
        });
}


// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Dynamic navbar hide/show on scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (window.innerWidth > 768) {
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});


// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.card, .stat-card, .section').forEach(el => {
    observer.observe(el);
});

// Mobile menu toggle
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }
}

// Initialize mobile menu
setupMobileMenu();

// Typing effect for hero subtitle
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Apply typing effect to hero subtitle
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const originalText = heroSubtitle.textContent;
    setTimeout(() => {
        typeWriter(heroSubtitle, originalText, 50);
    }, 1000);
}

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Dynamic photo effects
const profilePhoto = document.querySelector('.profile-photo');
if (profilePhoto) {
    // Mouse follow effect
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        const rotateX = (mouseY - 0.5) * 20;
        const rotateY = (mouseX - 0.5) * -20;

        profilePhoto.style.transform = `scale(1.05) rotate(5deg) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    // Reset on mouse leave
    profilePhoto.addEventListener('mouseleave', function() {
        profilePhoto.style.transform = 'scale(1.05) rotate(5deg)';
    });

    // Click effect
    profilePhoto.addEventListener('click', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'float 6s ease-in-out infinite';
        }, 100);
    });
}

// 3D card effects
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        this.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0px) rotateX(0deg) rotateY(0deg)';
    });
});

// Form validation and submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Simple validation
        const inputs = this.querySelectorAll('input, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ff6b6b';
                isValid = false;
            } else {
                input.style.borderColor = '#4ecdc4';
            }
        });

        if (isValid) {
            // Simulate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Message envoyé !';
            submitBtn.style.background = '#4ecdc4';

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                this.reset();
                inputs.forEach(input => input.style.borderColor = '#e5e5e5');
            }, 3000);
        }
    });
}

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function toggleTheme() {
    body.classList.toggle('light-theme');

    const icon = themeToggle.querySelector('i');
    if (body.classList.contains('light-theme')) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'light');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-theme');
    themeToggle.querySelector('i').className = 'fas fa-sun';
}

themeToggle.addEventListener('click', toggleTheme);

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .hamburger {
        display: none;
    }

    .mobile-menu {
        position: fixed;
        top: 100%;
        left: 0;
        width: 100%;
        background: #1a1a1a;
        transform: translateY(-100%);
        transition: transform 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 999;
        border-top: 1px solid #2a2a2a;
    }

    .mobile-menu-open {
        transform: translateY(0);
    }

    .mobile-menu ul {
        flex-direction: column;
        padding: 20px;
        margin: 0;
    }

    .mobile-menu li {
        margin: 15px 0;
        text-align: center;
    }

    .card, .stat-card, .section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .card.animate-in, .stat-card.animate-in, .section.animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    .loaded .hero-content {
        animation: fadeInUp 1s ease-out;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (max-width: 768px) {
        .hamburger {
            display: flex !important;
        }
    }
`;

// Toggle add forms
document.getElementById('add-experience-btn')?.addEventListener('click', function() {
    const form = document.getElementById('add-experience-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
});

document.getElementById('add-project-btn')?.addEventListener('click', function() {
    const form = document.getElementById('add-project-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
});

// Download CV functionality removed - now opens in new tab

document.getElementById('add-certificate-btn')?.addEventListener('click', function() {
    const form = document.getElementById('add-certificate-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
});

document.head.appendChild(style);

// Language toggle functionality
const translations = {
    en: {
        "title": "Portfolio Issam Rouached",
        "portfolio-title": "My Portfolio",
        "nav-home": "Home",
        "nav-experience": "Experience",
        "nav-projects": "Projects",
        "nav-certifications": "Certifications",
        "nav-contact": "Contact",
        "hero-name": "Issam Rouached",
        "hero-subtitle": "DevOps Engineer, SRE & Photographer",
        "hero-description": "Passionate about DevOps, Site Reliability Engineering, and capturing moments through photography.",
        "btn-projects": "View My Projects",
        "btn-contact": "Contact Me",
        "btn-cv": "Download CV",
        "stat-projects": "Projects Completed",
        "stat-certifications": "Certifications",
        "stat-experience": "Years Experience",
        "stat-skills": "Skills",
        "section-services": "My Services",
        "service-devops": "DevOps Engineering",
        "service-devops-desc": "Automating deployment pipelines, managing cloud infrastructure, and ensuring reliable system operations.",
        "service-sre": "Site Reliability Engineering",
        "service-sre-desc": "Ensuring high availability, monitoring systems, and implementing best practices for system reliability.",
        "service-photography": "Photography",
        "service-photography-desc": "Capturing moments and creating visual stories through professional photography services.",
        "btn-view": "View",
        "section-experience": "Professional Experience",
        "section-projects": "Completed Projects",
        "section-certifications": "Certifications",
        "section-contact": "Contact Me",
        "form-name": "Your Name",
        "form-email": "Your Email",
        "form-message": "Your Message",
        "btn-send": "Send",
        "footer-text": "&copy; 2025 My Personal Website. Created by Rouached Issam."
    },
    fr: {
        "title": "Portfolio Issam Rouached",
        "portfolio-title": "Mon Portfolio",
        "nav-home": "Accueil",
        "nav-experience": "Expérience",
        "nav-projects": "Projets",
        "nav-certifications": "Certifications",
        "nav-contact": "Contact",
        "hero-name": "Issam Rouached",
        "hero-subtitle": "Ingénieur DevOps, SRE & Photographe",
        "hero-description": "Passionné par DevOps, l'ingénierie de la fiabilité des sites et la capture de moments à travers la photographie.",
        "btn-projects": "Voir mes projets",
        "btn-contact": "Me contacter",
        "btn-cv": "Télécharger CV",
        "stat-projects": "Projets terminés",
        "stat-certifications": "Certifications",
        "stat-experience": "Années d'expérience",
        "stat-skills": "Compétences",
        "section-services": "Mes Services",
        "service-devops": "Ingénierie DevOps",
        "service-devops-desc": "Automatisation des pipelines de déploiement, gestion de l'infrastructure cloud et assurance des opérations système fiables.",
        "service-sre": "Ingénierie de fiabilité des sites",
        "service-sre-desc": "Assurer une haute disponibilité, surveiller les systèmes et mettre en œuvre les meilleures pratiques pour la fiabilité des systèmes.",
        "service-photography": "Photographie",
        "service-photography-desc": "Capturer des moments et créer des histoires visuelles à travers des services de photographie professionnelle.",
        "btn-view": "Voir",
        "section-experience": "Expérience professionnelle",
        "section-projects": "Projets réalisés",
        "section-certifications": "Certifications",
        "section-contact": "Me contacter",
        "form-name": "Votre nom",
        "form-email": "Votre email",
        "form-message": "Votre message",
        "btn-send": "Envoyer",
        "footer-text": "&copy; 2025 Mon site personnel. Créé par Rouached Issam."
    }
};

// Function to switch language
function switchLanguage(lang) {
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('data-lang', lang);
    htmlElement.setAttribute('lang', lang);

    // Update all elements with data-lang attributes
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Update title
    document.title = translations[lang]['title'];

    // Save language preference
    localStorage.setItem('preferredLanguage', lang);
}

// Initialize language toggle
function initLanguageToggle() {
    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', function() {
            const currentLang = document.documentElement.getAttribute('data-lang') || 'en';
            const newLang = currentLang === 'en' ? 'fr' : 'en';
            switchLanguage(newLang);

            // Update button icon and class based on language
            const icon = this.querySelector('i');
            if (newLang === 'fr') {
                icon.className = 'fas fa-flag';
                this.title = 'Français';
                this.classList.add('fr');
                this.classList.remove('en');
            } else {
                icon.className = 'fas fa-globe';
                this.title = 'English';
                this.classList.add('en');
                this.classList.remove('fr');
            }
        });
    }

    // Load saved language preference
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    switchLanguage(savedLang);

    // Set initial button state
    const langToggleBtnInit = document.getElementById('lang-toggle');
    if (langToggleBtnInit) {
        const icon = langToggleBtnInit.querySelector('i');
        if (savedLang === 'fr') {
            icon.className = 'fas fa-flag';
            langToggleBtnInit.title = 'Français';
            langToggleBtnInit.classList.add('fr');
        } else {
            icon.className = 'fas fa-globe';
            langToggleBtnInit.title = 'English';
            langToggleBtnInit.classList.add('en');
        }
    }
}

// Initialize language functionality
initLanguageToggle();
