// Landing Page JavaScript
class LandingPage {
    constructor() {
        this.chatWidget = null;
        this.isChatOpen = false;
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupAnimations();
        this.setupChatWidget();
        this.setupStats();
    }

    setupNavigation() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Mobile navigation toggle
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.querySelector('.nav-menu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Navbar scroll effect
        let lastScrollTop = 0;
        const navbar = document.querySelector('.navbar');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

            // Add shadow on scroll
            if (scrollTop > 10) {
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        });
    }

    setupScrollEffects() {
        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.feature-card, .demo-stat, .pricing-card, .about-card').forEach(el => {
            observer.observe(el);
        });

        // Parallax effect for hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroVisual = document.querySelector('.hero-visual');
            if (heroVisual) {
                heroVisual.style.transform = `translateY(${scrolled * 0.2}px)`;
            }
        });
    }

    setupAnimations() {
        // Animated counters for stats
        const animateCounter = (element, target, duration = 2000) => {
            let start = 0;
            const increment = target / (duration / 16);
            
            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    element.textContent = target.toString();
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(start).toString();
                }
            }, 16);
        };

        // Observe stats for counter animation
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    const statNumber = entry.target.querySelector('.stat-number, .stat-value, .metric-value');
                    if (statNumber) {
                        const target = parseInt(statNumber.textContent.replace(/[^0-9]/g, ''));
                        if (!isNaN(target)) {
                            statNumber.textContent = '0';
                            animateCounter(statNumber, target);
                        }
                    }
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.stat, .demo-stat, .metric').forEach(el => {
            statsObserver.observe(el);
        });

        // Typing animation for hero preview
        this.startTypingAnimation();
    }

    startTypingAnimation() {
        const typingMessages = [
            { text: "Hello! How can I help you today?", isBot: true },
            { text: "I need help tracking my order", isBot: false },
            { text: "I'd be happy to help you track your order! Can you please provide your order number?", isBot: true }
        ];

        let messageIndex = 0;
        const previewMessages = document.querySelector('.preview-messages');
        
        if (!previewMessages) return;

        const showNextMessage = () => {
            if (messageIndex < typingMessages.length) {
                const message = typingMessages[messageIndex];
                
                // Remove typing indicator
                const typingMsg = previewMessages.querySelector('.typing');
                if (typingMsg) {
                    typingMsg.remove();
                }
                
                // Add new message
                const messageElement = document.createElement('div');
                messageElement.className = `preview-message ${message.isBot ? 'bot' : 'user'}`;
                messageElement.innerHTML = `
                    <div class="message-avatar">
                        <i class="fas ${message.isBot ? 'fa-robot' : 'fa-user'}"></i>
                    </div>
                    <div class="message-text">${message.text}</div>
                `;
                
                previewMessages.appendChild(messageElement);
                
                messageIndex++;
                
                // Add typing indicator for next message
                if (messageIndex < typingMessages.length && typingMessages[messageIndex].isBot) {
                    setTimeout(() => {
                        const typingElement = document.createElement('div');
                        typingElement.className = 'preview-message bot typing';
                        typingElement.innerHTML = `
                            <div class="message-avatar">
                                <i class="fas fa-robot"></i>
                            </div>
                            <div class="message-text">
                                <div class="typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        `;
                        previewMessages.appendChild(typingElement);
                        
                        setTimeout(showNextMessage, 2000);
                    }, 500);
                } else if (messageIndex < typingMessages.length) {
                    setTimeout(showNextMessage, 1500);
                } else {
                    // Reset animation after a delay
                    setTimeout(() => {
                        messageIndex = 0;
                        previewMessages.innerHTML = `
                            <div class="preview-message bot">
                                <div class="message-avatar">
                                    <i class="fas fa-robot"></i>
                                </div>
                                <div class="message-text">
                                    Hello! How can I help you today?
                                </div>
                            </div>
                        `;
                        setTimeout(showNextMessage, 3000);
                    }, 5000);
                }
            }
        };
        
        // Start animation after a delay
        setTimeout(showNextMessage, 2000);
    }

    setupChatWidget() {
        this.chatWidget = document.getElementById('chatWidget');
        this.chatToggle = document.getElementById('chatToggle');
        
        // Initially show the chat toggle button
        if (this.chatToggle) {
            this.chatToggle.style.display = 'flex';
        }
    }

    setupStats() {
        // Real-time stats simulation
        const updateStats = () => {
            const conversationsToday = document.querySelector('.demo-stats .stat-value');
            if (conversationsToday && conversationsToday.textContent.includes('1,247')) {
                const currentValue = parseInt(conversationsToday.textContent.replace(',', ''));
                conversationsToday.textContent = (currentValue + Math.floor(Math.random() * 5)).toLocaleString();
            }
        };

        // Update stats every 30 seconds
        setInterval(updateStats, 30000);
    }

    // Public methods for global access
    openChat() {
        if (this.chatWidget) {
            this.chatWidget.style.display = 'flex';
            this.isChatOpen = true;
            
            if (this.chatToggle) {
                this.chatToggle.style.display = 'none';
            }

            // Initialize chatbot if it hasn't been initialized yet
            if (!window.chatBot) {
                // Load the chatbot script if not already loaded
                if (!document.querySelector('script[src="script.js"]')) {
                    const script = document.createElement('script');
                    script.src = 'script.js';
                    document.body.appendChild(script);
                }
            }
        }
    }

    scrollToDemo() {
        const demoSection = document.getElementById('demo');
        if (demoSection) {
            demoSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    scrollToFeatures() {
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
            featuresSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

// Initialize landing page
let landingPage;

document.addEventListener('DOMContentLoaded', () => {
    landingPage = new LandingPage();
    
    // Make functions globally accessible
    window.openChat = () => landingPage.openChat();
    window.scrollToDemo = () => landingPage.scrollToDemo();
    window.scrollToFeatures = () => landingPage.scrollToFeatures();
    
    console.log('🎉 SupportAI Landing Page initialized');
});

// Add some CSS classes for animations
document.head.insertAdjacentHTML('beforeend', `
<style>
/* Animation styles */
.animate-in {
    animation: slideInUp 0.6s ease forwards;
}

@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Mobile navigation styles */
@media (max-width: 768px) {
    .nav-menu {
        position: fixed;
        top: 70px;
        left: -100%;
        width: 100%;
        height: calc(100vh - 70px);
        background: white;
        flex-direction: column;
        justify-content: start;
        align-items: center;
        padding-top: 50px;
        transition: left 0.3s ease;
        box-shadow: 0 2px 20px rgba(0,0,0,0.1);
    }
    
    .nav-menu.active {
        left: 0;
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
}

/* Enhanced hover effects */
.feature-card, .pricing-card, .demo-stat, .about-card {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
}

.feature-card.animate-in, .pricing-card.animate-in, .demo-stat.animate-in, .about-card.animate-in {
    opacity: 1;
    transform: translateY(0);
}

/* Gradient hover effects */
.btn:hover {
    transform: translateY(-2px) scale(1.02);
}

.nav-cta:hover, .btn-primary:hover {
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

/* Chat widget positioning for landing page */
#chatWidget {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1001;
}

#chatToggle {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1000;
}
</style>
`);

// Add loading states and error handling
window.addEventListener('error', (e) => {
    console.error('Landing page error:', e.error);
});

// Performance monitoring
window.addEventListener('load', () => {
    console.log('🚀 Landing page fully loaded');
    
    // Hide loading indicators if any
    document.querySelectorAll('.loading, .loader').forEach(el => {
        el.style.display = 'none';
    });
});