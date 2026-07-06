document.addEventListener('DOMContentLoaded', () => {

    /* ── Elements ────────────────────────────── */
    const openBtn       = document.getElementById('open-btn');
    const openingScreen = document.getElementById('opening-screen');
    const mainScreen    = document.getElementById('main-screen');
    const bgm           = document.getElementById('bgm');
    const playBtn       = document.getElementById('play-btn');
    const pauseBtn      = document.getElementById('pause-btn');
    const blowBtn       = document.getElementById('blow-btn');
    const cakeWish      = document.getElementById('cake-wish');
    const surpriseBtn   = document.getElementById('surprise-btn');
    const popup         = document.getElementById('popup');
    const closePopup    = document.getElementById('close-popup');
    const bigHeart      = document.getElementById('big-heart');
    const flashOverlay  = document.getElementById('flash-overlay');

    /* ── 1. SCREEN TRANSITION (no countdown) ── */
    openBtn.addEventListener('click', () => {
        openingScreen.style.opacity = '0';
        bgm.play().catch(() => {});   // attempt autoplay

        setTimeout(() => {
            openingScreen.classList.remove('active');
            openingScreen.classList.add('hidden');

            mainScreen.classList.remove('hidden');
            mainScreen.style.opacity = '0';
            mainScreen.style.transition = 'opacity .8s ease';

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    mainScreen.style.opacity = '1';
                    mainScreen.classList.add('active');
                    startMainFeatures();
                });
            });
        }, 800);
    });

    /* ── 2. MUSIC CONTROLS ───────────────────── */
    playBtn.addEventListener('click', () => {
        bgm.play().then(() => {
            playBtn.classList.add('hidden');
            pauseBtn.classList.remove('hidden');
        }).catch(console.warn);
    });

    pauseBtn.addEventListener('click', () => {
        bgm.pause();
        pauseBtn.classList.add('hidden');
        playBtn.classList.remove('hidden');
    });

    bgm.addEventListener('play',  () => { playBtn.classList.add('hidden');    pauseBtn.classList.remove('hidden'); });
    bgm.addEventListener('pause', () => { pauseBtn.classList.add('hidden');   playBtn.classList.remove('hidden'); });

    /* ── 3. TYPING ANIMATION ─────────────────── */
    function typeTitle() {
        const text  = '🎉 Selamat Ulang Tahun Juita! 🎉';
        const el    = document.getElementById('typing-title');
        el.textContent = '';
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                el.textContent += text[i++];
            } else {
                clearInterval(timer);
                const sub = document.getElementById('subtitle');
                if (sub) {
                    sub.style.opacity = '0';
                    sub.style.transform = 'translateY(20px)';
                    sub.style.transition = 'opacity .8s ease, transform .8s ease';
                    requestAnimationFrame(() => requestAnimationFrame(() => {
                        sub.style.opacity  = '1';
                        sub.style.transform = 'translateY(0)';
                    }));
                }
            }
        }, 80);
    }

    /* ── 4. CANDLE BLOW ──────────────────────── */
    blowBtn.addEventListener('click', () => {
        ['flame1','flame2','flame3'].forEach(id => {
            document.getElementById(id)?.classList.add('hidden');
        });
        ['smoke1','smoke2','smoke3'].forEach(id => {
            document.getElementById(id)?.classList.remove('hidden');
        });
        cakeWish.classList.remove('hidden');
        blowBtn.classList.add('hidden');
        spawnConfetti(120);
    });

    /* ── 5. SURPRISE POPUP ───────────────────── */
    surpriseBtn.addEventListener('click', () => {
        popup.classList.remove('hidden');
        bigHeart.classList.remove('hidden');
        // Flash
        flashOverlay.classList.add('flashing');
        setTimeout(() => flashOverlay.classList.remove('flashing'), 650);
        spawnConfetti(80);
    });

    closePopup.addEventListener('click', () => {
        popup.classList.add('hidden');
        bigHeart.classList.add('hidden');
    });
    popup.addEventListener('click', e => {
        if (e.target === popup) { popup.classList.add('hidden'); bigHeart.classList.add('hidden'); }
    });

    /* ── 6. CONFETTI ─────────────────────────── */
    const CONFETTI_COLORS = ['#ff6b9d','#c770f0','#4fc3f7','#ffd700','#ff9f43','#a8e6cf','#ff8b94'];

    function spawnConfetti(count) {
        const container = document.getElementById('confetti-container');
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = 'confetti-el';
            const size = Math.random() * 10 + 6;
            el.style.cssText = `
                left: ${Math.random()*100}vw;
                top: -20px;
                width: ${size}px;
                height: ${size * (Math.random() > .5 ? 1 : 2)}px;
                background: ${CONFETTI_COLORS[Math.floor(Math.random()*CONFETTI_COLORS.length)]};
                animation-duration: ${Math.random()*3+2}s;
                animation-delay: ${Math.random()*.5}s;
                border-radius: ${Math.random() > .5 ? '50%' : '2px'};
            `;
            container.appendChild(el);
            setTimeout(() => el.remove(), 5500);
        }
    }

    /* ── 7. BALLOONS ─────────────────────────── */
    const BALLOON_COLORS = ['#ff6b9d','#c770f0','#4fc3f7','#ffd700','#ff9f43','#a8e6cf','#ff8b94','#b5ead7'];
    const BALLOON_EMOJIS = ['🎈','💗','⭐','🌸','💜','🩷'];

    function spawnBalloon() {
        const container = document.getElementById('balloon-container');
        const el  = document.createElement('div');
        const clr = BALLOON_COLORS[Math.floor(Math.random()*BALLOON_COLORS.length)];
        const emoji = BALLOON_EMOJIS[Math.floor(Math.random()*BALLOON_EMOJIS.length)];
        const size = Math.random()*30+50;

        el.className = 'balloon-el';
        el.textContent = emoji;
        el.style.cssText = `
            left: ${Math.random()*90}vw;
            width: ${size}px;
            height: ${size*1.2}px;
            background: ${clr};
            animation-duration: ${Math.random()*5+7}s;
            opacity: .85;
        `;

        el.addEventListener('click', () => {
            spawnConfetti(15);
            el.style.transform = 'scale(1.5)';
            el.style.opacity = '0';
            el.style.transition = 'all .2s';
            setTimeout(() => el.remove(), 300);
        });

        container.appendChild(el);
        setTimeout(() => el.remove(), 13000);
    }

    /* ── 8. EMOJI RAIN ───────────────────────── */
    const RAIN_EMOJIS = ['❤️','🎂','🎁','🎉','🌸','✨','🥳','💖','🌈','⭐'];

    function spawnEmojiRain() {
        const container = document.getElementById('emoji-rain-container');
        const el = document.createElement('div');
        el.className = 'emoji-drop';
        el.textContent = RAIN_EMOJIS[Math.floor(Math.random()*RAIN_EMOJIS.length)];
        el.style.left = Math.random()*98 + 'vw';
        el.style.animationDuration = (Math.random()*4+4) + 's';
        container.appendChild(el);
        setTimeout(() => el.remove(), 8200);
    }

    /* ── 9. BACKGROUND — STARS ───────────────── */
    function initStars() {
        const container = document.getElementById('bg-stars');
        for (let i = 0; i < 35; i++) {
            const s = document.createElement('div');
            s.className = 'bg-star';
            const sz = Math.random()*3+1;
            s.style.cssText = `
                width:${sz}px; height:${sz}px;
                left:${Math.random()*100}vw;
                top:${Math.random()*100}vh;
                animation-delay:${Math.random()*3}s;
                animation-duration:${Math.random()*2+1.5}s;
            `;
            container.appendChild(s);
        }
    }

    /* ── 10. BACKGROUND — BUBBLES ────────────── */
    function initBubbles() {
        const container = document.getElementById('bg-bubbles');
        for (let i = 0; i < 18; i++) {
            const b = document.createElement('div');
            b.className = 'bg-bubble';
            const sz = Math.random()*50+20;
            b.style.cssText = `
                width:${sz}px; height:${sz}px;
                left:${Math.random()*100}vw;
                bottom:${Math.random()*10-10}vh;
                animation-duration:${Math.random()*12+8}s;
                animation-delay:${Math.random()*10}s;
            `;
            container.appendChild(b);
        }
    }

    /* ── 11. CURSOR EFFECTS ──────────────────── */
    let lastTrail = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTrail > 60) {   // throttle: max 1 every 60ms
            lastTrail = now;
            const stars = ['✨','⭐','💫','🌟'];
            const el = document.createElement('div');
            el.className = 'cursor-star';
            el.textContent = stars[Math.floor(Math.random()*stars.length)];
            el.style.left = e.clientX + 'px';
            el.style.top  = e.clientY + 'px';
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 700);
        }
    });

    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;
        const hearts = ['❤️','💕','💖','💗','💓'];
        const el = document.createElement('div');
        el.className = 'click-heart';
        el.textContent = hearts[Math.floor(Math.random()*hearts.length)];
        el.style.left = e.clientX + 'px';
        el.style.top  = e.clientY + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1000);
    });

    /* ── 12. START ALL FEATURES ──────────────── */
    function startMainFeatures() {
        typeTitle();
        initStars();
        initBubbles();

        // Balloons every 3.5s
        spawnBalloon();
        setInterval(spawnBalloon, 3500);

        // Emoji rain every 2s (staggered)
        setInterval(spawnEmojiRain, 2000);
    }

});
