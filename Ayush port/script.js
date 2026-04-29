// Prevent browser from restoring scroll position on refresh
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// ===================== LOADING SCREEN =====================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loadingScreen');
        if (loader) loader.classList.add('hidden');
    }, 2000);
});

// Theme toggle removed


// ===================== HAMBURGER MENU =====================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
        });
    });
}

// ===================== TOAST NOTIFICATION =====================
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// Show toast on resume download click
document.querySelector('.resume-download')?.addEventListener('click', () => {
    showToast('Resume downloading...');
});

document.querySelector('.resume-view')?.addEventListener('click', () => {
    showToast('Opening resume in new tab...');
});

// Particle click effect removed

// ===================== CONTACT FORM =====================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Email validation
        const emailInput = document.getElementById('contactEmail');
        const email = emailInput ? emailInput.value.trim() : '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address. ❌');
            return;
        }

        // 60-second Cooldown Check
        const lastSubmit = localStorage.getItem('lastFormSubmit');
        if (lastSubmit && (Date.now() - parseInt(lastSubmit)) < 60000) {
            showToast('Please wait a minute before sending another message. ⏳');
            return;
        }

        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;

        // Visual feedback
        btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
        btn.disabled = true;

        const formData = new FormData(contactForm);

        fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                showToast('Message sent successfully! 🎉');
                localStorage.setItem('lastFormSubmit', Date.now().toString());
                contactForm.reset();
            } else {
                showToast('Oops! There was a problem. ❌');
            }
        }).catch(error => {
            showToast('Connection error. Please try again. ❌');
        }).finally(() => {
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 2000);
        });
    });
}


// ===================== TYPEWRITER EFFECT =====================
const typewriterEl = document.getElementById('typewriter-text');
const typewriterText = "Software Developer. I build efficient, scalable, and user-friendly applications exploring modern technologies.";
let charIndex = 0;

function typeWriter() {
    if (charIndex < typewriterText.length) {
        typewriterEl.textContent += typewriterText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 40);
    }
}

// Start typing after loading screen starts fading
setTimeout(typeWriter, 2200);

// ===================== STATS COUNTER =====================
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

// ===================== SCROLL REVEAL SYSTEM =====================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Once revealed, no need to keep observing
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

document.addEventListener('DOMContentLoaded', () => {
    // Select all elements tagged for reveal
    const revealItems = document.querySelectorAll('.reveal-item');
    revealItems.forEach(item => revealObserver.observe(item));

    // Automatically reveal hero items after loading screen (to ensure "blur to fade" is seen)
    setTimeout(() => {
        document.querySelectorAll('#home .reveal-item').forEach(item => {
            item.classList.add('active');
            revealObserver.unobserve(item);
        });
    }, 2200);

    // 3D Tilt Effect for Feature Cards
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        let isCardTracking = false;
        let enterTimeout;

        card.addEventListener('mousemove', (e) => {
            if (!isCardTracking) {
                window.requestAnimationFrame(() => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    // Calculate rotation. Max 8 degrees.
                    const rotateX = ((y - centerY) / centerY) * -8;
                    const rotateY = ((x - centerX) / centerX) * 8;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                    isCardTracking = false;
                });
                isCardTracking = true;
            }
        }, { passive: true });

        card.addEventListener('mouseleave', () => {
            clearTimeout(enterTimeout);
            // Revert back smoothly
            card.style.transition = 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
        });

        card.addEventListener('mouseenter', () => {
            // Quick ease-in when mouse enters
            card.style.transition = 'transform 0.1s ease-out';
            // Remove transition while actively moving the mouse so it perfectly syncs with the cursor
            enterTimeout = setTimeout(() => {
                card.style.transition = 'none';
            }, 100);
        });
    });

    // Dynamic Mouse Tracking for Background Grid & Glow Blob
    let isBgTracking = false;
    document.addEventListener('mousemove', (e) => {
        if (!isBgTracking) {
            window.requestAnimationFrame(() => {
                document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
                document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
                isBgTracking = false;
            });
            isBgTracking = true;
        }
    }, { passive: true });

    // Navbar and Back-to-Top scroll effects
    const navbar = document.querySelector('.navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Project Carousel Slider Logic
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (track && prevBtn && nextBtn) {
        // Find width dynamically
        const getScrollAmount = () => track.querySelector('.project-card').offsetWidth + 24; // Width + JS gap

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });

        // Keyboard navigation
        const handleKeyScroll = (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
            }
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
            }
        };

        track.parentElement.addEventListener('mouseenter', () => {
            document.addEventListener('keydown', handleKeyScroll);
        });

        track.parentElement.addEventListener('mouseleave', () => {
            document.removeEventListener('keydown', handleKeyScroll);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // offset for navbar
                    behavior: 'smooth'
                });
            }
        });
    });
});
