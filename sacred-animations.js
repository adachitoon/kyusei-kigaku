// ===================================================================
// Sacred Animations & Interactions
// Enhanced Spiritual User Experience
// ===================================================================

document.addEventListener('DOMContentLoaded', function() {
    // 基本機能の初期化完了後に神聖な体験を追加
    setTimeout(function() {
        initializeSacredExperience();
    }, 100);
});

// Initialize the sacred user experience
function initializeSacredExperience() {
    // Enhanced background animations
    enhanceBackgroundEffects();
    
    // Sacred scroll effects
    initializeSacredScrollEffects();
    
    // Enhanced form interactions
    enhanceSacredFormExperience();
    
    // Mystical loading states
    initializeMysticalLoading();
    
    // Sacred geometry interactions
    initializeSacredGeometry();
}

// Enhanced Background Effects
function enhanceBackgroundEffects() {
    // Create floating particles
    createSacredParticles();
    
    // Enhanced symbol animations
    enhanceSymbolAnimations();
}

// Create Sacred Particles
function createSacredParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'sacred-particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    `;
    
    // Create 12 particles (sacred number)
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'sacred-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: radial-gradient(circle, 
                rgba(218, 165, 32, ${Math.random() * 0.3 + 0.1}) 0%, 
                rgba(64, 224, 208, ${Math.random() * 0.2 + 0.05}) 100%);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: sacredFloat ${Math.random() * 20 + 15}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        
        particleContainer.appendChild(particle);
    }
    
    document.body.appendChild(particleContainer);
    
    // Add particle animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sacredFloat {
            0% {
                transform: translateY(100vh) translateX(0) scale(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
                transform: translateY(90vh) translateX(10px) scale(1);
            }
            90% {
                opacity: 1;
                transform: translateY(10vh) translateX(-10px) scale(1);
            }
            100% {
                transform: translateY(-10vh) translateX(0) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Enhanced Symbol Animations
function enhanceSymbolAnimations() {
    const sunSymbol = document.querySelector('.sun-symbol');
    const moonSymbol = document.querySelector('.moon-symbol');
    
    if (sunSymbol) {
        // Add interactive hover effect
        sunSymbol.addEventListener('mouseenter', function() {
            this.style.animation = 'solarPulse 2s ease-in-out infinite';
        });
        
        sunSymbol.addEventListener('mouseleave', function() {
            this.style.animation = 'solarRotation 120s linear infinite';
        });
    }
    
    if (moonSymbol) {
        moonSymbol.addEventListener('mouseenter', function() {
            this.style.animation = 'lunarGlow 3s ease-in-out infinite';
        });
        
        moonSymbol.addEventListener('mouseleave', function() {
            this.style.animation = 'lunarPhase 16s ease-in-out infinite';
        });
    }
    
    // Add enhanced animation styles
    const enhancedStyles = document.createElement('style');
    enhancedStyles.textContent = `
        @keyframes solarPulse {
            0%, 100% { 
                transform: scale(1) rotate(0deg);
                opacity: 0.15;
                filter: brightness(1);
            }
            50% { 
                transform: scale(1.1) rotate(180deg);
                opacity: 0.25;
                filter: brightness(1.3);
            }
        }
        
        @keyframes lunarGlow {
            0%, 100% { 
                transform: scale(1);
                box-shadow: 
                    25px -25px 0 -15px var(--color-sacred-turquoise),
                    inset 0 0 20px rgba(64, 224, 208, 0.3);
            }
            50% { 
                transform: scale(1.15);
                box-shadow: 
                    30px -30px 0 -10px var(--color-sacred-turquoise),
                    inset 0 0 40px rgba(64, 224, 208, 0.6),
                    0 0 50px rgba(64, 224, 208, 0.3);
            }
        }
    `;
    document.head.appendChild(enhancedStyles);
}

// Sacred Scroll Effects
function initializeSacredScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('sacred-revealed');
            }
        });
    }, observerOptions);
    
    // Observe all major sections
    const sections = document.querySelectorAll('.diagnosis-section, .result-section, .main-header');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Add reveal animation styles
    const revealStyles = document.createElement('style');
    revealStyles.textContent = `
        .diagnosis-section,
        .result-section {
            opacity: 0;
            transform: translateY(50px) scale(0.95);
            transition: all 0.8s cubic-bezier(0.618, 0, 0.382, 1);
        }
        
        .sacred-revealed {
            opacity: 1 !important;
            transform: translateY(0) scale(1) !important;
        }
    `;
    document.head.appendChild(revealStyles);
}

