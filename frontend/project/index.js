// Homepage with animations and interactivity
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    setupEventListeners();
});

function initializeAnimations() {
    // Fade in animation for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '0';
        hero.style.animation = 'fadeIn 1s ease-in forwards';
    }

    // Stagger animation for card elements
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animation = `slideUp 0.6s ease-out ${index * 0.15}s forwards`;
        card.style.opacity = '0';
    });
}

function setupEventListeners() {
    // Button click handler
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', handleButtonClick);
        btn.addEventListener('mouseenter', addHoverEffect);
        btn.addEventListener('mouseleave', removeHoverEffect);
    });

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
}

function handleButtonClick(e) {
    console.log('Button clicked:', e.target.textContent);
    // Add ripple effect
    createRipple(e);
}

function createRipple(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    e.target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}

function addHoverEffect(e) {
    e.target.style.transform = 'translateY(-2px)';
    e.target.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
}

function removeHoverEffect(e) {
    e.target.style.transform = 'translateY(0)';
    e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
}

function smoothScroll(e) {
    e.preventDefault();
    const target = document.querySelector(e.target.getAttribute('href'));
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add CSS animations
const styles = document.createElement('style');
styles.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .btn {
        transition: all 0.3s ease;
        cursor: pointer;
    }
    
    .ripple {
        display: block;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255,255,255,0.6);
        transform: scale(1);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            width: 100px;
            height: 100px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(styles);