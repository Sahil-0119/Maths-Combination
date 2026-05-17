// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// --- Initialization & Loader ---
window.addEventListener('load', () => {
    // Hide loader
    const loader = document.getElementById('loader');
    const gatekeeper = document.getElementById('gatekeeper');
    
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
        gatekeeper.style.display = 'flex';
        gsap.fromTo(gatekeeper, { opacity: 0 }, { opacity: 1, duration: 1 });
    }, 1000);
    
    // Init canvas
    initStars();
    
    // Init Countdown
    initCountdown();
});

// --- Gatekeeper Logic ---
const gkYesBtn = document.getElementById('gk-yes-btn');
const gkNoBtn = document.getElementById('gk-no-btn');
const gatekeeper = document.getElementById('gatekeeper');

if (gkNoBtn) {
    const moveNoBtn = function(e) {
        if(e) e.preventDefault();
        
        // Keep the button safely within 5% to 75% of the screen width/height
        // so it NEVER goes off-screen or gets cut off.
        const randomX = 5 + Math.random() * 70; // 5vw to 75vw
        const randomY = 5 + Math.random() * 80; // 5vh to 85vh
        
        gkNoBtn.style.position = 'fixed';
        gkNoBtn.style.left = randomX + 'vw';
        gkNoBtn.style.top = randomY + 'vh';
        gkNoBtn.style.right = 'auto';
        gkNoBtn.style.bottom = 'auto';
        gkNoBtn.style.transform = 'none';
    };
    
    gkNoBtn.addEventListener('mouseenter', moveNoBtn);
    gkNoBtn.addEventListener('touchstart', moveNoBtn);
    gkNoBtn.addEventListener('click', moveNoBtn);
}

if (gkYesBtn) {
    gkYesBtn.addEventListener('click', () => {
        if(!isPlaying) toggleMusic();
        
        // Spawn a massive kiss emoji in the center of the screen
        const kiss = document.createElement('div');
        kiss.innerHTML = '😘';
        kiss.classList.add('floating-kiss');
        kiss.style.left = 'calc(50vw - 2.5rem)'; // Center horizontally
        kiss.style.top = '50vh'; // Start from center vertically
        kiss.style.zIndex = '99999';
        document.body.appendChild(kiss);
        
        // Remove after animation completes
        setTimeout(() => kiss.remove(), 2000);
        
        // Fade out gatekeeper with a slight delay so she sees the kiss
        gsap.to(gatekeeper, {
            opacity: 0,
            duration: 1,
            delay: 0.5,
            onComplete: () => {
                gatekeeper.style.display = 'none';
                initIntro();
            }
        });
    });
}

// --- Audio Controller ---
const bgMusic = document.getElementById('bg-music');
const audioToggle = document.getElementById('audio-toggle');
const musicOn = document.getElementById('music-on');
const musicOff = document.getElementById('music-off');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        musicOn.style.display = 'none';
        musicOff.style.display = 'block';
    } else {
        bgMusic.play().catch(e => console.log("Audio play prevented by browser."));
        musicOn.style.display = 'block';
        musicOff.style.display = 'none';
    }
    isPlaying = !isPlaying;
}

audioToggle.addEventListener('click', toggleMusic);

// --- Canvas Stars Background ---
function initStars() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedY = Math.random() * 0.3 + 0.1;
            this.alpha = Math.random() * 0.5 + 0.1;
            this.pulse = Math.random() * 0.02 + 0.005;
        }

        update() {
            this.y -= this.speedY;
            this.alpha += Math.sin(Date.now() * this.pulse) * 0.01;
            
            if (this.y < 0) {
                this.y = height;
                this.x = Math.random() * width;
            }
        }

        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(this.alpha)})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// --- GSAP Animations ---

