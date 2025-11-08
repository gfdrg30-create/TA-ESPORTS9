// Loading Screen - New Simple Version
(function() {
    const loader = document.getElementById('loader');
    const progressBar = document.getElementById('progressBar');
    const loaderSubtitle = document.querySelector('.loader-subtitle');
    
    if (!loader || !progressBar) {
        document.body.style.overflow = '';
        return;
    }
    
    // Show loader
    loader.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Progress animation
    let progress = 0;
    const duration = 5000;
    const interval = 50;
    const increment = 100 / (duration / interval);
    
    progressBar.style.width = '0%';
    
    const progressInterval = setInterval(() => {
        progress += increment;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        
        // Update subtitle
        if (loaderSubtitle) {
            if (progress < 30) {
                loaderSubtitle.textContent = 'Initializing...';
            } else if (progress < 60) {
                loaderSubtitle.textContent = 'Loading Team Data...';
            } else if (progress < 90) {
                loaderSubtitle.textContent = 'Preparing Elite Squad...';
            } else if (progress < 100) {
                loaderSubtitle.textContent = 'Almost Ready...';
            } else {
                loaderSubtitle.textContent = 'Ready!';
                clearInterval(progressInterval);
            }
        }
        
        if (progress >= 100) {
            progressBar.style.width = '100%';
            clearInterval(progressInterval);
        }
    }, interval);
    
    // Hide after 5 seconds
    setTimeout(() => {
        // Add hidden class and set styles
        loader.classList.add('hidden');
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        loader.style.pointerEvents = 'none';
        document.body.style.overflow = '';
        
        // Remove loader after transition
        setTimeout(() => {
            loader.style.display = 'none';
            loader.style.zIndex = '-1';
        }, 500);
    }, duration);
})();

// Detect mobile device (cached)
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
const isSmallScreen = window.innerWidth <= 768;

// Performance utilities
const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Cache DOM elements
const domCache = {
    memberCards: null,
    navLinks: null,
    sections: null,
    modal: null,
    form: null
};

const getCachedElements = () => {
    if (!domCache.memberCards) {
        domCache.memberCards = document.querySelectorAll('.member-card');
    }
    if (!domCache.navLinks) {
        domCache.navLinks = document.querySelectorAll('.nav-link');
    }
    if (!domCache.sections) {
        domCache.sections = document.querySelectorAll('section[id]');
    }
    if (!domCache.modal) {
        domCache.modal = document.getElementById('playerModal');
    }
    if (!domCache.form) {
        domCache.form = document.getElementById('joinForm');
    }
    return domCache;
};

// Animate team member cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: isMobile ? '0px 0px -30px 0px' : '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate-in');
            }, index * (isMobile ? 50 : 100));
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Player Data
const playerData = {
    'TA_NATIK': {
        role: 'FREE MAN, ALL ROUNDER',
        age: '16',
        discord: '@natikyt89',
        initial: 'N'
    },
    'TA_VISHAL': {
        role: 'SUPPORTER',
        age: '19',
        discord: 'ta_vishal',
        initial: 'V'
    },
    'TA_IJGAMER': {
        role: 'RUSHER',
        age: '17',
        discord: 'shankar3142',
        initial: 'I'
    },
    'TA_EDITION3': {
        role: 'FRAGGER',
        age: '17',
        discord: 'c9edition3',
        initial: 'E'
    },
    'TAZxieman': {
        role: 'PRIMARY RUSHER',
        age: '17',
        discord: 'stronger0378',
        initial: 'Z'
    },
    'TA_POOKIE': {
        role: 'IGL, RUSHER',
        age: '16',
        discord: 'hunter059457',
        initial: 'P'
    },
    'TA_LEOPARD': {
        role: 'SUPPORTER',
        age: '19',
        discord: 'LEOPARD07556',
        initial: 'L'
    },
    'TA_S.B.STAR': {
        role: 'SNIPER + IGL',
        age: '17',
        discord: 's.b.star',
        initial: 'S'
    }
};

