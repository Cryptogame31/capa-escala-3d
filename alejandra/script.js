/* ==========================================================================
   Interactividad Dopamínica — Regalo 20 Años de Alejandra
   ========================================================================== */

(() => {
  // 1. Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));

  // 2. Confeti Canvas Engine
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId = null;

  const COLORS = ['#ff3b6b', '#ff7a00', '#b8ff3b', '#00e5ff', '#ffd166', '#ffffff'];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function launchConfetti(count = 110, originX = window.innerWidth / 2, originY = window.innerHeight * 0.35) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 4 + Math.random() * 11;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 4,
        size: 6 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
      });
    }
    if (!animId) renderConfetti();
  }

  function renderConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24; // gravedad suave
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(renderConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animId = null;
    }
  }

  // Bienvenida automática con una explosión suave al cargar
  window.addEventListener('load', () => {
    setTimeout(() => launchConfetti(85), 350);
  });

  // Botón Modo Celebración
  const btnDopamine = document.getElementById('btn-dopamine');
  btnDopamine?.addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(120, rect.left + rect.width / 2, rect.bottom);
  });

  // 3. Ticker de afirmaciones dopamínicas
  const affirmations = [
    'Capa a capa se construyen los sueños gigantes.',
    'Tus 20 años son el primer eslabón de algo enorme.',
    'Lo que hoy imaginas, mañana lo haces realidad en 3D.',
    'Tienes talento, familia que te ama y tu propio estudio.',
    'Sueña sin techo, Alejandra. El mundo es tuyo.',
  ];
  let affIndex = 0;
  const affText = document.getElementById('affirmation-text');
  const btnNextAff = document.getElementById('btn-next-affirmation');

  btnNextAff?.addEventListener('click', () => {
    affIndex = (affIndex + 1) % affirmations.length;
    if (affText) affText.textContent = affirmations[affIndex];
    launchConfetti(35, window.innerWidth * 0.35, window.innerHeight * 0.55);
  });

  // 4. Efecto 3D Tilt en la tarjeta del Primer Eslabón
  const tiltCard = document.getElementById('tilt-card');
  if (tiltCard && window.matchMedia('(pointer: fine)').matches) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`;
    });
    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)';
    });
  }

  // 5. Lógica del Video: oculta el placeholder si el video carga o si el usuario prueba uno local
  const videoEl = document.getElementById('ale-video');
  const placeholderEl = document.getElementById('video-placeholder');
  const localVideoInput = document.getElementById('local-video-input');

  if (videoEl && placeholderEl) {
    const hidePlaceholder = () => placeholderEl.classList.add('is-hidden');

    if (videoEl.readyState >= 1) {
      hidePlaceholder();
    }

    videoEl.addEventListener('loadedmetadata', hidePlaceholder);
    videoEl.addEventListener('loadeddata', hidePlaceholder);
    videoEl.addEventListener('canplay', hidePlaceholder);

    localVideoInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      videoEl.src = url;
      videoEl.load();
      placeholderEl.classList.add('is-hidden');
      videoEl.play().catch(() => {});
    });
  }

  // 6. Botón de Promesa de los 20
  const btnPromise = document.getElementById('btn-promise');
  const promiseCounter = document.getElementById('promise-counter');
  let clicks = 0;

  btnPromise?.addEventListener('click', (e) => {
    clicks += 1;
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(140, rect.left + rect.width / 2, rect.top);
    if (promiseCounter) {
      promiseCounter.textContent =
        clicks === 1
          ? '¡Esooo, Alejandra! Primer eslabón sellado ✨🚀'
          : `¡${clicks}x dosis de dopamina activadas para tus 20 años! 🎉🔥`;
    }
  });
})();