function initIntro() {
    // Background Floating Emojis
    const introSection = document.getElementById('intro');
    const introEmojis = ['❤️', '💖', '🥰', '😍', '🌹', '✨', '💕', '💘', '💋', '💍', '💌'];
    
    function createIntroEmoji() {
        if(window.scrollY > window.innerHeight) return;
        
        const emoji = document.createElement('div');
        emoji.innerHTML = introEmojis[Math.floor(Math.random() * introEmojis.length)];
        emoji.style.position = 'absolute';
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.bottom = '-50px';
        emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        emoji.style.zIndex = '1'; 
        emoji.style.pointerEvents = 'none';
        emoji.style.opacity = (Math.random() * 0.5 + 0.3).toString();
        emoji.style.filter = 'drop-shadow(0 0 10px rgba(220, 20, 60, 0.4))';
        
        introSection.appendChild(emoji);
        
        gsap.to(emoji, {
            y: -window.innerHeight - 100,
            x: "+=" + (Math.random() * 150 - 75),
            rotation: Math.random() * 360,
            duration: Math.random() * 8 + 7,
            ease: "none",
            onComplete: () => emoji.remove()
        });
    }

    // Create a continuous flow of emojis in the intro
    for(let i=0; i<25; i++) {
        setTimeout(createIntroEmoji, Math.random() * 4000);
    }
    setInterval(createIntroEmoji, 500);

    // Typewriter effect
    gsap.to("#typewriter-text", {
        duration: 3,
        text: "1.5 Years of Us ❤️",
        ease: "none",
        onComplete: () => {
            gsap.to("#enter-btn", { opacity: 1, duration: 1, display: "inline-block" });
            gsap.to(".scroll-indicator", { opacity: 1, duration: 1, delay: 0.5 });
            
            // Show teasing button
            const teaseBtn = document.getElementById('tease-btn');
            if (teaseBtn) {
                teaseBtn.classList.remove('hidden');
                gsap.fromTo(teaseBtn, { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.5 });
                
                // Evasion logic
                teaseBtn.addEventListener('mouseenter', function() {
                    // Calculate safe boundaries so it doesn't go off screen
                    const maxX = window.innerWidth - this.clientWidth - 40;
                    const maxY = window.innerHeight - this.clientHeight - 40;
                    
                    // Generate random position
                    const randomX = Math.max(20, Math.random() * maxX);
                    const randomY = Math.max(20, Math.random() * maxY);
                    
                    this.style.left = randomX + 'px';
                    this.style.top = randomY + 'px';
                    this.style.transform = 'none'; // remove the -50% translation
                });
                
                // If she somehow clicks it
                teaseBtn.addEventListener('click', function() {
                    this.innerText = "Okay okay, you caught me! 😆";
                    setTimeout(() => {
                        this.style.display = 'none';
                    }, 2000);
                });
            }
            
            // Show Kissing Couple button
            const kissCoupleBtn = document.getElementById('kiss-couple-btn');
            if (kissCoupleBtn) {
                kissCoupleBtn.classList.remove('hidden');
                gsap.fromTo(kissCoupleBtn, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 1.5, delay: 2, ease: "elastic.out(1, 0.5)" });
                
                kissCoupleBtn.addEventListener('click', function() {
                    // Shower hearts animation
                    const kissEmojis = ['❤️', '💖', '🥰', '😍', '🌹', '✨', '💕', '💘', '💋', '👩‍❤️‍💋‍👨', '💍', '💌'];
                    for (let i = 0; i < 50; i++) {
                        setTimeout(() => {
                            const heart = document.createElement('div');
                            heart.innerHTML = kissEmojis[Math.floor(Math.random() * kissEmojis.length)];
                            heart.style.position = 'fixed';
                            heart.style.left = (Math.random() * 100) + 'vw';
                            heart.style.top = '-50px';
                            heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
                            heart.style.zIndex = '9999';
                            heart.style.pointerEvents = 'none';
                            heart.style.filter = 'drop-shadow(0 0 10px rgba(220, 20, 60, 0.5))';
                            
                            document.body.appendChild(heart);
                            
                            gsap.to(heart, {
                                y: window.innerHeight + 100,
                                x: "+=" + (Math.random() * 200 - 100),
                                rotation: Math.random() * 360,
                                duration: Math.random() * 2 + 3,
                                ease: "none",
                                onComplete: () => heart.remove()
                            });
                        }, i * 80);
                    }
                });
            }
        }
    });

    document.getElementById('enter-btn').addEventListener('click', () => {
        if(!isPlaying) toggleMusic();
        window.scrollTo({
            top: document.getElementById('timeline').offsetTop,
            behavior: 'smooth'
        });
    });

    // Timeline Scroll Animations
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, i) => {
        const isLeft = item.classList.contains('left');
        gsap.fromTo(item, 
            { opacity: 0, x: isLeft ? -50 : 50 },
            { 
                opacity: 1, 
                x: 0, 
                duration: 1,
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Love Letter Animation
    gsap.fromTo("#letter-text", 
        { opacity: 0 },
        { 
            opacity: 1, 
            duration: 4, 
            ease: "power1.inOut",
            scrollTrigger: {
                trigger: "#love-letter",
                start: "top 60%",
            }
        }
    );

    // Ending Animation
    const endingTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#ending",
            start: "top 50%",
        }
    });

    endingTimeline.to("#ending-text-1", { opacity: 1, y: -20, duration: 1.5 })
                  .to("#ending-text-2", { opacity: 1, y: -20, duration: 1.5 }, "+=0.5")
                  .to("#ending-final", { opacity: 1, scale: 1.1, duration: 2, ease: "back.out(1.7)" }, "+=1");
}