// Store click position globally
let clickPosition = { x: null, y: null };

// Modal Functions
function openPlayerModal(memberName, clickX = null, clickY = null) {
    const modal = document.getElementById('playerModal');
    if (!modal) return;
    
    // Store click position if provided
    if (clickX !== null && clickY !== null) {
        clickPosition.x = clickX;
        clickPosition.y = clickY;
    } else {
        // If no coordinates provided, try to use stored position
        // But don't overwrite if we have new coordinates
        if (clickPosition.x === null || clickPosition.y === null) {
            // No position available, will center later
        }
    }
    
    // Close any existing modal first
    if (modal.classList.contains('active')) {
        closePlayerModal();
        // Wait for close animation and reset positioning
        setTimeout(() => {
            // Reset modal content styles before reopening
            const modalContent = modal.querySelector('.modal-content');
            if (modalContent) {
                const isMobile = window.innerWidth <= 768;
                modalContent.style.top = '';
                modalContent.style.left = '';
                modalContent.style.right = '';
                modalContent.style.bottom = '';
                if (isMobile) {
                    modalContent.style.transform = 'translate(-50%, -50%) scale(0.8)';
                } else {
                    modalContent.style.transform = 'scale(0.8)';
                }
                modalContent.classList.remove('custom-position');
            }
            openPlayerModal(memberName, clickX, clickY);
        }, 350);
        return;
    }
    
    const playerInfo = playerData[memberName];
    
    if (!playerInfo) {
        // For players without data, show basic info
        console.warn('Player data not found for:', memberName);
        return;
    }
    
    // Update modal content - ensure all elements exist
    const modalPlayerName = document.getElementById('modalPlayerName');
    const modalRole = document.getElementById('modalRole');
    const modalAge = document.getElementById('modalAge');
    const modalDiscord = document.getElementById('modalDiscord');
    const modalAvatar = document.getElementById('modalAvatar');
    const modalHeader = modal.querySelector('.modal-header');
    const modalBody = modal.querySelector('.modal-body');
    
    // Ensure elements exist
    if (!modalPlayerName || !modalRole || !modalAge || !modalDiscord || !modalAvatar) {
        console.error('Modal elements not found!', { modalPlayerName, modalRole, modalAge, modalDiscord, modalAvatar });
        return;
    }
    
    // Populate data
    modalPlayerName.textContent = memberName;
    modalRole.textContent = playerInfo.role || 'N/A';
    modalAge.textContent = (playerInfo.age || 'N/A') + ' years';
    modalDiscord.textContent = playerInfo.discord || 'N/A';
    modalAvatar.textContent = playerInfo.initial || memberName.charAt(0);
    
    // Ensure header and body are visible
    if (modalHeader) {
        modalHeader.style.display = 'block';
        modalHeader.style.visibility = 'visible';
        modalHeader.style.opacity = '1';
    }
    if (modalBody) {
        modalBody.style.display = 'block';
        modalBody.style.visibility = 'visible';
        modalBody.style.opacity = '1';
    }
    
    console.log('Modal data populated:', { memberName, playerInfo, modalPlayerName: modalPlayerName.textContent });
    
    // Save current scroll position BEFORE locking
    const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
    
    // Lock body scroll but allow modal to scroll
    // Use a more reliable method that doesn't affect modal positioning
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    
    // Store scroll position for restoration
    document.body.dataset.scrollY = scrollY.toString();
    
    // Get modal content element
    const modalContent = modal.querySelector('.modal-content');
    const scrollUpBtn = document.getElementById('scrollUpBtn');
    const scrollDownBtn = document.getElementById('scrollDownBtn');
    
    // Scroll modal to top
    if (modalContent) {
        modalContent.scrollTop = 0;
        // Ensure modal content is scrollable
        modalContent.style.overflowY = 'scroll';
        modalContent.style.overflowX = 'hidden';
        modalContent.style.pointerEvents = 'auto';
        modalContent.style.touchAction = 'pan-y';
        
        // Enable touch scrolling on mobile
        modalContent.style.webkitOverflowScrolling = 'touch';
        
        // Force scrolling capability
        modalContent.style.maxHeight = Math.min(window.innerHeight - 40, window.innerHeight * 0.85) + 'px';
        modalContent.style.height = 'auto';
        
        // Function to update scroll button visibility
        const updateScrollButtons = () => {
            const scrollTop = modalContent.scrollTop;
            const scrollHeight = modalContent.scrollHeight;
            const clientHeight = modalContent.clientHeight;
            const isScrollable = scrollHeight > clientHeight;
            
            if (isScrollable) {
                modalContent.classList.add('scrollable');
                
                if (scrollUpBtn) {
                    scrollUpBtn.style.opacity = scrollTop > 10 ? '1' : '0.3';
                    scrollUpBtn.style.pointerEvents = scrollTop > 10 ? 'auto' : 'none';
                }
                
                if (scrollDownBtn) {
                    const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
                    scrollDownBtn.style.opacity = !isAtBottom ? '1' : '0.3';
                    scrollDownBtn.style.pointerEvents = !isAtBottom ? 'auto' : 'none';
                }
            } else {
                modalContent.classList.remove('scrollable');
                if (scrollUpBtn) scrollUpBtn.style.opacity = '0';
                if (scrollDownBtn) scrollDownBtn.style.opacity = '0';
            }
        };
        
        // Store handler reference for cleanup
        modalContent._scrollHandler = updateScrollButtons;
        
        // Add scroll event listener
        modalContent.addEventListener('scroll', updateScrollButtons, { passive: true });
        
        // Initial check after content loads and on resize
        setTimeout(updateScrollButtons, 100);
        
        // Update on resize
        const resizeHandler = () => updateScrollButtons();
        window.addEventListener('resize', resizeHandler, { passive: true });
        
        // Store resize handler for cleanup
        modalContent._resizeHandler = resizeHandler;
        
        // Scroll button handlers
        if (scrollUpBtn) {
            scrollUpBtn.addEventListener('click', () => {
                modalContent.scrollBy({ top: -100, behavior: 'smooth' });
            });
        }
        
        if (scrollDownBtn) {
            scrollDownBtn.addEventListener('click', () => {
                modalContent.scrollBy({ top: 100, behavior: 'smooth' });
            });
        }
    }
    
    // Show modal immediately
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.visibility = 'visible';
    modal.classList.add('active');
    
    // Ensure modal content is visible and properly positioned
    if (modalContent) {
        // Get viewport dimensions
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;
        const isMobile = viewportWidth <= 768;
        
        // Responsive sizing
        let maxWidth = isMobile ? Math.min(viewportWidth - 20, 450) : 500;
        let maxHeight = isMobile ? Math.min(viewportHeight - 20, viewportHeight * 0.9) : Math.min(viewportHeight - 40, 600);
        
        // Set fixed positioning and center
        modalContent.style.position = 'fixed';
        modalContent.style.top = '50%';
        modalContent.style.left = '50%';
        modalContent.style.transform = 'translate(-50%, -50%) scale(0.8)';
        modalContent.style.right = 'auto';
        modalContent.style.bottom = 'auto';
        modalContent.style.margin = '0';
        modalContent.style.maxWidth = maxWidth + 'px';
        modalContent.style.maxHeight = maxHeight + 'px';
        modalContent.style.height = 'auto';
        modalContent.style.width = isMobile ? 'calc(100% - 20px)' : '90%';
        modalContent.style.display = 'block';
        modalContent.style.visibility = 'visible';
        modalContent.style.opacity = '1';
        modalContent.style.zIndex = '100000';
        modalContent.style.overflowY = 'scroll';
        modalContent.style.webkitOverflowScrolling = 'touch';
        modalContent.style.touchAction = 'pan-y';
        modalContent.classList.remove('custom-position');
        
        // Scale up after positioning
        setTimeout(() => {
            modalContent.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 50);
    }
    
    // Ensure overlay is visible
    const modalOverlay = modal.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.style.display = 'block';
        modalOverlay.style.zIndex = '99999';
    }
    
    // Ensure close button is visible and clickable - attach handler here
    const closeBtn = document.getElementById('closeModal');
    if (closeBtn) {
        closeBtn.style.display = 'flex';
        closeBtn.style.visibility = 'visible';
        closeBtn.style.opacity = '1';
        closeBtn.style.pointerEvents = 'auto';
        closeBtn.style.zIndex = '100001';
        closeBtn.style.cursor = 'pointer';
        
        // Attach click handler directly here for reliability
        closeBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            closePlayerModal();
        };
    }
    
    // Also ensure overlay can close modal
    if (modalOverlay) {
        modalOverlay.onclick = function(e) {
            if (e.target === modalOverlay) {
                closePlayerModal();
            }
        };
    }
}

