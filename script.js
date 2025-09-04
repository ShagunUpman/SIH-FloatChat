// Page Loader
window.addEventListener('load', () => {
  const loader = document.getElementById('pageLoader');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500);
  }, 1000);
});

// Custom Cursor
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  
  setTimeout(() => {
    cursorFollower.style.left = e.clientX - 20 + 'px';
    cursorFollower.style.top = e.clientY - 20 + 'px';
  }, 100);
});

// Cursor hover effects
const interactiveElements = document.querySelectorAll('a, button, .article-card');
interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(1.5) translate(-50%, -50%)';
    cursorFollower.style.transform = 'scale(1.5) translate(-50%, -50%)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1) translate(-50%, -50%)';
    cursorFollower.style.transform = 'scale(1) translate(-50%, -50%)';
  });
});

// Floating Particles
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
    particlesContainer.appendChild(particle);
  }
}
createParticles();

// Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

// Counter Animation
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000;
  const startTime = performance.now();
  
  function updateCounter(currentTime) {
    const elapsedTime = currentTime - startTime;
    const progress = Math.min(elapsedTime / duration, 1);
    
    const currentValue = Math.floor(progress * target);
    element.textContent = currentValue + (target > 99 ? '+' : '');
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }
  
  requestAnimationFrame(updateCounter);
}

const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('.stat-number');
      counters.forEach((counter, index) => {
        setTimeout(() => animateCounter(counter), index * 200);
      });
      statsObserver.unobserve(entry.target);
    }
  });
});

if (statsSection) {
  statsObserver.observe(statsSection);
}

// Smooth scrolling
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

// Dynamic card tilt effect
class TiltCard {
  constructor(element) {
    this.element = element;
    this.mouseMoveHandler = this.handleMouseMove.bind(this);
    this.mouseLeaveHandler = this.handleMouseLeave.bind(this);
    
    this.element.addEventListener('mousemove', this.mouseMoveHandler);
    this.element.addEventListener('mouseleave', this.mouseLeaveHandler);
  }
  
  handleMouseMove(e) {
    const bounds = this.element.getBoundingClientRect();
    const mouseX = e.clientX - bounds.left;
    const mouseY = e.clientY - bounds.top;
    
    const centerX = bounds.width / 2;
    const centerY = bounds.height / 2;
    
    const rotateX = ((mouseY - centerY) / centerY) * -10;
    const rotateY = ((mouseX - centerX) / centerX) * 10;
    
    this.element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }
  
  handleMouseLeave() {
    this.element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  }
}

document.querySelectorAll('.article-card').forEach(card => new TiltCard(card));