// --- Memory Gallery Modal ---
const galleryItems = document.querySelectorAll('.polaroid');
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');
const closeModal = document.querySelector('.close-modal');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const caption = item.getAttribute('data-caption');
        
        modalImg.src = img.src;
        modalCaption.textContent = caption;
        modal.classList.add('active');
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if(e.target === modal) modal.classList.remove('active');
});

// --- Countdown Timer ---
function initCountdown() {
    // Calculate start date: 1.5 years ago from today (approx 548 days)
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 548); // 1.5 years

    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// --- Secret Button ---
const secretBtn = document.getElementById('secret-btn');
const secretModal = document.getElementById('secret-modal');
const closeSecret = document.querySelector('.close-secret');

secretBtn.addEventListener('click', () => {
    secretModal.classList.add('active');
    // Confetti or extra particles could be added here
});

closeSecret.addEventListener('click', () => {
    secretModal.classList.remove('active');
});

secretModal.addEventListener('click', (e) => {
    if(e.target === secretModal) secretModal.classList.remove('active');
});

// --- Cute Monster Buttons Logic ---
const kissMonsterBtn = document.getElementById('kiss-monster-btn');
const happyMonsterBtn = document.getElementById('happy-monster-btn');

if (kissMonsterBtn) {
    kissMonsterBtn.addEventListener('click', function() {
        // Add vanishing kiss animation to the button
        this.classList.add('vanish-kiss');
        
        // Create a floating kiss emoji
        const kiss = document.createElement('div');
        kiss.innerHTML = '😘';
        kiss.classList.add('floating-kiss');
        
        // Position it at the button's location
        const rect = this.getBoundingClientRect();
        kiss.style.left = (rect.left + rect.width / 2 - 40) + 'px';
        kiss.style.top = (rect.top - 20) + 'px';
        
        document.body.appendChild(kiss);
        
        // Remove the kiss element after animation completes
        setTimeout(() => {
            kiss.remove();
        }, 2000);
    });
}

if (happyMonsterBtn) {
    happyMonsterBtn.addEventListener('click', function() {
        // Toggle happy mode
        this.classList.add('happy-mode');
        
        // Change the emoji to show happiness
        const emojiSpan = this.querySelector('.emoji');
        if (emojiSpan) emojiSpan.innerHTML = '🥰';
        
        // Create mini floating hearts around it
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💖';
                heart.classList.add('floating-kiss');
                heart.style.fontSize = '2.5rem';
                
                const rect = this.getBoundingClientRect();
                heart.style.left = (rect.left + rect.width / 2 + (Math.random() * 80 - 40) - 20) + 'px';
                heart.style.top = (rect.top + (Math.random() * 20 - 10)) + 'px';
                
                document.body.appendChild(heart);
                
                setTimeout(() => heart.remove(), 2000);
            }, i * 200);
        }
        
        // Remove happy mode after a few seconds
        setTimeout(() => {
            this.classList.remove('happy-mode');
            if (emojiSpan) emojiSpan.innerHTML = '👾'; // reset to original
        }, 2500);
    });
}