function closePlayerModal() {
    const modal = document.getElementById('playerModal');
    if (!modal) return;
    
    // Get modal content
    const modalContent = modal.querySelector('.modal-content');
    
    // Remove scroll event listener if exists
    if (modalContent && modalContent._scrollHandler) {
        modalContent.removeEventListener('scroll', modalContent._scrollHandler);
        modalContent._scrollHandler = null;
    }
    
    // Remove resize handler if exists
    if (modalContent && modalContent._resizeHandler) {
        window.removeEventListener('resize', modalContent._resizeHandler);
        modalContent._resizeHandler = null;
    }
    
    // Hide modal with proper cleanup
    modal.style.opacity = '0';
    modal.style.visibility = 'hidden';
    modal.style.display = 'none';
    modal.classList.remove('active');
    
    // Reset modal positioning styles
    if (modalContent) {
        modalContent.classList.remove('custom-position');
        modalContent.style.top = '';
        modalContent.style.left = '';
        modalContent.style.right = '';
        modalContent.style.bottom = '';
        modalContent.style.transform = '';
        modalContent.style.maxHeight = '';
        modalContent.style.maxWidth = '';
    }
    
    // Hide overlay
    const modalOverlay = modal.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.style.display = 'none';
    }
    
    // Reset click position AFTER animation completes
    setTimeout(() => {
        clickPosition = { x: null, y: null };
    }, 350);
    
    // Restore scroll position
    const scrollY = document.body.dataset.scrollY || document.body.style.top;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    delete document.body.dataset.scrollY;
    
    // Restore scroll position properly
    const scrollValue = scrollY ? parseInt(scrollY.toString().replace(/[^0-9-]/g, '') || '0') : 0;
    if (!isNaN(scrollValue) && scrollValue !== 0) {
        // Use requestAnimationFrame to ensure DOM is ready
        requestAnimationFrame(() => {
            window.scrollTo(0, scrollValue);
        });
    }
    
    // Reset scroll buttons
    const scrollUpBtn = document.getElementById('scrollUpBtn');
    const scrollDownBtn = document.getElementById('scrollDownBtn');
    if (scrollUpBtn) {
        scrollUpBtn.style.opacity = '0';
        scrollUpBtn.style.pointerEvents = 'none';
    }
    if (scrollDownBtn) {
        scrollDownBtn.style.opacity = '0';
        scrollDownBtn.style.pointerEvents = 'none';
    }
    
    // Clear modal content after animation
    setTimeout(() => {
        if (!modal.classList.contains('active')) {
            modal.style.display = '';
        }
    }, 300);
}

