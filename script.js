// ULTRA PREMIUM PRO MAXER THAN MAXER ++++++++++++++++++++++++ INTERACTIVE EXPERIENCE

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c🚀 ULTRA PREMIUM PORTFOLIO INITIALIZED', 'font-size: 24px; font-weight: bold; background: linear-gradient(45deg, #00f3ff, #bc13fe, #ff00ff, #ff9500, #39ff14); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
    console.log('%c👑 DEVELOPER: ABDUL MALIK LAKHO', 'color: #00f3ff; font-size: 16px;');
    console.log('%c📧 CONTACT: technicalcodecrafts@gmail.com', 'color: #bc13fe; font-size: 16px;');
    console.log('%c📱 PHONE: +92 328 6725204', 'color: #39ff14; font-size: 16px;');
    console.log('%c🔥 VERSION: ULTRA PREMIUM PRO MAX+++++', 'color: #ff9500; font-size: 16px;');

    // ===== LOADING ANIMATION =====
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-logo">
            <img src="images/logo.png" alt="Loading">
        </div>
        <div class="loading-progress">
            <div class="loading-bar"></div>
        </div>
        <div style="margin-top: 20px; font-family: Orbitron; color: #00f3ff; letter-spacing: 2px;">
            INITIALIZING ULTRA PREMIUM EXPERIENCE...
        </div>
    `;
    document.body.prepend(loadingScreen);

    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.remove();
            initializeUltraExperience();
        }, 500);
    }, 2000);

    function initializeUltraExperience() {
        // ===== ANIMATED COUNTERS =====
        const counters = document.querySelectorAll('.card-value');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            const increment = target / 100;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.floor(current);
                    if (current >= target) {
                        counter.textContent = target + '+';
                        counter.style.textShadow = '0 0 20px #00f3ff';
                    } else {
                        requestAnimationFrame(updateCounter);
                    }
                }
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(counter);
        });

        // ===== NAVIGATION INTERACTIONS =====
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(button => {
            button.addEventListener('click', function() {
                navButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Add ripple effect
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = event.clientX - rect.left - size / 2;
                const y = event.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(0, 243, 255, 0.3);
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                `;
                
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });

        // ===== PARALLAX EFFECT =====
        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX - window.innerWidth / 2) * 0.01;
            mouseY = (e.clientY - window.innerHeight / 2) * 0.01;
            
            document.querySelectorAll('.floating-element, .energy-orb').forEach(el => {
                const speed = el.classList.contains('energy-orb') ? 0.02 : 0.05;
                const x = mouseX * speed;
                const y = mouseY * speed;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });
        });

        // ===== TYPING ANIMATION =====
        const typingTexts = [
            'ELITE FULL STACK DEVELOPMENT',
            'WEB & MOBILE APP SOLUTIONS',
            'DATA SCIENCE EXPERTISE',
            'PREMIUM QUALITY GUARANTEED',
            '5-STAR RATED DEVELOPER'
        ];
        
        let currentTextIndex = 0;
        let charIndex = 0;
        const typingElement = document.querySelector('.typing-text');
        const cursor = document.querySelector('.cursor');
        
        if (typingElement) {
            function typeWriter() {
                if (charIndex < typingTexts[currentTextIndex].length) {
                    typingElement.textContent += typingTexts[currentTextIndex].charAt(charIndex);
                    charIndex++;
                    setTimeout(typeWriter, 50);
                } else {
                    setTimeout(() => {
                        deleteText();
                    }, 2000);
                }
            }
            
            function deleteText() {
                if (typingElement.textContent.length > 0) {
                    typingElement.textContent = typingElement.textContent.slice(0, -1);
                    setTimeout(deleteText, 30);
                } else {
                    currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
                    charIndex = 0;
                    setTimeout(typeWriter, 500);
                }
            }
            
            setTimeout(typeWriter, 1000);
        }

        // ===== PARTICLE SYSTEM =====
        class Particle {
            constructor() {
                this.x = Math.random() * window.innerWidth;
                this.y = Math.random() * window.innerHeight;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 2 - 1;
                this.speedY = Math.random() * 2 - 1;
                this.color = `hsl(${Math.random() * 60 + 180}, 100%, 50%)`;
                this.element = document.createElement('div');
                this.element.className = 'particle';
                this.element.style.cssText = `
                    position: fixed;
                    width: ${this.size}px;
                    height: ${this.size}px;
                    background: ${this.color};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: -1;
                    left: ${this.x}px;
                    top: ${this.y}px;
                    box-shadow: 0 0 10px ${this.color};
                `;
                document.body.appendChild(this.element);
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x > window.innerWidth) this.x = 0;
                if (this.x < 0) this.x = window.innerWidth;
                if (this.y > window.innerHeight) this.y = 0;
                if (this.y < 0) this.y = window.innerHeight;
                
                this.element.style.left = `${this.x}px`;
                this.element.style.top = `${this.y}px`;
            }
        }
        
        const particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }
        
        function animateParticles() {
            particles.forEach(particle => particle.update());
            requestAnimationFrame(animateParticles);
        }
        animateParticles();

        // ===== CURSOR TRAIL =====
        const trailElements = [];
        document.addEventListener('mousemove', (e) => {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = `${e.clientX}px`;
            trail.style.top = `${e.clientY}px`;
            document.body.appendChild(trail);
            
            trailElements.push(trail);
            if (trailElements.length > 10) {
                const oldTrail = trailElements.shift();
                if (oldTrail) oldTrail.remove();
            }
        });

        // ===== GLITCH EFFECT =====
        setInterval(() => {
            const glitchElements = document.querySelectorAll('.text-glitch');
            glitchElements.forEach(el => {
                el.style.textShadow = `
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #ff00ff,
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #00ffff
                `;
                setTimeout(() => {
                    el.style.textShadow = 'none';
                }, 100);
            });
        }, 3000);

        // ===== SCROLL ANIMATIONS =====
        const animatedElements = document.querySelectorAll('.project-card-ultra, .service-card-ultra, .dashboard-card');
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                    entry.target.style.opacity = '1';
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            scrollObserver.observe(el);
        });

        // ===== BINARY RAIN EFFECT =====
        const binaryContainer = document.createElement('div');
        binaryContainer.className = 'binary-rain';
        document.body.appendChild(binaryContainer);
        
        function createBinaryDigit() {
            const digit = document.createElement('div');
            digit.className = 'binary-digit';
            digit.textContent = Math.random() > 0.5 ? '1' : '0';
            digit.style.left = `${Math.random() * 100}vw`;
            digit.style.animationDuration = `${Math.random() * 3 + 2}s`;
            digit.style.animationDelay = `${Math.random() * 2}s`;
            binaryContainer.appendChild(digit);
            
            setTimeout(() => digit.remove(), 5000);
        }
        
        setInterval(createBinaryDigit, 100);

        // ===== ENERGY WAVES =====
        setInterval(() => {
            const wave = document.createElement('div');
            wave.className = 'energy-wave';
            wave.style.left = `${Math.random() * 100}%`;
            wave.style.top = `${Math.random() * 100}%`;
            document.body.appendChild(wave);
            
            setTimeout(() => wave.remove(), 4000);
        }, 5000);

        // ===== AUDIO VISUALIZER SIMULATION =====
        const visualizer = document.createElement('div');
        visualizer.className = 'visualizer-container';
        for (let i = 0; i < 50; i++) {
            const bar = document.createElement('div');
            bar.className = 'visualizer-bar';
            bar.style.height = `${Math.random() * 80 + 20}px`;
            bar.style.animationDelay = `${i * 0.05}s`;
            visualizer.appendChild(bar);
        }
        document.body.appendChild(visualizer);

        // ===== FLOATING ELEMENTS =====
        for (let i = 0; i < 5; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            document.body.appendChild(element);
        }

        // ===== HOVER SOUND EFFECTS =====
        const hoverElements = document.querySelectorAll('.action-btn, .nav-cta, .project-link');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                playHoverSound();
                el.style.transform = 'scale(1.05)';
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'scale(1)';
            });
        });

        function playHoverSound() {
            // Simulated sound effect through visual feedback
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        }

        // ===== SCROLL PROGRESS INDICATOR =====
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #00f3ff, #bc13fe);
            z-index: 10000;
            width: 0%;
            transition: width 0.1s;
            box-shadow: 0 0 10px #00f3ff;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });

        // ===== THEME TOGGLE =====
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                const icon = themeToggle.querySelector('i');
                if (document.body.classList.contains('dark-mode')) {
                    icon.className = 'fas fa-sun';
                    document.body.style.setProperty('--dark-space', '#ffffff');
                    document.body.style.setProperty('--hologram-white', '#000814');
                } else {
                    icon.className = 'fas fa-moon';
                    document.body.style.setProperty('--dark-space', '#000814');
                    document.body.style.setProperty('--hologram-white', 'rgba(255, 255, 255, 0.9)');
                }
            });
        }

        // ===== MOBILE MENU =====
        const menuToggle = document.querySelector('.nav-toggle');
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu-overlay';
        mobileMenu.innerHTML = `
            <div class="mobile-menu-content">
                <a href="index.html" class="mobile-nav-btn active">HOME BASE</a>
                <a href="services.html" class="mobile-nav-btn">SERVICES++</a>
                <a href="portfolio.html" class="mobile-nav-btn">PORTFOLIO</a>
                <a href="about.html" class="mobile-nav-btn">ABOUT</a>
                <a href="contact.html" class="mobile-nav-btn">LAUNCH PROJECT</a>
                <a href="https://wa.me/923286725204" class="mobile-nav-btn">WHATSAPP</a>
            </div>
        `;
        document.body.appendChild(mobileMenu);
        
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                menuToggle.classList.toggle('active');
                mobileMenu.classList.toggle('active');
                document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
            });
        }

        // ===== PROJECT FILTERING =====
        const filterButtons = document.querySelectorAll('[data-filter]');
        const projectCards = document.querySelectorAll('.project-card-ultra');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                projectCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });

        // ===== FORM VALIDATION ENHANCEMENT =====
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const inputs = this.querySelectorAll('input, textarea, select');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (input.hasAttribute('required') && !input.value.trim()) {
                        input.style.borderColor = '#ff0000';
                        input.style.boxShadow = '0 0 10px #ff0000';
                        isValid = false;
                        
                        setTimeout(() => {
                            input.style.borderColor = '';
                            input.style.boxShadow = '';
                        }, 2000);
                    }
                });
                
                if (isValid) {
                    // Show success animation
                    const submitBtn = this.querySelector('button[type="submit"]');
                    const originalText = submitBtn.innerHTML;
                    
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> SENDING...';
                    submitBtn.style.background = 'linear-gradient(45deg, #39ff14, #00f3ff)';
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = '<i class="fas fa-rocket"></i> SENT SUCCESSFULLY!';
                        submitBtn.style.background = 'linear-gradient(45deg, #39ff14, #00ff00)';
                        
                        setTimeout(() => {
                            submitBtn.innerHTML = originalText;
                            submitBtn.style.background = '';
                            form.reset();
                        }, 2000);
                    }, 1500);
                }
            });
        });

        // ===== REAL-TIME CLOCK =====
        function updateClock() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour12: true,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            
            const clockElement = document.querySelector('.real-time-clock');
            if (clockElement) {
                clockElement.textContent = timeString;
                clockElement.style.textShadow = '0 0 10px #00f3ff';
                
                setTimeout(() => {
                    clockElement.style.textShadow = 'none';
                }, 500);
            }
        }
        
        setInterval(updateClock, 1000);
        updateClock();

        // ===== WEATHER API (Optional) =====
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                const { latitude, longitude } = position.coords;
                // You can integrate weather API here
                console.log('Location detected:', latitude, longitude);
            });
        }

        // ===== KEYBOARD SHORTCUTS =====
        document.addEventListener('keydown', (e) => {
            // Ctrl + H to go home
            if (e.ctrlKey && e.key === 'h') {
                e.preventDefault();
                window.location.href = 'index.html';
            }
            
            // Ctrl + P for portfolio
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                window.location.href = 'portfolio.html';
            }
            
            // Ctrl + C for contact
            if (e.ctrlKey && e.key === 'c') {
                e.preventDefault();
                window.location.href = 'contact.html';
            }
            
            // Escape to close mobile menu
            if (e.key === 'Escape') {
                if (mobileMenu.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });

        // ===== PERFORMANCE MONITORING =====
        let lastTime = performance.now();
        let frames = 0;
        
        function monitorPerformance() {
            const currentTime = performance.now();
            frames++;
            
            if (currentTime >= lastTime + 1000) {
                const fps = Math.round((frames * 1000) / (currentTime - lastTime));
                if (fps < 30) {
                    console.warn(`Low FPS detected: ${fps}. Optimizing...`);
                    // Reduce particle count
                    while (particles.length > 25) {
                        const particle = particles.pop();
                        if (particle && particle.element) {
                            particle.element.remove();
                        }
                    }
                }
                frames = 0;
                lastTime = currentTime;
            }
            requestAnimationFrame(monitorPerformance);
        }
        monitorPerformance();

        // ===== PAGE TRANSITION ANIMATIONS =====
        const links = document.querySelectorAll('a[href^="http"]:not([href*="mailto"]):not([href*="tel"])');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                if (this.href.includes(window.location.hostname)) {
                    e.preventDefault();
                    const url = this.href;
                    
                    // Create transition overlay
                    const transition = document.createElement('div');
                    transition.className = 'page-transition';
                    transition.style.cssText = `
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(45deg, #00f3ff, #bc13fe, #ff00ff);
                        z-index: 99999;
                        transform: scaleY(0);
                        transform-origin: top;
                        transition: transform 0.5s ease;
                    `;
                    document.body.appendChild(transition);
                    
                    setTimeout(() => {
                        transition.style.transform = 'scaleY(1)';
                    }, 10);
                    
                    setTimeout(() => {
                        window.location.href = url;
                    }, 500);
                }
            });
        });

        // ===== LAZY LOADING IMAGES =====
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                    
                    // Add fade-in effect
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => {
                        img.style.opacity = '1';
                    }, 100);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));

        // ===== CONFETTI ANIMATION FOR SUCCESS =====
        window.confettiAnimation = function() {
            const confettiCount = 200;
            const colors = ['#00f3ff', '#bc13fe', '#ff00ff', '#ff9500', '#39ff14'];
            
            for (let i = 0; i < confettiCount; i++) {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    top: -20px;
                    left: ${Math.random() * 100}vw;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(confetti);
                
                const animation = confetti.animate([
                    { 
                        transform: `translateY(0) rotate(0deg)`,
                        opacity: 1 
                    },
                    { 
                        transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`,
                        opacity: 0 
                    }
                ], {
                    duration: Math.random() * 3000 + 2000,
                    easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
                });
                
                animation.onfinish = () => confetti.remove();
            }
        };

        // ===== VOICE COMMANDS (Experimental) =====
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = 'en-US';
            
            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript.toLowerCase();
                console.log('Voice command:', transcript);
                
                if (transcript.includes('home')) {
                    window.location.href = 'index.html';
                } else if (transcript.includes('portfolio') || transcript.includes('projects')) {
                    window.location.href = 'portfolio.html';
                } else if (transcript.includes('contact') || transcript.includes('hire')) {
                    window.location.href = 'contact.html';
                } else if (transcript.includes('whatsapp')) {
                    window.open('https://wa.me/923286725204', '_blank');
                }
            };
            
            // Add voice command button
            const voiceBtn = document.createElement('button');
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            voiceBtn.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background: linear-gradient(45deg, #00f3ff, #bc13fe);
                border: none;
                color: #000814;
                font-size: 20px;
                cursor: pointer;
                z-index: 1000;
                box-shadow: 0 0 20px #00f3ff;
                display: flex;
                align-items: center;
                justify-content: center;
            `;
            
            voiceBtn.addEventListener('click', () => {
                recognition.start();
                voiceBtn.style.animation = 'pulse 1s infinite';
                setTimeout(() => {
                    voiceBtn.style.animation = '';
                }, 3000);
            });
            
            document.body.appendChild(voiceBtn);
        }

        // ===== NETWORK STATUS MONITOR =====
        window.addEventListener('online', () => {
            showNotification('Back online! Connection restored.', 'success');
        });
        
        window.addEventListener('offline', () => {
            showNotification('Connection lost. Working offline.', 'warning');
        });

        function showNotification(message, type) {
            const notification = document.createElement('div');
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                background: ${type === 'success' ? 'linear-gradient(45deg, #39ff14, #00f3ff)' : 'linear-gradient(45deg, #ff9500, #ff0000)'};
                color: #000814;
                border-radius: 10px;
                font-family: Orbitron;
                font-weight: bold;
                z-index: 10000;
                box-shadow: 0 0 20px ${type === 'success' ? '#39ff14' : '#ff9500'};
                transform: translateX(150%);
                transition: transform 0.3s ease;
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 10);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(150%)';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }

        // ===== SCROLL TO TOP BUTTON =====
        const scrollTopBtn = document.createElement('button');
        scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollTopBtn.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(45deg, #00f3ff, #bc13fe);
            border: none;
            color: #000814;
            font-size: 20px;
            cursor: pointer;
            z-index: 1000;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
            box-shadow: 0 0 20px #00f3ff;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        document.body.appendChild(scrollTopBtn);
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.style.opacity = '1';
                scrollTopBtn.style.transform = 'translateY(0)';
            } else {
                scrollTopBtn.style.opacity = '0';
                scrollTopBtn.style.transform = 'translateY(20px)';
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // ===== COPY TO CLIPBOARD =====
        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const text = this.getAttribute('data-copy');
                navigator.clipboard.writeText(text).then(() => {
                    const original = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> COPIED!';
                    this.style.background = 'linear-gradient(45deg, #39ff14, #00ff00)';
                    
                    setTimeout(() => {
                        this.innerHTML = original;
                        this.style.background = '';
                    }, 2000);
                });
            });
        });

        // ===== FINAL INITIALIZATION MESSAGE =====
        setTimeout(() => {
            console.log('%c🎉 ULTRA PREMIUM EXPERIENCE ACTIVATED!', 'font-size: 20px; background: linear-gradient(45deg, #ff0000, #ff9500, #ffff00, #39ff14, #00f3ff, #bc13fe, #ff00ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
            console.log('%c🌟 All systems operational. Ready for elite development!', 'color: #00f3ff; font-size: 14px;');
            
            // Play startup sound (optional)
            if (window.AudioContext) {
                const audioContext = new AudioContext();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = 523.25; // C5
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0, audioContext.currentTime);
                gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.1);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.5);
            }
        }, 1000);
    }

    // ===== CSS ANIMATIONS =====
    const style = document.createElement('style');
    style.textContent = `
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
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        @keyframes glow {
            0%, 100% { box-shadow: 0 0 5px #00f3ff; }
            50% { box-shadow: 0 0 20px #00f3ff; }
        }
    `;
    document.head.appendChild(style);
});