const missMeBtn = document.getElementById('miss-me-btn');
if (missMeBtn) {
    const messages = [
        "I miss you more! ❤️",
        "Sending a massive virtual hug! 🤗",
        "Look at our photos! 📸",
        "I'm always with you 💕",
        "You're on my mind right now ✨",
        "I love you motu! 🥺"
    ];
    
    missMeBtn.addEventListener('click', function() {
        const msg = document.createElement('div');
        msg.innerHTML = messages[Math.floor(Math.random() * messages.length)];
        msg.classList.add('floating-message');
        
        msg.style.top = (Math.random() * 20 + 60) + 'vh';
        
        document.body.appendChild(msg);
        
        gsap.fromTo(msg, 
            { opacity: 0, scale: 0.5, y: 50 },
            { 
                opacity: 1, 
                scale: 1.2, 
                y: -100, 
                duration: 2, 
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(msg, {
                        opacity: 0,
                        y: -200,
                        duration: 1.5,
                        onComplete: () => msg.remove()
                    });
                }
            }
        );
        
        // Also spawn some hearts
        for(let i=0; i<10; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💖';
                heart.classList.add('floating-kiss');
                heart.style.fontSize = '2rem';
                
                const rect = missMeBtn.getBoundingClientRect();
                heart.style.left = (rect.left + rect.width / 2 + (Math.random() * 100 - 50)) + 'px';
                heart.style.top = (rect.top + (Math.random() * 20 - 10)) + 'px';
                
                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 2000);
            }, i * 100);
        }
    });
}

// --- Unrolling Scroll Logic ---
const floatingLetterBtn = document.getElementById('floating-letter-btn');
const scrollModal = document.getElementById('scroll-modal');
const scrollPaper = document.querySelector('.scroll-paper');
const closeScrollBtn = document.getElementById('close-scroll-btn');
let scrollEmojiInterval;

if (floatingLetterBtn && scrollModal && scrollPaper && closeScrollBtn) {
    floatingLetterBtn.addEventListener('click', () => {
        scrollModal.classList.add('active');
        
        // Ensure starting state
        gsap.set(scrollPaper, { height: 0, paddingBottom: 0, paddingTop: 0 });
        
        // Unroll animation
        gsap.to(scrollPaper, {
            height: '70vh',
            paddingBottom: '2rem',
            paddingTop: '2rem',
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => {
                scrollPaper.style.overflowY = 'auto'; // allow scrolling the text if it's long
            }
        });
        
        // Start continuous emojis
        const letterEmojis = ['❤️', '💖', '🥰', '😍', '💕', '💘', '💌', '🌸', '✨'];
        scrollEmojiInterval = setInterval(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = letterEmojis[Math.floor(Math.random() * letterEmojis.length)];
            emoji.classList.add('letter-emoji');
            
            emoji.style.left = Math.random() * 100 + 'vw';
            emoji.style.bottom = '-50px';
            emoji.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
            
            document.body.appendChild(emoji);
            
            gsap.to(emoji, {
                y: -window.innerHeight - 100,
                x: "+=" + (Math.random() * 100 - 50),
                rotation: Math.random() * 360,
                duration: Math.random() * 4 + 4,
                ease: "none",
                onComplete: () => emoji.remove()
            });
        }, 400); // Create an emoji every 400ms
    });
    
    closeScrollBtn.addEventListener('click', () => {
        scrollPaper.style.overflowY = 'hidden';
        clearInterval(scrollEmojiInterval); // Stop creating new emojis
        
        // Roll back up animation
        gsap.to(scrollPaper, {
            height: 0,
            paddingBottom: 0,
            paddingTop: 0,
            duration: 1.5,
            ease: "power2.inOut",
            onComplete: () => {
                scrollModal.classList.remove('active');
                
                // Clear any remaining emojis
                document.querySelectorAll('.letter-emoji').forEach(e => e.remove());
            }
        });
    });
    
    scrollModal.addEventListener('click', (e) => {
        if(e.target === scrollModal) closeScrollBtn.click();
    });
}
