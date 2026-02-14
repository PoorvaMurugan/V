const startDate = new Date('2025-05-11T00:00:00'); // Based on User's May update

// Elements
const heroSection = document.getElementById('hero');
const revealSection = document.getElementById('reveal');
const bouquetArea = document.getElementById('bouquetArea');
const instructionText = document.querySelector('.instruction');
const countdownElement = document.getElementById('countdown');
const petalContainer = document.getElementById('petalContainer');
const secretImage = document.getElementById('secretImage');
const bloomOverlay = document.getElementById('bloomOverlay');

let flowerCount = 0;
const maxFlowers = 20;

const flowersSVG = [
    // Rose Placeholder
    `<svg viewBox="0 0 100 100" class="flower-svg">
        <circle cx="50" cy="50" r="20" fill="#ff4d6d" />
        <path d="M50 30 Q70 30 70 50 T50 70 T30 50 T50 30" fill="#ff85a1" />
        <path d="M50 40 Q60 40 60 50 T50 60 T40 50 T50 40" fill="#ffb6c1" />
    </svg>`,
    // Tulip Variant
    `<svg viewBox="0 0 100 100" class="flower-svg">
        <path d="M30 50 Q30 20 50 10 Q70 20 70 50 Q70 80 50 90 Q30 80 30 50" fill="#ff758f" />
        <path d="M40 50 Q40 30 50 25 Q60 30 60 50" fill="#c9184a" opacity="0.6" />
    </svg>`,
    // Lily Variant
    `<svg viewBox="0 0 100 100" class="flower-svg">
        <path d="M50 50 L30 20 Q50 0 70 20 Z" fill="#fff" />
        <path d="M50 50 L20 40 Q0 60 20 80 Z" fill="#fff0f5" />
        <path d="M50 50 L80 40 Q100 60 80 80 Z" fill="#fff0f5" />
        <circle cx="50" cy="50" r="5" fill="#ffd700" />
    </svg>`,
    // Blossom
    `<svg viewBox="0 0 100 100" class="flower-svg">
        <circle cx="50" cy="30" r="20" fill="#ffb6c1" />
        <circle cx="70" cy="50" r="20" fill="#ffb6c1" />
        <circle cx="50" cy="70" r="20" fill="#ffb6c1" />
        <circle cx="30" cy="50" r="20" fill="#ffb6c1" />
        <circle cx="50" cy="50" r="10" fill="#ff85a1" />
    </svg>`
];

// Love Timer Logic
function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateTimer, 1000);
updateTimer();

// Enchanted Bundle Elements
const envelopeWrapper = document.getElementById('envelopeWrapper');
const loveLetterReveal = document.getElementById('loveLetterReveal');
const letterPaper = document.querySelector('.letter-paper');

const loveReasons = [
    "Your amazing laugh",
    "How you listen to me",
    "Your kindness to others",
    "The way you look at me",
    "Your support in everything",
    "Your beautiful soul",
    "The way you make me smile",
    "Your intelligence",
    "How you care for me",
    "Your warm hugs",
    "The way we talk for hours",
    "Your sense of humor",
    "How you believe in me",
    "Your gentle touch",
    "The way you handle challenges",
    "Your passion for life",
    "How safe I feel with you",
    "Your unique perspective",
    "Every memory we share",
    "Simply being YOU!"
];

// Interactive Bouquet Logic
document.body.addEventListener('click', (e) => {
    if (flowerCount < maxFlowers && heroSection.classList.contains('active')) {
        addFlower(e); // Pass click event for whisper position
    }
});

function createWhisper(x, y, text) {
    const whisper = document.createElement('div');
    whisper.className = 'whisper-text';
    whisper.textContent = text;
    whisper.style.left = `${x}px`;
    whisper.style.top = `${y}px`;
    document.body.appendChild(whisper);

    gsap.to(whisper, {
        y: '-=100',
        opacity: 0,
        duration: 2,
        ease: 'power1.out',
        onComplete: () => whisper.remove()
    });
}

