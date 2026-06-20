/* =============================================
   PREMIUM PORTFOLIO - JAVASCRIPT
   ============================================= */

// ============= LOADING SCREEN =============
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingPercent = document.getElementById('loadingPercent');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 100) progress = 100;
        loadingPercent.textContent = Math.floor(progress);
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.style.animation = 'fadeOut 0.8s ease-in-out forwards';
            }, 300);
        }
    }, 200);
});

// ============= CUSTOM CURSOR =============
const isTouchDevice = () => {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
};

const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower && !isTouchDevice()) {
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    const animateCursor = () => {
        followerX += (mouseX - followerX) * 0.2;
        followerY += (mouseY - followerY) * 0.2;
        
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover effects
    document.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
            cursorFollower.style.width = '50px';
            cursorFollower.style.height = '50px';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
            cursorFollower.style.width = '40px';
            cursorFollower.style.height = '40px';
        }
    });
} else if (!isTouchDevice()) {
    // Fallback for non-touch devices without cursor elements
    document.body.style.cursor = 'auto';
}

// ============= NAVIGATION =============
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container') && navMenu?.classList.contains('active')) {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }
});

// Navbar scroll effect
let lastScrollY = 0;
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }
    
    // Close mobile menu on scroll
    if (Math.abs(window.scrollY - lastScrollY) > 50) {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }
    lastScrollY = window.scrollY;
    
    updateActiveNavLink();
}, { passive: true });

// ============= ACTIVE NAV LINK TRACKING =============
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// ============= TYPING ANIMATION =============
const typingText = document.getElementById('typingText');
const roles = [
    'Full Stack Developer',
    'Software Engineer',
    'MERN Stack Developer',
    'AI Enthusiast',
    'Problem Solver'
];

let currentRoleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function updateTypingText() {
    const currentRole = roles[currentRoleIndex];
    const displayText = isDeleting 
        ? currentRole.substring(0, currentCharIndex - 1)
        : currentRole.substring(0, currentCharIndex + 1);

    if (typingText) {
        typingText.textContent = displayText;
    }

    if (!isDeleting && currentCharIndex === currentRole.length) {
        setTimeout(() => {
            isDeleting = true;
            updateTypingText();
        }, 2000);
        return;
    }

    if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        updateTypingText();
        return;
    }

    if (isDeleting) {
        currentCharIndex--;
    } else {
        currentCharIndex++;
    }

    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(updateTypingText, typingSpeed);
}

updateTypingText();

// ============= COUNTER ANIMATION =============
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statCard = entry.target;
            const target = parseFloat(statCard.getAttribute('data-target'));
            const counter = statCard.querySelector('.counter');
            
            if (counter && !counter.hasAttribute('data-animated')) {
                counter.setAttribute('data-animated', 'true');
                animateCounter(counter, target);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card').forEach(card => {
    observer.observe(card);
});

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.floor(target);
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// ============= SCROLL REVEAL ANIMATION =============
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// ============= SKILL PROGRESS ANIMATION =============
const skillProgresses = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillProgresses.forEach(progress => {
    skillObserver.observe(progress);
});

// ============= PROJECT MODAL =============
const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

const projectData = {
    1: {
        title: 'Hybrid Semantic Search Engine for Legal Rights Awareness',
        description: 'AI-powered legal information retrieval system combining TF-IDF keyword search and transformer-based semantic search to enhance legal rights awareness and accessibility.',
        features: [
            'Hybrid Search (TF-IDF + Semantic)',
            'Transformer-based NLP Processing',
            'Legal Rights Database',
            'Fast Query Processing',
            'User-Friendly Interface'
        ],
        technologies: ['Python', 'Streamlit', 'Scikit-Learn', 'Sentence Transformers', 'NumPy'],
        details: 'This innovative project combines traditional keyword-based TF-IDF search with modern transformer-based semantic search to provide accurate and relevant legal information. It processes natural language queries and returns the most contextually relevant legal rights information.'
    },
    2: {
        title: 'PulseMap – AI-Powered Health Assessment Platform',
        description: 'Revolutionary healthcare platform with 3D human model visualization, AI-powered consultation, multilingual support, QR-based reports, and comprehensive health tracking.',
        features: [
            '3D Human Pain Mapping',
            'AI Health Consultation',
            'Voice Input Support',
            'QR-based Medical Reports',
            'Health Tracking Dashboard',
            'Multilingual Interface'
        ],
        technologies: ['React.js', 'TypeScript', 'Three.js', 'React Three Fiber', 'Zustand'],
        details: 'PulseMap is a full-stack healthcare solution that leverages 3D visualization and AI consultation to provide users with personalized health assessments. The platform includes advanced features like voice support, generating shareable QR reports, and real-time health tracking.'
    },
    3: {
        title: 'Restaurant Reservation System',
        description: 'Full-stack MERN application for seamless restaurant reservation management with user authentication, booking history, and real-time availability updates.',
        features: [
            'User Authentication',
            'Real-time Availability',
            'Booking Management',
            'Admin Dashboard',
            'Email Notifications',
            'Responsive Design'
        ],
        technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
        details: 'A complete MERN stack application that allows users to search restaurants, check real-time availability, and make reservations. The system includes secure authentication, booking history, and an admin panel for restaurant management.'
    },
    4: {
        title: 'Sell Agro Buy – Farmer Management System',
        description: 'Database-driven agricultural platform connecting farmers with buyers, featuring comprehensive product catalogs and farmer management systems.',
        features: [
            'Product Database Management',
            'Farmer Profiles',
            'Inventory Tracking',
            'Transaction Records',
            'Search & Filter',
            'Reporting System'
        ],
        technologies: ['SQL', 'DBMS', 'Backend Architecture'],
        details: 'A robust database-driven solution designed to streamline agricultural commerce by connecting farmers directly with buyers. The system manages farmer profiles, product inventories, and transactions efficiently.'
    }
};

