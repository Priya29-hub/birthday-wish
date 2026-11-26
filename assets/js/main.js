/**
 * ==========================================================================
 * NILESH'S BIRTHDAY - INTERACTIVE JAVASCRIPT
 * Crafted with love by Priyanka
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initBackgroundCanvas();
  initCakeWish();
  initLoveLetter();
  initCoupons();
  initSendLove();
  initPhotoModal();
  initRomanticMelody();
});

/* --------------------------------------------------------------------------
   1. NAVBAR & MOBILE NAVIGATION
   -------------------------------------------------------------------------- */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');

  // Change header background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    links.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('active');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   2. FLOATING HEARTS & STARS BACKGROUND CANVAS
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animationFrameId;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Particle generator
  const particleCount = Math.min(35, Math.floor(width / 30));
  const particles = [];

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * height; // Start anywhere on initial load
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 50;
      this.size = Math.random() * 12 + 8;
      this.speedY = Math.random() * 0.7 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.15;
      this.isHeart = Math.random() > 0.4;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.02;
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotSpeed;

      if (this.y < -30) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.opacity;

      if (this.isHeart) {
        // Draw Heart
        ctx.fillStyle = '#ff758c';
        ctx.beginPath();
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, (this.size + topCurveHeight) / 1.4, 0, this.size);
        ctx.bezierCurveTo(0, (this.size + topCurveHeight) / 1.4, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.closePath();
        ctx.fill();
      } else {
        // Draw Soft Glowing Star
        ctx.fillStyle = '#ffeaa7';
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    animationFrameId = requestAnimationFrame(animate);
  }

  // Check prefers-reduced-motion
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animate();
  }
}

/* --------------------------------------------------------------------------
   3. INTERACTIVE BIRTHDAY CAKE & WISH
   -------------------------------------------------------------------------- */
