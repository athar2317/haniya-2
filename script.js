/* ==========================================
   🌸 Haniya's Dreamland - Interactive Logic 🌸
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Global State and Customizations Store
  const state = {
    partnerName: 'Haniya',
    anniversaryDate: new Date('2025-06-20T00:00:00').toISOString().substring(0, 16), // Default dating back 1 year
    giftDescription: 'A romantic candle-light dinner date! 🕯️✨',
    activeTheme: 'pastel-pink',
    hugsCount: 99999999,
    
    // Garden Game State
    garden: {
      flowersGrown: 0,
      coins: 20, // Start with some coins so they can play
      itemsBoughtCount: 0,
      plots: Array(9).fill(null).map((_, i) => ({
        index: i,
        stage: 'empty', // 'empty', 'seed', 'sprout', 'bloom'
        waterCount: 0,
        flowerEmoji: '🌸',
        label: 'Empty'
      })),
      purchasedDecos: [] // Array of string names
    },

    // Polaroid notes
    notes: []
  };

  // Loading state from localStorage if exists
  function loadState() {
    const savedName = localStorage.getItem('love_partner_name');
    if (savedName) state.partnerName = savedName;

    const savedDate = localStorage.getItem('love_anniversary_date');
    if (savedDate) state.anniversaryDate = savedDate;

    const savedGift = localStorage.getItem('love_gift_description');
    if (savedGift) state.giftDescription = savedGift;

    const savedTheme = localStorage.getItem('love_active_theme');
    if (savedTheme) state.activeTheme = savedTheme;

    const savedHugs = localStorage.getItem('love_hugs_count');
    if (savedHugs) state.hugsCount = parseInt(savedHugs, 10);

    const savedGarden = localStorage.getItem('love_garden_state');
    if (savedGarden) {
      try {
        state.garden = JSON.parse(savedGarden);
      } catch (e) {
        console.error("Failed to parse garden state", e);
      }
    }

    const savedNotes = localStorage.getItem('love_notes_state');
    if (savedNotes) {
      try {
        state.notes = JSON.parse(savedNotes);
      } catch (e) {
        console.error("Failed to parse notes state", e);
      }
    }
  }

  function saveStateToStorage() {
    localStorage.setItem('love_partner_name', state.partnerName);
    localStorage.setItem('love_anniversary_date', state.anniversaryDate);
    localStorage.setItem('love_gift_description', state.giftDescription);
    localStorage.setItem('love_active_theme', state.activeTheme);
    localStorage.setItem('love_hugs_count', state.hugsCount);
    localStorage.setItem('love_garden_state', JSON.stringify(state.garden));
    localStorage.setItem('love_notes_state', JSON.stringify(state.notes));
  }

  // Initial load
  loadState();

  // Apply customizations to UI
  function applyCustomizations() {
    // Update Display Names
    document.querySelectorAll('.partner-name-text').forEach(el => {
      el.textContent = state.partnerName;
    });
    
    const couponPartner = document.getElementById('coupon-partner-name');
    if (couponPartner) couponPartner.textContent = state.partnerName;

    const couponReward = document.getElementById('coupon-reward-desc');
    if (couponReward) couponReward.textContent = state.giftDescription;

    // Update settings form values
    const setGfName = document.getElementById('set-gf-name');
    if (setGfName) setGfName.value = state.partnerName;

    const setAnnivDate = document.getElementById('set-anniv-date');
    if (setAnnivDate) setAnnivDate.value = state.anniversaryDate;

    const setGiftDesc = document.getElementById('set-gift-desc');
    if (setGiftDesc) setGiftDesc.value = state.giftDescription;

    // Apply color theme class to body
    document.body.setAttribute('data-theme', state.activeTheme);
    
    // Highlight theme swatch
    document.querySelectorAll('.theme-swatch').forEach(swatch => {
      swatch.classList.remove('active');
      if (swatch.getAttribute('data-color') === state.activeTheme) {
        swatch.classList.add('active');
      }
    });

    // Update hugs count UI
    const hugsEl = document.getElementById('hugs-count');
    if (hugsEl) {
      hugsEl.textContent = state.hugsCount.toLocaleString();
    }
  }

  // ==========================================
  // 1. Magical Preloader Animation
  // ==========================================
  const preloader = document.getElementById('preloader');
  const fill = document.querySelector('.heart-loading-fill');
  
  if (preloader && fill) {
    let width = 0;
    const interval = setInterval(() => {
      width += Math.floor(Math.random() * 15) + 5;
      if (width >= 100) {
        width = 100;
        clearInterval(interval);
        fill.style.width = '100%';
        setTimeout(() => {
          preloader.style.opacity = '0';
          preloader.style.visibility = 'hidden';
          // Initialize GSAP scroll animations here
          initScrollAnimations();
        }, 500);
      } else {
        fill.style.width = width + '%';
      }
    }, 150);
  }

  // ==========================================
  // 2. Cherry Blossom Canvas
  // ==========================================
  const canvas = document.getElementById('blossom-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let petals = [];
    const petalCount = 45;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Petal {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 8 + 6;
        this.speedY = Math.random() * 1.5 + 0.8;
        this.speedX = Math.random() * 1 - 0.2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.4 + 0.4;
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 30) * 0.5; // Sway motion
        this.rotation += this.rotationSpeed;
        
        if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset();
        }
      }
      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = `rgba(255, 182, 193, ${this.opacity})`;
        ctx.beginPath();
        // Stylized cherry blossom petal
        ctx.ellipse(0, 0, this.size, this.size / 1.7, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < petalCount; i++) {
      petals.push(new Petal());
    }

    function animatePetals() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animatePetals);
    }
    animatePetals();
  }

  // ==========================================
  // 3. Anniversary Countdown
  // ==========================================
  function updateCountdown() {
    const annivTime = new Date(state.anniversaryDate).getTime();
    const now = new Date().getTime();
    const diff = now - annivTime; // Time elapsed since anniversary

    if (isNaN(diff) || diff < 0) {
      document.getElementById('anniv-days').textContent = '0000';
      document.getElementById('anniv-hours').textContent = '00';
      document.getElementById('anniv-mins').textContent = '00';
      document.getElementById('anniv-secs').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('anniv-days').textContent = String(days).padStart(4, '0');
    document.getElementById('anniv-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('anniv-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('anniv-secs').textContent = String(secs).padStart(2, '0');
  }
  setInterval(updateCountdown, 1000);
  updateCountdown();

  // ==========================================
  // 4. Custom Music Box Synthesizer (Procedural)
  // ==========================================
  const musicToggle = document.getElementById('music-toggle-btn');
  let audioContext = null;
  let isPlayingMusic = false;
  let musicTimer = null;

  // Frequencies for a sweet pentated music box loop in G-major / C-major
  const synthScale = {
    'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'G4': 392.00, 'A4': 440.00,
    'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'G5': 783.99, 'A5': 880.00,
    'C6': 1046.50, 'D6': 1174.66, 'E6': 1318.51, 'G6': 1567.98, 'A6': 1760.00
  };

  // Melody pattern (notes and rhythmic offsets in 16th beats)
  const musicBoxMelody = [
    { note: 'C5', dur: 0.5 }, { note: 'E5', dur: 0.5 }, { note: 'G5', dur: 0.5 }, { note: 'C6', dur: 0.5 },
    { note: 'G5', dur: 0.5 }, { note: 'E5', dur: 0.5 }, { note: 'A5', dur: 0.5 }, { note: 'C6', dur: 0.5 },
    { note: 'E5', dur: 0.5 }, { note: 'G5', dur: 0.5 }, { note: 'D6', dur: 0.5 }, { note: 'G5', dur: 0.5 },
    { note: 'C6', dur: 0.5 }, { note: 'A5', dur: 0.5 }, { note: 'G5', dur: 0.5 }, { note: 'E5', dur: 0.5 }
  ];

  let melodyIndex = 0;

  function initAudio() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function playTone(freq, time, duration) {
    if (!audioContext) return;
    
    // Music box sound is composed of a sine wave with a quick decay and a subtle resonance
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    
    // Short sharp attack, long decay
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.12, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.start(time);
    osc.stop(time + duration);
  }

  function playBeep(freq, duration) {
    // Quick chimes for interactions
    initAudio();
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume();
    }
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioContext.currentTime);
    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime + duration);
  }

  function startMusicLoop() {
    initAudio();
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    
    const stepTime = 0.28; // Speed of beats (seconds per step)
    let nextNoteTime = audioContext.currentTime;

    function scheduler() {
      // While there are notes to schedule within next 100ms
      while (nextNoteTime < audioContext.currentTime + 0.1) {
        const item = musicBoxMelody[melodyIndex];
        const freq = synthScale[item.note];
        
        playTone(freq, nextNoteTime, 1.2);
        
        // Double tracking octave arpeggios randomly to make it rich
        if (melodyIndex % 4 === 0) {
          const bassNote = item.note.replace('5', '4').replace('6', '5');
          const bassFreq = synthScale[bassNote] || freq / 2;
          playTone(bassFreq, nextNoteTime, 1.5);
        }

        nextNoteTime += stepTime;
        melodyIndex = (melodyIndex + 1) % musicBoxMelody.length;
      }
      musicTimer = setTimeout(scheduler, 25);
    }
    scheduler();
  }

  function stopMusicLoop() {
    clearTimeout(musicTimer);
    melodyIndex = 0;
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      isPlayingMusic = !isPlayingMusic;
      if (isPlayingMusic) {
        musicToggle.classList.add('playing');
        startMusicLoop();
        playBeep(880, 0.1);
      } else {
        musicToggle.classList.remove('playing');
        stopMusicLoop();
      }
    });
  }

  // ==========================================
  // 5. Love Calculator Scanner
  // ==========================================
  const btnCalculate = document.getElementById('btn-calculate-love');
  const calcLoading = document.getElementById('calc-loading');
  const calcResults = document.getElementById('calc-results');
  const name1Input = document.getElementById('calc-name1');
  const name2Input = document.getElementById('calc-name2');
  const gaugeFill = document.getElementById('gauge-fill');

  if (btnCalculate) {
    btnCalculate.addEventListener('click', () => {
      const n1 = name1Input.value.trim().toLowerCase();
      const n2 = name2Input.value.trim().toLowerCase();

      if (!n1 || !n2) {
        alert("🌸 Please enter both names to scan compatibility!");
        return;
      }

      playBeep(440, 0.15);
      setTimeout(() => playBeep(554.37, 0.15), 100);
      
      // Show loading scanner
      calcResults.classList.add('hidden');
      calcLoading.classList.remove('hidden');
      gaugeFill.style.width = '0%';
      
      let loadingBeepInterval = setInterval(() => {
        playBeep(880 + Math.random() * 200 - 100, 0.05);
      }, 250);

      setTimeout(() => {
        clearInterval(loadingBeepInterval);
        calcLoading.classList.add('hidden');
        calcResults.classList.remove('hidden');

        // Calculate score based on names combined (deterministic)
        let sum = 0;
        const combined = n1 + n2;
        for (let i = 0; i < combined.length; i++) {
          sum += combined.charCodeAt(i);
        }
        
        // Always score highly to keep it romantic and cute (between 92% and 100%)
        let score = 90 + (sum % 11); // Range 90 - 100
        
        // Special Easter Egg: If Haniya is in it, she gets 100%!
        if (combined.includes('haniya') || combined.includes('hania')) {
          score = 100;
        }

        document.getElementById('calc-percent').textContent = score + '%';
        
        // Gauge fill width
        setTimeout(() => {
          gaugeFill.style.width = score + '%';
        }, 100);

        // Customize feedback based on score range
        const titleEl = document.getElementById('calc-title');
        const descEl = document.getElementById('calc-desc');

        if (score === 100) {
          titleEl.innerHTML = `Ultimate Soulmates! 🌸👑`;
          descEl.textContent = `Haniya & ${name1Input.value} are matched by the stars! A love so perfect and cute it defies bounds.`;
          playBeep(1046.50, 0.4); // C6
        } else if (score >= 96) {
          titleEl.textContent = `Perfect Pastel Match! 🧸💖`;
          descEl.textContent = `Your hearts beat in a beautiful pink harmony! Truly meant for each other.`;
          playBeep(880, 0.3);
        } else {
          titleEl.textContent = `Sweet Sweet Love! ✨🌸`;
          descEl.textContent = `A gorgeous connection filled with infinite smiles, cozy hugs, and cute vibes.`;
          playBeep(659.25, 0.3);
        }
      }, 2500); // Scan duration
    });
  }

  // ==========================================
  // 6. Love Garden Virtual Game
  // ==========================================
  const flowersGrownCount = document.getElementById('flowers-grown-count');
  const gardenCoins = document.getElementById('garden-coins');
  const gardenItemsPurchased = document.getElementById('garden-items-purchased');
  const gardenBoard = document.getElementById('garden-board');
  const chestPanel = document.getElementById('garden-chest-panel');
  const giftPanel = document.getElementById('garden-gift-panel');
  const chestClickTrigger = document.getElementById('chest-click-trigger');
  const btnCouponClose = document.getElementById('btn-coupon-close');
  
  // Available flower emojis
  const flowerEmojisList = ['🌸', '🌷', '🌹', '🌻', '🌼', '🌺', '💐'];

  function updateGardenUI() {
    flowersGrownCount.textContent = `${state.garden.flowersGrown} / 5`;
    gardenCoins.textContent = state.garden.coins;
    gardenItemsPurchased.textContent = state.garden.itemsBoughtCount;

    // Refresh Plots HTML based on State
    const plotsDivs = gardenBoard.querySelectorAll('.garden-plot');
    plotsDivs.forEach((plotDiv, index) => {
      const plotData = state.garden.plots[index];
      const iconDiv = plotDiv.querySelector('.plot-icon');
      const labelSpan = plotDiv.querySelector('.plot-label');

      // Add state classes
      plotDiv.className = `garden-plot ${plotData.stage}`;

      if (plotData.stage === 'empty') {
        iconDiv.textContent = '🌱';
        labelSpan.textContent = 'Plant Seed';
      } else if (plotData.stage === 'seed') {
        iconDiv.textContent = '💧';
        labelSpan.textContent = `Water me (${plotData.waterCount}/3)`;
      } else if (plotData.stage === 'sprout') {
        iconDiv.textContent = '🌿';
        labelSpan.textContent = `Water me (${plotData.waterCount}/3)`;
      } else if (plotData.stage === 'bloom') {
        iconDiv.textContent = plotData.flowerEmoji;
        labelSpan.textContent = 'Fully Grown! 💖';
      }
    });

    // Check if Chest should unlock (5 flowers grown)
    if (state.garden.flowersGrown >= 5) {
      chestPanel.classList.remove('hidden');
    } else {
      chestPanel.classList.add('hidden');
    }

    // Refresh shop disabled items
    document.querySelectorAll('.shop-item').forEach(btn => {
      const cost = parseInt(btn.getAttribute('data-cost'), 10);
      if (state.garden.coins < cost) {
        btn.disabled = true;
      } else {
        btn.disabled = false;
      }
    });

    // Render placed decos
    renderDecos();
  }

  // Handle clicking plot
  if (gardenBoard) {
    gardenBoard.addEventListener('click', (e) => {
      const plotDiv = e.target.closest('.garden-plot');
      if (!plotDiv) return;

      const index = parseInt(plotDiv.getAttribute('data-index'), 10);
      const plotData = state.garden.plots[index];

      initAudio();

      if (plotData.stage === 'empty') {
        // Plant a seed
        plotData.stage = 'seed';
        plotData.waterCount = 0;
        plotData.flowerEmoji = flowerEmojisList[Math.floor(Math.random() * flowerEmojisList.length)];
        playBeep(440, 0.1);
        spawnHeartsAt(plotDiv);
      } else if (plotData.stage === 'seed') {
        // Water
        plotData.waterCount++;
        playBeep(659.25, 0.1);
        if (plotData.waterCount >= 3) {
          plotData.stage = 'sprout';
          plotData.waterCount = 0;
          playBeep(783.99, 0.15);
        }
        spawnHeartsAt(plotDiv, '💧');
      } else if (plotData.stage === 'sprout') {
        // Water to bloom
        plotData.waterCount++;
        playBeep(880, 0.1);
        if (plotData.waterCount >= 3) {
          plotData.stage = 'bloom';
          state.garden.flowersGrown++;
          state.garden.coins += 15; // Earn coins!
          playBeep(1046.50, 0.35); // Success chime
          spawnHeartsAt(plotDiv, '🎉');
        }
        spawnHeartsAt(plotDiv, '💧');
      } else if (plotData.stage === 'bloom') {
        // Clicking fully grown flower awards love hearts
        playBeep(1318.51, 0.1);
        spawnHeartsAt(plotDiv, '💖');
        // Let's increment hugs count slightly for playing!
        state.hugsCount += 1000;
        saveStateToStorage();
        applyCustomizations();
      }

      saveStateToStorage();
      updateGardenUI();
    });
  }

  // Shop Buying
  document.querySelectorAll('.shop-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const cost = parseInt(btn.getAttribute('data-cost'), 10);
      const itemName = btn.getAttribute('data-item');

      if (state.garden.coins >= cost) {
        state.garden.coins -= cost;
        state.garden.itemsBoughtCount++;
        state.garden.purchasedDecos.push({
          name: itemName,
          top: Math.random() * 70 + 15, // percent pos in patch
          left: Math.random() * 70 + 15
        });

        playBeep(1174.66, 0.3); // High coin sound
        saveStateToStorage();
        updateGardenUI();
      }
    });
  });

  // Render bought deco items float in garden
  function renderDecos() {
    // Remove existing decos
    document.querySelectorAll('.garden-decoration').forEach(d => d.remove());

    state.garden.purchasedDecos.forEach(deco => {
      const decoEl = document.createElement('div');
      decoEl.className = 'garden-decoration';
      decoEl.textContent = deco.name.split(' ')[0]; // Just the emoji
      decoEl.style.top = deco.top + '%';
      decoEl.style.left = deco.left + '%';
      gardenBoard.appendChild(decoEl);
    });
  }

  // Particles helper inside grid plots
  function spawnHeartsAt(element, emoji = '🌸') {
    const rect = element.getBoundingClientRect();
    const boardRect = gardenBoard.getBoundingClientRect();
    
    // Coordinates relative to garden board
    const x = rect.left - boardRect.left + rect.width / 2;
    const y = rect.top - boardRect.top + rect.height / 2;

    for (let i = 0; i < 4; i++) {
      const heart = document.createElement('span');
      heart.textContent = emoji;
      heart.style.position = 'absolute';
      heart.style.left = x + 'px';
      heart.style.top = y + 'px';
      heart.style.fontSize = '1.2rem';
      heart.style.pointerEvents = 'none';
      heart.style.zIndex = '9';
      
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 40 + 20;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity;

      gardenBoard.appendChild(heart);

      gsap.to(heart, {
        x: vx,
        y: vy - 30,
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        ease: 'power1.out',
        onComplete: () => heart.remove()
      });
    }
  }

  // Open Chest trigger
  if (chestClickTrigger) {
    chestClickTrigger.addEventListener('click', () => {
      const chest = document.getElementById('chest-box');
      chestClickTrigger.classList.add('opened');
      playBeep(987.77, 0.15);
      setTimeout(() => playBeep(1318.51, 0.35), 150);

      // Open Gift Coupon overlay
      setTimeout(() => {
        giftPanel.classList.remove('hidden');
      }, 1000);
    });
  }

  // Play Again Reset
  if (btnCouponClose) {
    btnCouponClose.addEventListener('click', () => {
      // Keep decos but reset flower counter & plots to play again
      state.garden.flowersGrown = 0;
      state.garden.plots.forEach(plot => {
        plot.stage = 'empty';
        plot.waterCount = 0;
      });
      giftPanel.classList.add('hidden');
      chestClickTrigger.classList.remove('opened');
      
      playBeep(523.25, 0.1);
      saveStateToStorage();
      updateGardenUI();
    });
  }

  // Initial garden update
  updateGardenUI();

  // ==========================================
  // 7. Draggable Polaroid Memories Corkboard
  // ==========================================
  const polaroidForm = document.getElementById('polaroid-form');
  const polaroidText = document.getElementById('polaroid-text');
  const polaroidIcon = document.getElementById('polaroid-icon');
  const corkboard = document.getElementById('corkboard');

  function renderNotes() {
    corkboard.innerHTML = '';
    state.notes.forEach((note, index) => {
      const noteCard = createPolaroidCardHTML(note, index);
      corkboard.appendChild(noteCard);
    });
  }

  function createPolaroidCardHTML(note, index) {
    const card = document.createElement('div');
    card.className = 'polaroid-card';
    card.style.left = note.left + 'px';
    card.style.top = note.top + 'px';
    card.style.transform = `rotate(${note.rotation}deg)`;
    card.setAttribute('data-index', index);

    card.innerHTML = `
      <div class="pin"></div>
      <div class="polaroid-card-img-placeholder">${note.icon}</div>
      <div class="polaroid-card-txt">${escapeHTML(note.text)}</div>
    `;

    // Make Draggable
    setupDraggable(card, index);

    // Double-click to delete note
    card.addEventListener('dblclick', () => {
      playBeep(293.66, 0.2);
      state.notes.splice(index, 1);
      saveStateToStorage();
      renderNotes();
    });

    return card;
  }

  function setupDraggable(element, index) {
    let startX = 0, startY = 0, initLeft = 0, initTop = 0;

    element.addEventListener('mousedown', dragStart);
    element.addEventListener('touchstart', dragStart, { passive: true });

    function dragStart(e) {
      initAudio();
      
      // Get positions
      const isTouch = e.type === 'touchstart';
      const clientX = isTouch ? e.touches[0].clientX : e.clientX;
      const clientY = isTouch ? e.touches[0].clientY : e.clientY;

      startX = clientX;
      startY = clientY;

      const rect = element.getBoundingClientRect();
      const parentRect = corkboard.getBoundingClientRect();
      
      initLeft = rect.left - parentRect.left;
      initTop = rect.top - parentRect.top;

      // Add window event listeners for move/up
      if (isTouch) {
        window.addEventListener('touchmove', dragMove, { passive: false });
        window.addEventListener('touchend', dragEnd);
      } else {
        window.addEventListener('mousemove', dragMove);
        window.addEventListener('mouseup', dragEnd);
      }
      
      element.style.cursor = 'grabbing';
    }

    function dragMove(e) {
      if (e.cancelable) e.preventDefault(); // Prevent scroll on touch
      
      const isTouch = e.type === 'touchmove';
      const clientX = isTouch ? e.touches[0].clientX : e.clientX;
      const clientY = isTouch ? e.touches[0].clientY : e.clientY;

      const dx = clientX - startX;
      const dy = clientY - startY;

      let newLeft = initLeft + dx;
      let newTop = initTop + dy;

      // Constrain inside corkboard boundaries
      const boardWidth = corkboard.clientWidth;
      const boardHeight = corkboard.clientHeight;
      const elementWidth = element.offsetWidth;
      const elementHeight = element.offsetHeight;

      newLeft = Math.max(0, Math.min(newLeft, boardWidth - elementWidth));
      newTop = Math.max(0, Math.min(newTop, boardHeight - elementHeight));

      element.style.left = newLeft + 'px';
      element.style.top = newTop + 'px';

      // Save position to state
      state.notes[index].left = newLeft;
      state.notes[index].top = newTop;
    }

    function dragEnd(e) {
      const isTouch = e.type === 'touchend';
      if (isTouch) {
        window.removeEventListener('touchmove', dragMove);
        window.removeEventListener('touchend', dragEnd);
      } else {
        window.removeEventListener('mousemove', dragMove);
        window.removeEventListener('mouseup', dragEnd);
      }
      
      element.style.cursor = 'grab';
      saveStateToStorage();
    }
  }

  // Handle Form Submission to Pin Memory
  if (polaroidForm) {
    polaroidForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const text = polaroidText.value.trim();
      const icon = polaroidIcon.value;

      if (!text) return;

      const newNote = {
        text: text,
        icon: icon,
        left: Math.random() * (corkboard.clientWidth - 150),
        top: Math.random() * (corkboard.clientHeight - 180),
        rotation: Math.floor(Math.random() * 20) - 10 // random rotation -10deg to 10deg
      };

      state.notes.push(newNote);
      saveStateToStorage();
      renderNotes();

      // Reset form
      polaroidText.value = '';
      playBeep(987.77, 0.1);
    });
  }

  // Default notes if empty
  if (state.notes.length === 0) {
    state.notes = [
      { text: "Our first coffee date together! ☕", icon: "🌸", left: 30, top: 40, rotation: -6 },
      { text: "You laughed at my silly joke. 😂", icon: "🐈", left: 210, top: 80, rotation: 5 },
      { text: "Forever matches! 💖", icon: "💖", left: 120, top: 220, rotation: -2 }
    ];
    saveStateToStorage();
  }

  renderNotes();

  // Helper escape HTML
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  // ==========================================
  // 8. Wax Sealed Secret Letter Envelope
  // ==========================================
  const envelopeSeal = document.getElementById('heart-seal');
  const pinkEnvelope = document.getElementById('pink-envelope');
  const letterPaper = document.getElementById('cute-paper');

  if (envelopeSeal) {
    envelopeSeal.addEventListener('click', () => {
      initAudio();
      playBeep(523.25, 0.1);
      setTimeout(() => playBeep(659.25, 0.1), 100);
      setTimeout(() => playBeep(783.99, 0.2), 200);

      // Open envelope flap
      pinkEnvelope.classList.add('opened');

      // Slide letter paper out and animate in
      setTimeout(() => {
        letterPaper.classList.add('visible');
      }, 700);
    });
  }

  // Close letter if click outside paper
  document.addEventListener('click', (e) => {
    if (letterPaper && letterPaper.classList.contains('visible')) {
      const isClickInsideLetter = letterPaper.contains(e.target);
      const isClickEnvelope = pinkEnvelope.contains(e.target);
      
      if (!isClickInsideLetter && !isClickEnvelope) {
        letterPaper.classList.remove('visible');
        pinkEnvelope.classList.remove('opened');
        playBeep(440, 0.1);
      }
    }
  });

  // ==========================================
  // 9. Personalization Controls (Settings Drawer)
  // ==========================================
  const settingsToggle = document.getElementById('settings-toggle');
  const settingsDrawer = document.getElementById('settings-drawer');
  const settingsCloseBtn = document.getElementById('settings-close-btn');
  const btnSaveCustomizations = document.getElementById('btn-save-customizations');

  if (settingsToggle && settingsDrawer) {
    settingsToggle.addEventListener('click', () => {
      settingsDrawer.classList.toggle('open');
      playBeep(783.99, 0.1);
    });
  }

  if (settingsCloseBtn) {
    settingsCloseBtn.addEventListener('click', () => {
      settingsDrawer.classList.remove('open');
      playBeep(523.25, 0.1);
    });
  }

  // Swatches theme select
  document.querySelectorAll('.theme-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      const colorTheme = swatch.getAttribute('data-color');
      state.activeTheme = colorTheme;
      
      document.querySelectorAll('.theme-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');

      document.body.setAttribute('data-theme', colorTheme);
      playBeep(880, 0.08);
    });
  });

  // Save Settings Clicked
  if (btnSaveCustomizations) {
    btnSaveCustomizations.addEventListener('click', () => {
      const gfNameInput = document.getElementById('set-gf-name').value.trim();
      const annivDateInput = document.getElementById('set-anniv-date').value;
      const giftDescInput = document.getElementById('set-gift-desc').value.trim();

      if (gfNameInput) state.partnerName = gfNameInput;
      if (annivDateInput) state.anniversaryDate = annivDateInput;
      if (giftDescInput) state.giftDescription = giftDescInput;

      // Play success chime
      playBeep(1046.50, 0.3);

      saveStateToStorage();
      applyCustomizations();

      // Close drawer
      settingsDrawer.classList.remove('open');
    });
  }

  // Pre-apply loaded settings
  applyCustomizations();

  // ==========================================
  // 10. Mouse Cursor Sparkle Trail
  // ==========================================
  const sparklesContainer = document.getElementById('sparkles-container');
  let lastSparkleTime = 0;
  const sparklesList = ['🌸', '✨', '💖', '⭐', '🎈'];

  window.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkleTime < 80) return; // limit count
    lastSparkleTime = now;

    createSparkle(e.pageX, e.pageY);
  });

  // For touchscreens
  window.addEventListener('touchmove', (e) => {
    const now = Date.now();
    if (now - lastSparkleTime < 80) return;
    lastSparkleTime = now;
    
    if (e.touches.length > 0) {
      createSparkle(e.touches[0].pageX, e.touches[0].pageY);
    }
  }, { passive: true });

  function createSparkle(x, y) {
    if (!sparklesContainer) return;

    const sparkle = document.createElement('span');
    sparkle.className = 'cursor-sparkle';
    sparkle.textContent = sparklesList[Math.floor(Math.random() * sparklesList.length)];
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    
    // Random offset
    const rotate = Math.floor(Math.random() * 40) - 20;
    sparkle.style.transform = `translate(-50%, -50%) rotate(${rotate}deg)`;

    sparklesContainer.appendChild(sparkle);

    // Remove from DOM when animation completes
    setTimeout(() => {
      sparkle.remove();
    }, 1000);
  }

  // Incremental Hugs Counter tick
  setInterval(() => {
    state.hugsCount += Math.floor(Math.random() * 3) + 1;
    const hugsEl = document.getElementById('hugs-count');
    if (hugsEl) {
      hugsEl.textContent = state.hugsCount.toLocaleString();
    }
    // Periodically save hugs count to local storage
    if (Math.random() < 0.1) {
      saveStateToStorage();
    }
  }, 3000);

  // ==========================================
  // GSAP Animations on scroll
  // ==========================================
  function initScrollAnimations() {
    // Reveal animated cards on scroll
    const scrollElements = document.querySelectorAll('.animate-scroll');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          setTimeout(() => {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              ease: 'back.out(1.2)'
            });
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    scrollElements.forEach(el => {
      // Preset styles for scroll animate
      el.style.opacity = '0';
      el.style.transform = 'translateY(45px) scale(0.95)';
      observer.observe(el);
    });
  }

  // Mobile nav toggle click handler
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      navToggle.classList.toggle('active');
      playBeep(523.25, 0.08);
    });

    // Close mobile nav when clicking a link
    mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        navToggle.classList.remove('active');
      });
    });
  }

  // PWA Support / Install Banner popup trigger
  let deferredPrompt;
  const pwaPopup = document.getElementById('pwa-popup');
  const pwaAccept = document.getElementById('pwa-accept-btn');
  const pwaDecline = document.getElementById('pwa-decline-btn');
  const btnPwaInstallFooter = document.getElementById('btn-pwa-install-app');

  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent standard Chrome mini-infobar
    e.preventDefault();
    deferredPrompt = e;

    // Show custom popup banner
    if (pwaPopup) {
      setTimeout(() => {
        pwaPopup.style.display = 'block';
      }, 5000); // Show popup after 5 seconds
    }

    // Show footer install button
    if (btnPwaInstallFooter) {
      btnPwaInstallFooter.style.display = 'block';
    }
  });

  if (pwaAccept) {
    pwaAccept.addEventListener('click', () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the PWA install prompt');
          }
          deferredPrompt = null;
          if (pwaPopup) pwaPopup.style.display = 'none';
        });
      }
    });
  }

  if (pwaDecline) {
    pwaDecline.addEventListener('click', () => {
      if (pwaPopup) pwaPopup.style.display = 'none';
    });
  }

  if (btnPwaInstallFooter) {
    btnPwaInstallFooter.addEventListener('click', () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            btnPwaInstallFooter.style.display = 'none';
          }
          deferredPrompt = null;
        });
      }
    });
  }

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker registered!', reg))
        .catch(err => console.log('Service Worker registration failed:', err));
    });
  }
});