// Enhanced Sacred Form Experience
function enhanceSacredFormExperience() {
    const form = document.getElementById('kyusei-form');
    const submitButton = document.querySelector('.submit-button');
    
    if (form) {
        // Add mystical focus effects
        const inputs = form.querySelectorAll('.date-select, .gender-radio');
        inputs.forEach(input => {
            input.addEventListener('focus', createMysticalAura);
            input.addEventListener('blur', removeMysticalAura);
        });
        
        // Enhanced submit experience
        if (submitButton) {
            submitButton.addEventListener('click', function(e) {
                if (form.checkValidity()) {
                    createSubmissionRitual(e);
                }
            });
        }
    }
}

// Create Mystical Aura Effect
function createMysticalAura(e) {
    const element = e.target.closest('.form-group') || e.target;
    const aura = document.createElement('div');
    aura.className = 'mystical-aura';
    aura.style.cssText = `
        position: absolute;
        top: -20px;
        left: -20px;
        right: -20px;
        bottom: -20px;
        border: 2px solid rgba(64, 224, 208, 0.3);
        border-radius: 25px;
        pointer-events: none;
        z-index: -1;
        animation: auraGlow 2s ease-in-out infinite;
    `;
    
    element.style.position = 'relative';
    element.appendChild(aura);
    
    // Add aura animation if not exists
    if (!document.querySelector('#aura-styles')) {
        const auraStyles = document.createElement('style');
        auraStyles.id = 'aura-styles';
        auraStyles.textContent = `
            @keyframes auraGlow {
                0%, 100% {
                    opacity: 0.3;
                    transform: scale(1);
                    box-shadow: 0 0 20px rgba(64, 224, 208, 0.2);
                }
                50% {
                    opacity: 0.6;
                    transform: scale(1.02);
                    box-shadow: 0 0 40px rgba(64, 224, 208, 0.4);
                }
            }
        `;
        document.head.appendChild(auraStyles);
    }
}

// Remove Mystical Aura Effect
function removeMysticalAura(e) {
    const element = e.target.closest('.form-group') || e.target;
    const aura = element.querySelector('.mystical-aura');
    if (aura) {
        aura.style.animation = 'auraFadeOut 0.5s ease-out forwards';
        setTimeout(() => aura.remove(), 500);
    }
    
    // Add fade out animation if not exists
    if (!document.querySelector('#aura-fade-styles')) {
        const fadeStyles = document.createElement('style');
        fadeStyles.id = 'aura-fade-styles';
        fadeStyles.textContent = `
            @keyframes auraFadeOut {
                to {
                    opacity: 0;
                    transform: scale(1.1);
                }
            }
        `;
        document.head.appendChild(fadeStyles);
    }
}

