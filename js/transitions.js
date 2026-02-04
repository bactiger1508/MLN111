document.addEventListener('DOMContentLoaded', () => {
    // 1. Handle Page Transition Overlay & Loader
    let overlay = document.querySelector('.page-transition-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'page-transition-overlay';
        document.body.prepend(overlay);
    }

    // Create Loader Elements if they don't exist
    if (!document.querySelector('.page-loader')) {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        document.body.appendChild(loader);

        const loaderText = document.createElement('div');
        loaderText.className = 'loader-text';
        loaderText.innerText = 'LOADING...';
        document.body.appendChild(loaderText);
    }

    // Create Custom Cursor Elements
    if (!document.querySelector('.custom-cursor')) {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);

        const cursorDot = document.createElement('div');
        cursorDot.className = 'custom-cursor-dot';
        document.body.appendChild(cursorDot);
    }

    // Fade in on load
    requestAnimationFrame(() => {
        overlay.classList.add('hidden-overlay');
    });

    // 2. Intercept Internal Links
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Allow new tabs, anchors, or external links to behave normally
            if (!href || href.startsWith('#') || href.startsWith('http') || link.target === '_blank') {
                return;
            }

            e.preventDefault();
            overlay.classList.remove('hidden-overlay');
            overlay.classList.add('active');

            setTimeout(() => {
                window.location.href = href;
            }, 800); // Wait for transition + loader time
        });

        // Hover effect for cursor
        link.addEventListener('mouseenter', () => {
            const cursor = document.querySelector('.custom-cursor');
            if (cursor) cursor.classList.add('hovered');
        });
        link.addEventListener('mouseleave', () => {
            const cursor = document.querySelector('.custom-cursor');
            if (cursor) cursor.classList.remove('hovered');
        });
    });

    // 3. Scroll Reveal Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // 4. Custom Cursor Logic (Calculated with Lerp for smoothness)
    // 4. Custom Cursor Logic (Sparkling Particles)
    const cursorDot = document.querySelector('.custom-cursor-dot');
    let mouseX = 0;
    let mouseY = 0;
    let lastParticleTime = 0;

    if (cursorDot) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Dot moves instantly
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';

            // Create particles
            const now = Date.now();
            if (now - lastParticleTime > 20) { // Limit particle creation rate (every 20ms)
                createSparkle(mouseX, mouseY);
                lastParticleTime = now;
            }
        });
    }

    function createSparkle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';

        // Directorial movement for "fallout" feel
        const dx = (Math.random() - 0.5) * 120;
        const dy = (Math.random() - 0.5) * 80 + 100; // Heavy fall down
        particle.style.setProperty('--dx', `${dx}px`);
        particle.style.setProperty('--dy', `${dy}px`);

        // Randomize size and toxic colors
        const size = Math.random() * 5 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        const colors = ['#ff0000', '#8a2424', '#3d0a0a', '#ff4d4d', '#222222'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = color;

        particle.style.left = x + 'px';
        particle.style.top = y + 'px';

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 800);
    }



    // 6. Spotlight Effect
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // --- AUDIO AUTO-PLAY & SPEED CONTROL ---
    const audio = document.querySelector('audio');
    if (audio) {
        audio.playbackRate = 1.2;
        // Attempt to play immediately
        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Auto-play prevented (browser policy):", error);
                document.addEventListener('click', () => {
                    audio.play();
                }, { once: true });
            });
        }
    }
});