function openProjectModal(projectId) {
    const project = projectData[projectId];
    
    modalBody.innerHTML = `
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        
        <h3>Features</h3>
        <ul>
            ${project.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        
        <h3>Technologies Used</h3>
        <div class="modal-tech">
            ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
        </div>
        
        <h3>Project Details</h3>
        <p>${project.details}</p>
        
        <h3>Links</h3>
        <p>
            <a href="https://github.com" style="color: #38BDF8; text-decoration: none; margin-right: 1rem;">GitHub Repository →</a>
            <a href="#" style="color: #7C3AED; text-decoration: none;">Live Demo →</a>
        </p>
    `;
    
    projectModal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        closeProjectModal();
    }
});

// ============= THEME TOGGLE =============
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const htmlElement = document.documentElement;

// Check saved theme preference
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeIcon.textContent = '☀️';
}

themeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLightMode = document.body.classList.contains('light-mode');
    
    themeIcon.textContent = isLightMode ? '☀️' : '🌙';
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});

// ============= BACK TO TOP BUTTON =============
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn?.classList.add('show');
    } else {
        backToTopBtn?.classList.remove('show');
    }
});

backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============= NOTIFICATION SYSTEM =============
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        border-radius: 8px;
        z-index: 10001;
        animation: slideInDown 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============= SMOOTH SCROLL BEHAVIOR =============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============= PARALLAX EFFECT =============
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
});

// ============= RESUME DOWNLOAD =============
// Resume download is now handled directly via the anchor tag with download attribute

// ============= TILT ANIMATION ON PROJECT CARDS =============
const projectCards = document.querySelectorAll('.project-card');

if (!isTouchDevice()) {
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

// ============= SCROLL PROGRESS INDICATOR =============
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // You can use this for a progress bar if needed
    // Update progress bar element here
});

// ============= CERTIFICATE VERIFICATION =============
document.querySelectorAll('.btn-small').forEach(btn => {
    if (btn.textContent === 'Verify') {
        btn.addEventListener('click', () => {
            showNotification('Verification link has been opened in a new window.', 'info');
            window.open('#', '_blank');
        });
    }
});

// ============= DYNAMIC EMAIL LINK =============
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', (e) => {
        // Allow default behavior for actual email clients
        showNotification('Opening your email client...', 'info');
    });
});

// ============= INTERSECTION OBSERVER FOR ANIMATIONS =============
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    animationObserver.observe(section);
});

// ============= PERFORMANCE OPTIMIZATION =============
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Scroll-related calculations here
    }, 100);
}, { passive: true });

// ============= ACCESSIBILITY =============
// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal?.classList.contains('active')) {
        closeProjectModal();
    }
});

// ============= INITIALIZATION =============
// Detect mobile device and prevent zoom on double-tap
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Prevent text selection on rapid taps
document.addEventListener('selectstart', (e) => {
    if (e.target.closest('button') || e.target.closest('a')) {
        e.preventDefault();
    }
});

// Viewport height fix for mobile browsers
const setViewportHeight = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
};

setViewportHeight();
window.addEventListener('resize', setViewportHeight);
window.addEventListener('orientationchange', setViewportHeight);

console.log('Portfolio loaded successfully! 🚀');
console.log('Designed with passion and innovation by Sanjana H S');