// Create Submission Ritual
function createSubmissionRitual(e) {
    const button = e.target;
    
    // Create ritual circle
    const ritualCircle = document.createElement('div');
    ritualCircle.className = 'ritual-circle';
    ritualCircle.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border: 3px solid var(--color-sacred-gold);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 1000;
        animation: ritualExpansion 1s ease-out forwards;
    `;
    
    button.style.position = 'relative';
    button.appendChild(ritualCircle);
    
    // Add ritual animation
    const ritualStyles = document.createElement('style');
    ritualStyles.textContent = `
        @keyframes ritualExpansion {
            0% {
                width: 0;
                height: 0;
                opacity: 1;
            }
            100% {
                width: 300px;
                height: 300px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(ritualStyles);
    
    // Remove after animation
    setTimeout(() => ritualCircle.remove(), 1000);
}

// Initialize Mystical Loading
function initializeMysticalLoading() {
    // フォーム送信時のローダー表示を追加（元の関数を上書きしない）
    const form = document.getElementById('kyusei-form');
    if (form) {
        form.addEventListener('submit', function() {
            showMysticalLoader();
            // ローダーは結果表示時に自動的に非表示
            setTimeout(hideMysticalLoader, 2000);
        });
    }
}

// Show Mystical Loader
function showMysticalLoader() {
    const loader = document.createElement('div');
    loader.id = 'mystical-loader';
    loader.innerHTML = `
        <div class="sacred-spinner">
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
            <div class="sacred-text">魂の解析中...</div>
        </div>
    `;
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(139, 69, 19, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(loader);
    
    // Add loader styles
    const loaderStyles = document.createElement('style');
    loaderStyles.textContent = `
        .sacred-spinner {
            text-align: center;
            position: relative;
        }
        
        .spinner-ring {
            display: inline-block;
            width: 80px;
            height: 80px;
            border: 3px solid transparent;
            border-top: 3px solid var(--color-sacred-turquoise);
            border-radius: 50%;
            animation: sacredSpin 1s linear infinite;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        
        .spinner-ring:nth-child(2) {
            width: 60px;
            height: 60px;
            border-top-color: var(--color-sacred-gold);
            animation-duration: 1.5s;
            animation-direction: reverse;
        }
        
        .spinner-ring:nth-child(3) {
            width: 40px;
            height: 40px;
            border-top-color: var(--color-earth-sienna);
            animation-duration: 2s;
        }
        
        .sacred-text {
            margin-top: 120px;
            color: var(--color-sacred-turquoise);
            font-family: var(--font-shamanic-serif);
            font-size: 1.2rem;
            letter-spacing: 0.1em;
            animation: textGlow 2s ease-in-out infinite;
        }
        
        @keyframes sacredSpin {
            to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        @keyframes textGlow {
            0%, 100% { 
                opacity: 0.7; 
                text-shadow: 0 0 10px rgba(64, 224, 208, 0.3);
            }
            50% { 
                opacity: 1; 
                text-shadow: 0 0 20px rgba(64, 224, 208, 0.6);
            }
        }
    `;
    document.head.appendChild(loaderStyles);
}

// Hide Mystical Loader
function hideMysticalLoader() {
    const loader = document.getElementById('mystical-loader');
    if (loader) {
        loader.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => loader.remove(), 500);
    }
}

// Initialize Sacred Geometry
function initializeSacredGeometry() {
    // Add interactive geometry to header
    const header = document.querySelector('.main-header');
    if (header) {
        header.addEventListener('mousemove', createGeometricTrail);
    }
}

// Create Geometric Trail
function createGeometricTrail(e) {
    const trail = document.createElement('div');
    trail.className = 'geometric-trail';
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    trail.style.cssText = `
        position: absolute;
        width: 6px;
        height: 6px;
        background: var(--color-sacred-gold);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        z-index: 1;
        animation: trailFade 2s ease-out forwards;
        box-shadow: 0 0 10px var(--color-sacred-gold);
    `;
    
    e.currentTarget.appendChild(trail);
    
    // Add trail animation
    if (!document.querySelector('#trail-styles')) {
        const trailStyles = document.createElement('style');
        trailStyles.id = 'trail-styles';
        trailStyles.textContent = `
            @keyframes trailFade {
                0% {
                    opacity: 1;
                    transform: scale(1);
                }
                100% {
                    opacity: 0;
                    transform: scale(2);
                }
            }
        `;
        document.head.appendChild(trailStyles);
    }
    
    // Remove after animation
    setTimeout(() => trail.remove(), 2000);
}

// Add global fade out animation
const globalStyles = document.createElement('style');
globalStyles.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: scale(0.9);
        }
    }
`;
document.head.appendChild(globalStyles);