// Observe all member cards
document.addEventListener('DOMContentLoaded', () => {
    const memberCards = document.querySelectorAll('.member-card');
    memberCards.forEach(card => {
        observer.observe(card);
    });

    // Touch and click effects - handled by event delegation in initializeWebsite()
    // CSS handles hover effects more efficiently than JS
    // Set tabindex for keyboard navigation
    if (isTouchDevice) {
        memberCards.forEach(card => {
            card.setAttribute('tabindex', '0');
        });
    }

    // Add parallax effect to hero section (desktop only for performance)
    if (!isMobile) {
        let lastScrollY = 0;
        const hero = document.querySelector('.hero');
        
        const updateParallax = throttle(() => {
            const scrolled = window.pageYOffset || window.scrollY;
            
            // Only update if scroll position changed significantly
            if (Math.abs(scrolled - lastScrollY) < 5) {
                return;
            }
            
            lastScrollY = scrolled;
            
            if (hero) {
                requestAnimationFrame(() => {
                    hero.style.transform = `translate3d(0, ${scrolled * 0.3}px, 0)`;
                    hero.style.opacity = Math.max(0, 1 - scrolled / 800);
                });
            }
        }, 16); // ~60fps
        
        window.addEventListener('scroll', updateParallax, { passive: true });
    }


    // Add glow effect on hover for leadership cards (desktop only)
    const leaderItems = document.querySelectorAll('.leader-item');
    if (!isTouchDevice) {
        leaderItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.6)';
                this.style.transform = 'scale(1.05)';
            });

            item.addEventListener('mouseleave', function() {
                this.style.boxShadow = 'none';
                this.style.transform = 'scale(1)';
            });
        });
    }

    // Touch feedback for leadership items on mobile
    if (isTouchDevice) {
        leaderItems.forEach(item => {
            item.setAttribute('tabindex', '0');
            item.addEventListener('touchstart', function() {
                this.style.opacity = '0.8';
            });
            item.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.opacity = '1';
                }, 100);
            });
        });
    }

    // Add continuous rotation animation to avatar glows
    const avatarGlows = document.querySelectorAll('.avatar-glow');
    avatarGlows.forEach((glow, index) => {
        glow.style.animationDelay = `${index * 0.3}s`;
    });

    // Add random movement to background particles effect (optimized - desktop only)
    const backgroundAnimation = document.querySelector('.background-animation');
    if (backgroundAnimation && !isMobile && !isSmallScreen) {
        // Reduced particle count for better performance
        const particleCount = 5; // Reduced from 8
        const fragment = document.createDocumentFragment();
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 3px;
                height: 3px;
                background: rgba(135, 206, 235, 0.3);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: floatParticle ${10 + Math.random() * 4}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
                will-change: transform, opacity;
                transform: translateZ(0);
                pointer-events: none;
                contain: layout style paint;
                backface-visibility: hidden;
            `;
            fragment.appendChild(particle);
        }
        
        backgroundAnimation.appendChild(fragment);
    }
});

// Add CSS animation for floating particles
const style = document.createElement('style');
style.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Single-section (tabbed) behavior
const SECTION_IDS = ['#home', '#members', '#leadership', '#leaderboard', '#apply'];

function showSection(hash) {
    const targetHash = hash && hash.startsWith('#') ? hash : `#${(hash || 'home').replace(/^#/, '')}`;
    const target = document.querySelector(targetHash);

    // Toggle visibility
    SECTION_IDS.forEach(id => {
        const el = document.querySelector(id);
        if (el) el.classList.remove('active');
    });
    if (target) target.classList.add('active');

    // Update nav active
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const activeLink = document.querySelector(`.nav-link[href="${targetHash}"]`);
    if (activeLink) activeLink.classList.add('active');

    // Scroll into view below sticky header (CSS scroll-margin-top handles offset)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    const initial = location.hash && SECTION_IDS.includes(location.hash) ? location.hash : '#home';
    showSection(initial);
});

