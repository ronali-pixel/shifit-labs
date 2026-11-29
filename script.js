/**
 * SHIFIT LABS - Cybernetic Engineering Console & Audio Synthesizer
 */

document.addEventListener('DOMContentLoaded', () => {
  const heroVideo = document.getElementById('heroVideo');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const soundStatusText = document.getElementById('soundStatusText');
  const cursorGlow = document.getElementById('cursorGlow');
  const mockupTilt = document.getElementById('mockupTilt');
  const telemetryPing = document.getElementById('telemetryPing');
  
  const watchShowreelBtn = document.getElementById('watchShowreelBtn');
  const showreelModal = document.getElementById('showreelModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalVideo = document.getElementById('modalVideo');
  
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  // ==========================================
  // 1. Web Audio API Procedural Cyber Synthesizer
  // ==========================================
  let audioCtx = null;
  let sfxEnabled = false;

  function initAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playCyberBlip(freq = 880, duration = 0.04, type = 'sine') {
    if (!sfxEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  // SFX Toggle Handler
  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      initAudio();
      sfxEnabled = !sfxEnabled;
      if (sfxEnabled) {
        soundStatusText.textContent = 'SFX: ON';
        audioToggleBtn.classList.add('active');
        playCyberBlip(1200, 0.08, 'triangle');
      } else {
        soundStatusText.textContent = 'SFX: OFF';
        audioToggleBtn.classList.remove('active');
      }
    });
  }

  // Bind subtle blips to interactive cyber buttons
  document.querySelectorAll('button, .btn, .nav-link, .tier-btn, .lab-mod-btn').forEach(el => {
    el.addEventListener('mouseenter', () => playCyberBlip(650, 0.03, 'sine'));
    el.addEventListener('click', () => playCyberBlip(1100, 0.06, 'triangle'));
  });

  // ==========================================
  // 2. Video Autoplay
  // ==========================================
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.play().catch(() => {});
  }

  // ==========================================
  // 3. Real-Time Telemetry Ping Fluctuation
  // ==========================================
  if (telemetryPing) {
    setInterval(() => {
      const ping = Math.floor(11 + Math.random() * 6);
      telemetryPing.textContent = ping;
    }, 2400);
  }

  // ==========================================
  // 4. Cursor Ambient Glow Follower
  // ==========================================
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let curX = mouseX;
  let curY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateCursor() {
    if (cursorGlow) {
      curX += (mouseX - curX) * 0.12;
      curY += (mouseY - curY) * 0.12;
      cursorGlow.style.left = `${curX}px`;
      cursorGlow.style.top = `${curY}px`;
    }
    requestAnimationFrame(updateCursor);
  }
  requestAnimationFrame(updateCursor);

  // ==========================================
  // 5. Interactive 3D Mockup Parallax Tilt
  // ==========================================
  if (mockupTilt && window.innerWidth > 992) {
    document.addEventListener('mousemove', (e) => {
      const rect = mockupTilt.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

      const rotY = -10 + deltaX * 8;
      const rotX = 6 - deltaY * 8;
      const transY = -deltaY * 10;

      mockupTilt.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) translateY(${transY.toFixed(2)}px)`;
    });

    mockupTilt.addEventListener('mouseleave', () => {
      mockupTilt.style.transform = 'rotateY(-10deg) rotateX(6deg) translateY(0px)';
    });
  }

  // ==========================================
  // 6. Interactive R&D Lab Workstation Tabs
  // ==========================================
  const modButtons = document.querySelectorAll('.lab-mod-btn');
  const simScreens = document.querySelectorAll('.sim-screen');

  modButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetMod = btn.getAttribute('data-mod');
      simScreens.forEach(screen => {
        screen.classList.remove('active');
        if (screen.id === `sim-${targetMod}`) {
          screen.classList.add('active');
        }
      });
    });
  });

  // Interactive Live Glow Slider in Screen 3
  const glowSlider = document.getElementById('glowIntensitySlider');
  const toyBadge = document.getElementById('toyBadge');
  if (glowSlider && toyBadge) {
    glowSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      const opacity = (val / 100).toFixed(2);
      toyBadge.style.boxShadow = `0 0 ${val * 0.4}px rgba(0, 240, 255, ${opacity})`;
      toyBadge.style.borderColor = `rgba(0, 240, 255, ${Math.max(0.3, opacity)})`;
    });
  }

  // ==========================================
  // 7. Deployments Filter
  // ==========================================
  const dFilterBtns = document.querySelectorAll('.d-filter-btn');
  const deployCards = document.querySelectorAll('.deploy-card');

  dFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      deployCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // ==========================================
  // 8. Interactive Project Spec Generator
  // ==========================================
  const tierBtns = document.querySelectorAll('.tier-btn');
  const specValTier = document.getElementById('specValTier');
  const specValSprints = document.getElementById('specValSprints');
  const specValStack = document.getElementById('specValStack');
  
  const checkAi = document.getElementById('checkAi');
  const checkUi = document.getElementById('checkUi');
  const checkCloud = document.getElementById('checkCloud');
  const checkMobile = document.getElementById('checkMobile');

  const tierData = {
    mvp: {
      tierName: '"ALPHA // MVP"',
      sprints: '"2 - 4 Sprints (30 Days)"',
      defaultStack: ['Next.js 15', 'Go/Rust', 'PostgreSQL']
    },
    scale: {
      tierName: '"SCALE // PRO"',
      sprints: '"4 - 8 Sprints (60 Days)"',
      defaultStack: ['Next.js 15', 'Go/Rust', 'Kubernetes', 'ClickHouse']
    },
    hyper: {
      tierName: '"HYPER // MULTI-CLOUD"',
      sprints: '"Dedicated Pod (Continuous Sprints)"',
      defaultStack: ['Multi-Region Mesh', 'Kafka', 'PyTorch LLM', 'eBPF']
    }
  };

  let currentTier = 'mvp';

  function updateBlueprintDisplay() {
    const data = tierData[currentTier];
    if (specValTier) specValTier.textContent = data.tierName;
    if (specValSprints) specValSprints.textContent = data.sprints;

    const stack = [...data.defaultStack];
    if (checkAi && checkAi.checked && !stack.includes('PyTorch LLM')) stack.push('PyTorch/LangChain');
    if (checkUi && checkUi.checked && !stack.includes('Figma Tokens')) stack.push('Figma Tokens');
    if (checkCloud && checkCloud.checked && !stack.includes('Kubernetes')) stack.push('Kubernetes');
    if (checkMobile && checkMobile.checked) stack.push('React Native 120fps');

    if (specValStack) {
      specValStack.innerHTML = `&nbsp;&nbsp;&nbsp;&nbsp;${stack.map(s => `"${s}"`).join(', ')}`;
    }
  }

  tierBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tierBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTier = btn.getAttribute('data-tier');
      updateBlueprintDisplay();
    });
  });

  [checkAi, checkUi, checkCloud, checkMobile].forEach(chk => {
    if (chk) chk.addEventListener('change', updateBlueprintDisplay);
  });

  const cyberSpecForm = document.getElementById('cyberSpecForm');
  const specSuccessMsg = document.getElementById('specSuccessMsg');
  const specSubmitBtn = document.getElementById('specSubmitBtn');

  if (cyberSpecForm && specSubmitBtn) {
    cyberSpecForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const originalText = specSubmitBtn.innerHTML;
      specSubmitBtn.innerHTML = '<span>[TRANSMITTING ENCRYPTED SPEC...]</span>';
      specSubmitBtn.disabled = true;

      setTimeout(() => {
        specSubmitBtn.innerHTML = originalText;
        specSubmitBtn.disabled = false;
        cyberSpecForm.reset();
        updateBlueprintDisplay();

        if (specSuccessMsg) {
          specSuccessMsg.classList.remove('hidden');
          playCyberBlip(1400, 0.1, 'triangle');
          setTimeout(() => {
            specSuccessMsg.classList.add('hidden');
          }, 8000);
        }
      }, 1200);
    });
  }

  // ==========================================
  // 9. Watch Showreel Modal
  // ==========================================
  if (watchShowreelBtn && showreelModal && closeModalBtn && modalVideo) {
    watchShowreelBtn.addEventListener('click', () => {
      showreelModal.classList.add('open');
      modalVideo.currentTime = 0;
      modalVideo.play().catch(() => {});
    });

    const closeModal = () => {
      showreelModal.classList.remove('open');
      modalVideo.pause();
    };

    closeModalBtn.addEventListener('click', closeModal);
    showreelModal.addEventListener('click', (e) => {
      if (e.target === showreelModal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && showreelModal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // ==========================================
  // 10. Mobile Menu Drawer
  // ==========================================
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ==========================================
  // 11. Active Nav Link on Scroll
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  window.addEventListener('scroll', () => {
    let currentId = 'home';
    const scrollPosition = window.scrollY + 250;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
});