function addFlower(e) {
    if (flowerCount >= maxFlowers) return;

    // Show whispering reason (use current count before increment)
    if (e && loveReasons[flowerCount]) {
        createWhisper(e.clientX, e.clientY, loveReasons[flowerCount]);
    }

    flowerCount++;
    instructionText.textContent = `Tap the screen to grow your bouquet (${flowerCount}/${maxFlowers})`;

    // Show envelope at halfway mark
    if (flowerCount === 10) {
        envelopeWrapper.classList.remove('hidden');
        gsap.from(envelopeWrapper, { scale: 0, rotation: 360, duration: 1, ease: 'back.out' });
    }

    const container = document.createElement('div');
    container.className = 'flower-container';

    const stem = document.createElement('div');
    stem.className = 'stem';

    // Choose a random SVG template
    container.innerHTML = flowersSVG[Math.floor(Math.random() * flowersSVG.length)];
    const flowerSvg = container.querySelector('.flower-svg');

    // Premium color palette (variations of pink/rose)
    const colors = ['#ff4d6d', '#ff758f', '#ff85a1', '#ffb6c1', '#c9184a', '#ffccd5', '#f0a5be', '#ffb3c1'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    flowerSvg.querySelectorAll('path, circle').forEach(part => {
        if (!part.hasAttribute('opacity')) part.setAttribute('fill', randomColor);
    });

    // RADIATING FAN LOGIC
    const totalSpread = 150;
    const side = flowerCount % 2 === 0 ? 1 : -1;
    const baseAngle = (flowerCount / maxFlowers) * (totalSpread / 2) * side;
    const jitter = (Math.random() - 0.5) * 15;
    const finalAngle = baseAngle + jitter;

    const stemHeight = 150 + Math.random() * 100;
    const offset = (Math.random() - 0.5) * 60;

    container.style.left = `calc(50% + ${offset}px)`;
    container.style.bottom = `85px`;
    container.style.transform = `rotate(${finalAngle}deg) scale(0)`;
    container.style.zIndex = Math.floor(Math.random() * 10);

    stem.style.height = `${stemHeight}px`;
    flowerSvg.style.bottom = `${stemHeight}px`;

    container.prepend(stem);
    bouquetArea.appendChild(container);

    gsap.to(container, {
        scale: 1,
        duration: 1.2,
        ease: 'elastic.out(1, 0.4)',
        delay: Math.random() * 0.1
    });

    // Independent swaying
    container.style.animationDuration = `${4 + Math.random() * 4}s`;
    container.style.animationDelay = `${Math.random() * -10}s`;

    if (flowerCount === maxFlowers) {
        completeBouquet();
    }
}

function completeBouquet() {
    instructionText.textContent = "Your love has fully bloomed! ✨";

    setTimeout(() => {
        // ENVELOPE OPENING ANIMATION
        const flap = document.querySelector('.envelope .flap');
        const letter = document.querySelector('.envelope .letter');

        gsap.to(flap, { rotationX: -180, duration: 0.8 });
        gsap.to(letter, { y: -50, scale: 1.5, zIndex: 10, duration: 1, delay: 0.5 });

        setTimeout(() => {
            gsap.to(heroSection, {
                opacity: 0,
                scale: 0.9,
                duration: 0.8,
                onComplete: () => {
                    heroSection.classList.remove('active');
                    heroSection.classList.add('hidden');
                    revealSection.classList.remove('hidden');
                    revealSection.classList.add('active');

                    // UNFOLD LETTER ANIMATION
                    loveLetterReveal.classList.remove('hidden');
                    gsap.to(letterPaper, { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' });

                    setTimeout(() => {
                        gsap.to(loveLetterReveal, {
                            opacity: 0,
                            duration: 1,
                            delay: 5,
                            onComplete: () => {
                                loveLetterReveal.style.display = 'none'; // Forced safety
                                loveLetterReveal.classList.add('hidden');
                                bloomOverlay.style.opacity = '0';
                                document.getElementById('imageReveal').classList.remove('hidden');
                                createExplosion();
                            }
                        });
                    }, 500);
                }
            });
        }, 2500);
    }, 1500);
}

// 3D Tilt Effect
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glass-card.active');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        gsap.to(card, {
            rotationX: rotateX,
            rotationY: rotateY,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
});

// Mobile Orientation Tilt
window.addEventListener('deviceorientation', (e) => {
    const cards = document.querySelectorAll('.glass-card.active');
    const tiltX = e.beta / 2; // Front-to-back tilt
    const tiltY = e.gamma / 2; // Left-to-right tilt

    cards.forEach(card => {
        gsap.to(card, {
            rotationX: tiltX,
            rotationY: tiltY,
            duration: 0.5
        });
    });
});

// Enchanted Cursor Trail
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.8) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    document.body.appendChild(sparkle);

    const size = Math.random() * 6 + 2;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;

    gsap.to(sparkle, {
        x: (Math.random() - 0.5) * 100,
        y: (Math.random() - 0.5) * 100,
        opacity: 0,
        scale: 0,
        rotation: 360,
        duration: 1 + Math.random(),
        ease: 'power2.out',
        onComplete: () => sparkle.remove()
    });
}

// 3D Heart Particle System
function create3DHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-3d';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '110vh';

    const zPos = (Math.random() - 0.5) * 500;
    const scale = 1 + (zPos / 1000);
    const blur = Math.abs(zPos) / 100;

    heart.style.transform = `translateZ(${zPos}px) scale(${scale})`;
    heart.style.filter = `blur(${blur}px)`;

    petalContainer.appendChild(heart);

    const duration = Math.random() * 5 + 5;
    gsap.to(heart, {
        y: '-120vh',
        x: (Math.random() - 0.5) * 400,
        duration: duration,
        ease: 'none',
        onComplete: () => heart.remove()
    });
}

setInterval(create3DHeart, 1000);

// Falling Petals System
function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';

    const size = Math.random() * 15 + 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.top = `-20px`;

    petalContainer.appendChild(petal);

    const duration = Math.random() * 5 + 5;
    const xMove = (Math.random() - 0.5) * 300;
    const zMove = (Math.random() - 0.5) * 200;

    gsap.to(petal, {
        y: '110vh',
        x: `+=${xMove}`,
        z: zMove,
        rotation: Math.random() * 720,
        duration: duration,
        ease: 'none',
        onComplete: () => petal.remove()
    });
}

setInterval(createPetal, 400);

function createExplosion() {
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            createPetal();
            create3DHeart();
        }, i * 30);
    }
}