// Sync on hash change
window.addEventListener('hashchange', () => {
    if (SECTION_IDS.includes(location.hash)) {
        showSection(location.hash);
    }
});

// Navigation: intercept and switch section + update URL without jump
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || !SECTION_IDS.includes(href)) return; // let non-section anchors behave normally

        e.preventDefault();
        showSection(href);

        if (history && history.replaceState) {
            history.replaceState(null, '', href);
        } else {
            window.location.hash = href;
        }
    });
});

// Cursor trail effect disabled for optimal performance
// Commented out to improve performance
if (false && !isTouchDevice) {
    let rafId = null;
    document.addEventListener('mousemove', (e) => {
        if (rafId) return;
        
        rafId = requestAnimationFrame(() => {
            const memberCards = document.querySelectorAll('.member-card');
            memberCards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX;
                const y = e.clientY;
                
                if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
                    const relativeX = x - rect.left;
                    const relativeY = y - rect.top;
                    
                    // Create glow effect at cursor position
                    const glow = document.createElement('div');
                    glow.style.position = 'absolute';
                    glow.style.left = `${relativeX}px`;
                    glow.style.top = `${relativeY}px`;
                    glow.style.width = '20px';
                    glow.style.height = '20px';
                    glow.style.borderRadius = '50%';
                    glow.style.background = 'radial-gradient(circle, rgba(255, 215, 0, 0.6) 0%, transparent 70%)';
                    glow.style.pointerEvents = 'none';
                    glow.style.transform = 'translate(-50%, -50%)';
                    glow.style.zIndex = '10';
                    card.style.position = 'relative';
                    card.appendChild(glow);
                    
                    setTimeout(() => {
                        glow.remove();
                    }, 300);
                }
            });
            rafId = null;
        });
    });
}