function initCakeWish() {
  const blowBtn = document.getElementById('blow-candle-btn');
  const flame = document.getElementById('flame');
  const smoke = document.getElementById('smoke');
  const wishReveal = document.getElementById('wish-reveal');
  const btnText = document.getElementById('candle-btn-text');
  const btnIcon = document.getElementById('candle-btn-icon');

  if (!blowBtn || !flame) return;

  let blownOut = false;

  blowBtn.addEventListener('click', () => {
    if (blownOut) return;
    blownOut = true;

    // Extinguish Flame
    flame.classList.add('blown-out');

    // Trigger Smoke
    if (smoke) {
      smoke.classList.add('active');
    }

    // Confetti Explosion
    fireRomanticConfetti();

    // Update button
    if (btnText) btnText.textContent = 'Wish Made with Love! ✨';
    if (btnIcon) btnIcon.textContent = '💖';
    blowBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    blowBtn.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';

    // Reveal secret message after brief suspense
    setTimeout(() => {
      if (wishReveal) {
        wishReveal.hidden = false;
        wishReveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 600);
  });
}

/* --------------------------------------------------------------------------
   4. ROMANTIC CONFETTI CANNON
   -------------------------------------------------------------------------- */
function fireRomanticConfetti() {
  const colors = ['#ff758c', '#ff7eb3', '#fbc2eb', '#ffd166', '#ffffff', '#ff477e', '#fecfef'];
  const confettiCount = 80;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';

    const isHeart = Math.random() > 0.5;
    confetti.textContent = isHeart ? '❤️' : '✨';
    confetti.style.position = 'fixed';
    confetti.style.zIndex = '99999';
    confetti.style.pointerEvents = 'none';
    confetti.style.fontSize = `${Math.random() * 16 + 12}px`;
    confetti.style.left = '50vw';
    confetti.style.top = '50vh';
    confetti.style.color = colors[Math.floor(Math.random() * colors.length)];

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 350 + 150;
    const destX = Math.cos(angle) * velocity;
    const destY = Math.sin(angle) * velocity - 100;
    const rot = (Math.random() - 0.5) * 720;

    confetti.animate([
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${destX}px, ${destY}px) scale(1.3) rotate(${rot}deg)`, opacity: 0.9, offset: 0.5 },
      { transform: `translate(${destX * 1.2}px, ${destY + 250}px) scale(0.6) rotate(${rot * 1.5}deg)`, opacity: 0 }
    ], {
      duration: Math.random() * 1200 + 1500,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
    }).onfinish = () => confetti.remove();

    document.body.appendChild(confetti);
  }
}

/* --------------------------------------------------------------------------
   5. INTERACTIVE LOVE LETTER (ENVELOPE OPENING)
   -------------------------------------------------------------------------- */
function initLoveLetter() {
  const envelope = document.getElementById('envelope');
  const waxSeal = document.getElementById('wax-seal-btn');
  const letterPaper = document.getElementById('letter-paper');

  if (!envelope || !letterPaper) return;

  function openLetter() {
    if (envelope.classList.contains('opened')) return;

    envelope.classList.add('opened');

    // Spawn tiny heart burst from the seal
    for (let i = 0; i < 15; i++) {
      createHeartSparkle(envelope);
    }

    // Reveal Paper with smooth transition
    setTimeout(() => {
      letterPaper.classList.add('visible');
      letterPaper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 400);
  }

  if (waxSeal) {
    waxSeal.addEventListener('click', (e) => {
      e.stopPropagation();
      openLetter();
    });
  }

  envelope.addEventListener('click', openLetter);
}

function createHeartSparkle(parentElement) {
  const rect = parentElement.getBoundingClientRect();
  const heart = document.createElement('span');
  heart.textContent = '💕';
  heart.style.position = 'fixed';
  heart.style.left = `${rect.left + rect.width / 2}px`;
  heart.style.top = `${rect.top + rect.height / 2}px`;
  heart.style.zIndex = '9999';
  heart.style.pointerEvents = 'none';
  heart.style.fontSize = '1.2rem';

  const destX = (Math.random() - 0.5) * 160;
  const destY = -Math.random() * 120 - 40;

  heart.animate([
    { transform: 'translate(0, 0) scale(0.5)', opacity: 1 },
    { transform: `translate(${destX}px, ${destY}px) scale(1.2)`, opacity: 0 }
  ], {
    duration: 1000,
    easing: 'ease-out'
  }).onfinish = () => heart.remove();

  document.body.appendChild(heart);
}

/* --------------------------------------------------------------------------
   6. ROMANTIC LOVE COUPONS
   -------------------------------------------------------------------------- */
function initCoupons() {
  const couponCards = document.querySelectorAll('.coupon-card');

  couponCards.forEach(card => {
    const redeemBtn = card.querySelector('.btn-redeem');
    if (!redeemBtn) return;

    redeemBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (card.classList.contains('redeemed')) return;

      card.classList.add('redeemed');
      redeemBtn.textContent = 'Claimed with Love ✨';

      // Confetti burst from button position
      const rect = redeemBtn.getBoundingClientRect();
      for (let i = 0; i < 20; i++) {
        const heart = document.createElement('span');
        heart.textContent = '💖';
        heart.style.position = 'fixed';
        heart.style.left = `${rect.left + rect.width / 2}px`;
        heart.style.top = `${rect.top + rect.height / 2}px`;
        heart.style.fontSize = `${Math.random() * 12 + 12}px`;
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';

        const destX = (Math.random() - 0.5) * 180;
        const destY = -Math.random() * 120 - 30;

        heart.animate([
          { transform: 'translate(0, 0) scale(0.8)', opacity: 1 },
          { transform: `translate(${destX}px, ${destY}px) scale(1.2) rotate(${(Math.random() - 0.5) * 60}deg)`, opacity: 0 }
        ], {
          duration: 900,
          easing: 'ease-out'
        }).onfinish = () => heart.remove();

        document.body.appendChild(heart);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. "SEND LOVE" HEART SHOWER & COUNTER
   -------------------------------------------------------------------------- */
function initSendLove() {
  const sendBtn = document.getElementById('send-love-btn');
  const counterEl = document.getElementById('love-counter');

  if (!sendBtn || !counterEl) return;

  let count = 1430;

  sendBtn.addEventListener('click', (e) => {
    count++;
    counterEl.textContent = count.toLocaleString();

    // Subtle scale bounce on counter
    counterEl.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.25)', color: '#ff758c' },
      { transform: 'scale(1)' }
    ], { duration: 300 });

    // Haptic feedback on supporting mobile devices
    if (navigator.vibrate) {
      navigator.vibrate(35);
    }

    // Spawn floating heart
    spawnFloatingHeart(e.clientX || (window.innerWidth / 2), e.clientY || (window.innerHeight / 2));
  });
}

function spawnFloatingHeart(clientX, clientY) {
  const heartEmojis = ['❤️', '💖', '💕', '💗', '💓', '🥰', '✨'];
  const particle = document.createElement('div');
  particle.className = 'floating-heart-particle';
  particle.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  
  // Slight jitter around cursor
  const jitterX = (Math.random() - 0.5) * 40;
  particle.style.left = `${clientX + jitterX}px`;
  particle.style.top = `${clientY}px`;
  particle.style.setProperty('--rot', `${(Math.random() - 0.5) * 50}deg`);
  particle.style.fontSize = `${Math.random() * 16 + 22}px`;

  document.body.appendChild(particle);

  // Auto clean-up
  setTimeout(() => {
    particle.remove();
  }, 1800);
}

/* --------------------------------------------------------------------------
   8. POLAROID PHOTO LIGHTBOX MODAL DIALOG
   -------------------------------------------------------------------------- */
function initPhotoModal() {
  const dialog = document.getElementById('photo-dialog');
  const closeBtn = document.getElementById('modal-close-btn');
  const modalImgBox = document.getElementById('modal-image-box');
  const modalCaption = document.getElementById('modal-caption');
  const polaroids = document.querySelectorAll('.polaroid-card');

  if (!dialog || !closeBtn || !modalImgBox || !modalCaption) return;

  polaroids.forEach(card => {
    function openPreview() {
      const artElement = card.querySelector('.polaroid-img-wrapper');
      const captionElement = card.querySelector('.polaroid-caption');

      if (artElement) {
        modalImgBox.innerHTML = artElement.innerHTML;
      }
      if (captionElement) {
        modalCaption.textContent = captionElement.childNodes[0].textContent.trim();
      }

      dialog.showModal();
    }

    card.addEventListener('click', openPreview);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPreview();
      }
    });
  });

  closeBtn.addEventListener('click', () => {
    dialog.close();
  });

  // Light dismiss on backdrop click
  dialog.addEventListener('click', (e) => {
    const dialogDimensions = dialog.getBoundingClientRect();
    if (
      e.clientX < dialogDimensions.left ||
      e.clientX > dialogDimensions.right ||
      e.clientY < dialogDimensions.top ||
      e.clientY > dialogDimensions.bottom
    ) {
      dialog.close();
    }
  });
}

/* --------------------------------------------------------------------------
   9. BUILT-IN ROMANTIC MELODY (WEB AUDIO API SYNTHESIZER)
   Zero external dependencies: Plays a soothing romantic music box melody
   -------------------------------------------------------------------------- */
function initRomanticMelody() {
  const musicToggle = document.getElementById('music-toggle');
  const musicIcon = document.getElementById('music-icon');
  if (!musicToggle) return;

  let isPlaying = false;
  let audioCtx = null;
  let intervalId = null;

  // Romantic chord progression in G Major / E Minor:
  // Soothing music-box chime notes (frequencies in Hz)
  const notes = [
    // G major gentle arpeggio
    392.00, 493.88, 587.33, 783.99,
    // E minor gentle arpeggio
    329.63, 392.00, 493.88, 659.25,
    // C major gentle arpeggio
    261.63, 329.63, 392.00, 523.25,
    // D major gentle arpeggio
    293.66, 369.99, 440.00, 587.33
  ];

  let noteIndex = 0;

  function playChime(freq) {
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      // Sine wave with soft triangle for a warm music-box kalimba tone
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      // Bell-like envelope
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.6);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 1.7);
    } catch (e) {
      console.warn('Audio playback notice:', e);
    }
  }

  function startMelody() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    isPlaying = true;
    musicToggle.classList.add('playing');
    if (musicIcon) musicIcon.textContent = '🎶';

    intervalId = setInterval(() => {
      const freq = notes[noteIndex % notes.length];
      playChime(freq);
      noteIndex++;
    }, 450);
  }

  function stopMelody() {
    isPlaying = false;
    musicToggle.classList.remove('playing');
    if (musicIcon) musicIcon.textContent = '🎵';

    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  musicToggle.addEventListener('click', () => {
    if (isPlaying) {
      stopMelody();
    } else {
      startMelody();
    }
  });
}
