/* ============================================================
   LUXURY ENGAGEMENT INVITATION — script.js (v2 · enhanced)
   ============================================================ */

(function () {
  'use strict';

  /* ---------- DOM ---------- */
  const curtainStage     = document.getElementById('curtainStage');
  const openBtn          = document.getElementById('openBtn');
  const invitationCover  = document.getElementById('invitationCover');
  const mainInvitation   = document.getElementById('mainInvitation');
  const bgMusic          = document.getElementById('bgMusic');
  const musicControl     = document.getElementById('musicControl');
  const musicIcon        = document.getElementById('musicIcon');
  const snowCanvas       = document.getElementById('snowCanvas');
  const goldParticles    = document.getElementById('goldParticles');

  let isOpen = false;
  let musicAvailable = true;

  /* ============================================================
     1. CURTAIN OPEN
     ============================================================ */
  function openCurtains() {
    if (isOpen) return;
    isOpen = true;

    invitationCover.classList.add('hide');
    curtainStage.classList.add('open');

    setTimeout(function () {
      mainInvitation.classList.add('visible');
      initSnowfall();
      initGoldParticles();
      observeReveals();
      initParallax();
      initTilt();
    }, 600);

    setTimeout(function () {
      curtainStage.classList.add('done');
    }, 3000);

    tryPlayMusic();
  }

  openBtn.addEventListener('click', openCurtains);

  /* ============================================================
     2. MUSIC
     ============================================================ */
  function tryPlayMusic() {
    if (!bgMusic) return;
    const source = bgMusic.querySelector('source');
    if (!source || !source.src) { markMusicUnavailable(); return; }

    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(function () {
        updateMusicIcon(true);
      }).catch(function () {
        updateMusicIcon(false);
      });
    }
  }

  function markMusicUnavailable() {
    musicAvailable = false;
    musicControl.style.opacity = '0.4';
    musicControl.title = 'Music file not found';
  }

  function updateMusicIcon(playing) {
    if (playing) {
      musicControl.classList.add('playing');
      musicIcon.textContent = '♫';
      musicControl.setAttribute('aria-label', 'Pause music');
    } else {
      musicControl.classList.remove('playing');
      musicIcon.textContent = '♪';
      musicControl.setAttribute('aria-label', 'Play music');
    }
  }

  musicControl.addEventListener('click', function () {
    if (!musicAvailable) {
      musicControl.title = 'Music file not found. Add tera-mera-hai-pyar-amar.mp3';
      return;
    }
    if (bgMusic.paused) {
      bgMusic.play().then(function () {
        updateMusicIcon(true);
      }).catch(function () { markMusicUnavailable(); });
    } else {
      bgMusic.pause();
      updateMusicIcon(false);
    }
  });

  bgMusic.addEventListener('error', markMusicUnavailable);

  /* ============================================================
     3. SNOWFALL
     ============================================================ */
  let snowInitialized = false;
  let snowAnimationId = null;

  function initSnowfall() {
    if (snowInitialized || !snowCanvas) return;
    snowInitialized = true;

    const ctx = snowCanvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    snowCanvas.width = width;
    snowCanvas.height = height;

    const petalCount = Math.min(60, Math.floor(width / 18));
    const petals = [];
    const colors = [
      'rgba(255, 255, 255, 0.85)',
      'rgba(255, 245, 248, 0.8)',
      'rgba(249, 228, 232, 0.75)',
      'rgba(253, 248, 243, 0.8)',
      'rgba(255, 250, 245, 0.9)'
    ];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3.5 + 1.5,
        speedY: Math.random() * 0.6 + 0.25,
        speedX: Math.random() * 0.4 - 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        wobble: Math.random() * 0.02,
        wobblePhase: Math.random() * Math.PI * 2
      });
    }

    function drawSnow() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wobblePhase) * 0.3;
        p.wobblePhase += p.wobble;
        if (p.y > height + 10) { p.y = -10; p.x = Math.random() * width; }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;
      }
      snowAnimationId = requestAnimationFrame(drawSnow);
    }
    drawSnow();

    window.addEventListener('resize', function () {
      width = window.innerWidth;
      height = window.innerHeight;
      snowCanvas.width = width;
      snowCanvas.height = height;
    });
  }

  /* ============================================================
     4. GOLD PARTICLES
     ============================================================ */
  let particlesInitialized = false;

  function initGoldParticles() {
    if (particlesInitialized || !goldParticles) return;
    particlesInitialized = true;

    for (let i = 0; i < 18; i++) {
      const particle = document.createElement('div');
      particle.classList.add('gold-particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.bottom = '-10px';
      particle.style.animationDelay = Math.random() * 9 + 's';
      particle.style.animationDuration = (Math.random() * 5 + 7) + 's';
      particle.style.width = particle.style.height = (Math.random() * 5 + 3) + 'px';
      goldParticles.appendChild(particle);
    }
  }

  /* ============================================================
     5. SCROLL REVEAL
     ============================================================ */
  let revealObserver = null;

  function observeReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (revealObserver) revealObserver.disconnect();

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ============================================================
     6. PARALLAX FLORA
     ============================================================ */
  function initParallax() {
    const flora = document.querySelectorAll('.parallax-flora');
    if (!flora.length) return;

    let ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          const y = window.scrollY;
          flora.forEach(function (el) {
            const speed = parseFloat(el.dataset.speed) || 0.15;
            el.style.transform = 'translateY(' + (y * speed) + 'px)';
          });
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* ============================================================
     7. 3D TILT ON COUPLE CARDS
     ============================================================ */
  function initTilt() {
    const cards = document.querySelectorAll('.tilt-card');
    if (!cards.length) return;

    // Disable on touch / small screens for performance
    if (window.matchMedia('(hover: none)').matches) return;
    if (window.innerWidth < 768) return;

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;
        card.style.transform =
          'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ============================================================
     8. SAFETY / CLEANUP
     ============================================================ */
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (!bgMusic || bgMusic.error) markMusicUnavailable();
    }, 2000);
  });

  window.addEventListener('beforeunload', function () {
    if (snowAnimationId) cancelAnimationFrame(snowAnimationId);
    if (revealObserver) revealObserver.disconnect();
  });

})();