// Optimize typing effect for mobile
const heroTitle = document.querySelector('.hero-title');
if (heroTitle && !isMobile) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    const typeWriter = () => {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 500);
}

// Date and Greeting Functions
function updateDateAndGreeting() {
    const dateElement = document.getElementById('currentDate');
    const greetingElement = document.getElementById('greetingText');
    
    if (!dateElement || !greetingElement) return;
    
    // Get current date
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('en-US', options);
    dateElement.textContent = dateString;
    
    // Get current hour
    const hour = now.getHours();
    let greeting = '';
    
    if (hour >= 5 && hour < 12) {
        greeting = 'Good Morning';
    } else if (hour >= 12 && hour < 17) {
        greeting = 'Good Afternoon';
    } else if (hour >= 17 && hour < 21) {
        greeting = 'Good Evening';
    } else {
        greeting = 'Good Night';
    }
    
    greetingElement.textContent = greeting;
}

// EmailJS Configuration
// Initialize EmailJS (You need to create a free account at emailjs.com)
// Replace these values with your EmailJS credentials after setting up
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // Replace with your service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Replace with your public key

// Initialize EmailJS when available
if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

// Form Submission Handler
function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formMessage = document.getElementById('formMessage');
    const submitBtn = form.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    // Get form values
    const formData = {
        inGameName: document.getElementById('inGameName').value.trim(),
        age: document.getElementById('age').value.trim(),
        email: document.getElementById('email').value.trim(),
        discord: document.getElementById('discord').value.trim()
    };
    
    // Hide previous messages
    formMessage.className = 'form-message';
    formMessage.style.display = 'none';
    
    // Show loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    
    // Prepare email template parameters
    const templateParams = {
        to_email: 'Natikpal2767@gmail.com', // Hidden email - only in backend
        in_game_name: formData.inGameName,
        age: formData.age,
        email: formData.email,
        discord: formData.discord,
        subject: `New Team Application from ${formData.inGameName}`,
        message: `
New Application Received:

In Game Name: ${formData.inGameName}
Age: ${formData.age}
Email: ${formData.email}
Discord: ${formData.discord}

Submitted on: ${new Date().toLocaleString()}
        `
    };
    
    // Send email using EmailJS
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then((response) => {
                // Success
                formMessage.textContent = '✅ Application submitted successfully! We will contact you soon.';
                formMessage.className = 'form-message success';
                formMessage.style.display = 'block';
                form.reset();
                
                // Reset button
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
            })
            .catch((error) => {
                // Error
                formMessage.textContent = '❌ Error submitting application. Please try again or contact us directly.';
                formMessage.className = 'form-message error';
                formMessage.style.display = 'block';
                
                // Reset button
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
                
                console.error('EmailJS Error:', error);
            });
    } else {
        // Fallback: Use mailto (temporary solution)
        const mailtoLink = `mailto:Natikpal2767@gmail.com?subject=New Team Application from ${encodeURIComponent(formData.inGameName)}&body=In Game Name: ${encodeURIComponent(formData.inGameName)}%0AAge: ${encodeURIComponent(formData.age)}%0AEmail: ${encodeURIComponent(formData.email)}%0ADiscord: ${encodeURIComponent(formData.discord)}`;
        window.location.href = mailtoLink;
        
        formMessage.textContent = '✅ Opening email client... Please send the email manually.';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';
        
        // Reset button
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Navigation Active Link Handler (throttled)
const updateActiveNavLink = throttle(() => {
    const cache = getCachedElements();
    const sections = cache.sections || document.querySelectorAll('section[id]');
    const navLinks = cache.navLinks || document.querySelectorAll('.nav-link');
    
    const scrollPos = window.pageYOffset || window.scrollY;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, 100);

// Show/Hide Sections based on navigation
function showSection(sectionId) {
    // Hide all sections
    const homeSection = document.getElementById('home');
    const membersSection = document.getElementById('members');
    const leadershipSection = document.getElementById('leadership');
    const leaderboardSection = document.getElementById('leaderboard');
    const applySection = document.getElementById('apply');
    
    if (homeSection) homeSection.classList.remove('active');
    if (membersSection) membersSection.classList.remove('active');
    if (leadershipSection) leadershipSection.classList.remove('active');
    if (leaderboardSection) leaderboardSection.classList.remove('active');
    if (applySection) applySection.classList.remove('active');
    
    // Show target section
    const targetSection = document.querySelector(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll to top of page to show the section
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Smooth Scroll for Navigation Links
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            // Show the target section
            showSection(targetId);
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Handle hash changes (direct URL access)
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash;
        if (hash) {
            showSection(hash);
            // Update active link
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === hash) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // Handle initial hash on page load
    if (window.location.hash) {
        showSection(window.location.hash);
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === window.location.hash) {
                link.classList.add('active');
            }
        });
    } else {
        // Show home by default
        showSection('#home');
    }
}

// Initialize all features after page loads
function initializeWebsite() {
    try {
        // Update date and greeting
        if (typeof updateDateAndGreeting === 'function') {
            updateDateAndGreeting();
            setInterval(updateDateAndGreeting, 60000);
        }
        
        // Cache elements
        const cache = getCachedElements();
        
        // Initialize member card animations
        const memberCards = cache.memberCards || document.querySelectorAll('.member-card');
        memberCards.forEach(card => {
            observer.observe(card);
        });
        
        // Member card click handlers (optimized with event delegation)
        const membersContainer = document.querySelector('.members-grid');
        if (membersContainer) {
            // Track touch position for mobile
            let touchStartPos = { x: null, y: null };
            
            membersContainer.addEventListener('touchstart', function(e) {
                const card = e.target.closest('.member-card');
                if (card) {
                    const touch = e.touches[0];
                    if (touch) {
                        touchStartPos.x = touch.clientX;
                        touchStartPos.y = touch.clientY;
                    }
                }
            }, { passive: true });
            
            membersContainer.addEventListener('click', function(e) {
                // Stop event propagation to prevent bubbling
                e.stopPropagation();
                
                const card = e.target.closest('.member-card');
                if (card) {
                    const memberName = card.getAttribute('data-member');
                    
                    // Get click coordinates relative to viewport - ALWAYS get fresh coordinates
                    let clickX, clickY;
                    
                    // Always try to get from event first
                    if (e.clientX !== undefined && e.clientY !== undefined && e.clientX !== 0 && e.clientY !== 0) {
                        // Mouse click - use event coordinates
                        clickX = e.clientX;
                        clickY = e.clientY;
                    } else if (touchStartPos.x !== null && touchStartPos.y !== null) {
                        // Touch event - use stored position
                        clickX = touchStartPos.x;
                        clickY = touchStartPos.y;
                    } else {
                        // Fallback - get card center position
                        const rect = card.getBoundingClientRect();
                        clickX = rect.left + rect.width / 2;
                        clickY = rect.top + rect.height / 2;
                    }
                    
                    // Reset touch position after use
                    touchStartPos = { x: null, y: null };
                    
                    if (memberName && playerData[memberName]) {
                        if (typeof openPlayerModal === 'function') {
                            // Pass coordinates directly
                            openPlayerModal(memberName, clickX, clickY);
                        }
                    } else {
                        console.warn('No player data found for:', memberName);
                    }
                }
            }, { passive: false });
        }
        
        // Initialize navigation and section visibility
        if (typeof initSmoothScroll === 'function') {
            initSmoothScroll();
        }
        
        // Show home section by default if no hash
        if (!window.location.hash) {
            const homeSection = document.getElementById('home');
            if (homeSection) {
                homeSection.classList.add('active');
            }
        }
        
        // Form submission
        const joinForm = cache.form || document.getElementById('joinForm');
        if (joinForm && typeof handleFormSubmit === 'function') {
            joinForm.addEventListener('submit', handleFormSubmit, { passive: false });
        }
        
        // Modal functionality - simple and reliable
        const closeModalBtn = document.getElementById('closeModal');
        const modal = cache.modal || document.getElementById('playerModal');
        const modalOverlay = document.querySelector('.modal-overlay');
        
        // Close button - simple click handler
        if (closeModalBtn) {
            closeModalBtn.onclick = function(e) {
                e.stopPropagation();
                if (typeof closePlayerModal === 'function') {
                    closePlayerModal();
                }
            };
        }
        
        // Overlay click to close
        if (modalOverlay) {
            modalOverlay.onclick = function(e) {
                if (e.target === modalOverlay) {
                    if (typeof closePlayerModal === 'function') {
                        closePlayerModal();
                    }
                }
            };
        }
        
        // Close modal on Escape key
        if (!window._escapeHandlerAdded) {
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    const activeModal = document.getElementById('playerModal');
                    if (activeModal && activeModal.classList.contains('active')) {
                        if (typeof closePlayerModal === 'function') {
                            closePlayerModal();
                        }
                    }
                }
            });
            window._escapeHandlerAdded = true;
        }
        
        // Update active nav link on scroll (throttled)
        window.addEventListener('scroll', updateActiveNavLink, { passive: true });
        
        // Handle resize (debounced)
        const handleResize = debounce(() => {
            // Invalidate cache on resize
            domCache.memberCards = null;
            domCache.navLinks = null;
            domCache.sections = null;
        }, 250);
        window.addEventListener('resize', handleResize, { passive: true });
        
        // Make sure page is visible
        document.body.style.visibility = 'visible';
        document.body.style.opacity = '1';
        document.body.style.overflow = '';
        
        // Ensure all sections are visible
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            section.style.visibility = 'visible';
            section.style.opacity = '1';
        });
        
    } catch (error) {
        console.error('Error initializing website:', error);
        // Ensure page still shows even if there's an error
        document.body.style.visibility = 'visible';
        document.body.style.opacity = '1';
    }
}

// Initialize website - wait for loader to finish
function startInitialization() {
    // Wait 6 seconds (5 seconds loader + 1 second buffer)
    setTimeout(() => {
        initializeWebsite();
    }, 6000);
}

// Start initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startInitialization);
} else {
    startInitialization();
}

// Backup initialization
window.addEventListener('load', () => {
    setTimeout(initializeWebsite, 6500);
});

// Prevent zoom on double tap (iOS) - Fixed to check if event is cancelable
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        // Only prevent default if event is cancelable (not during active scroll)
        if (event.cancelable) {
            event.preventDefault();
        }
    }
    lastTouchEnd = now;
}, { passive: false });

