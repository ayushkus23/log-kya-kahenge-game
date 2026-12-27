/* Phase 02: Maximum Chaos — self-contained interactive chaos systems */
(() => {
  if (window.__chaosModeInit) return;
  window.__chaosModeInit = true;

  const gameRoot = document.getElementById('game');
  const livingRoom = document.getElementById('living');
  const roomHud = livingRoom ? livingRoom.querySelector('.room-hud') : null;
  const roomHeader = livingRoom ? livingRoom.querySelector('.room-header') : null;
  const roomActions = livingRoom ? livingRoom.querySelector('.room-actions') : null;
  const mapSection = document.getElementById('mapScene');
  const townFinalSection = document.getElementById('townFinal');
  if (!gameRoot || !livingRoom || !roomHud || !roomHeader || !roomActions) return;

  const BHOPAL_JOKES = {
    mpNagar: 'Gossip travels faster than MP Nagar traffic.',
    hostelWifi: 'Hostel Wi-Fi disconnected at the most important moment.',
    attendance: '75% attendance, 100% family expectations.'
  };

  const CAPTCHA_OPTIONS = [
    {
      label: 'I have cracked JEE.',
      ok: false,
      feedback: 'REJECTED! Sharma Ji’s son cracked JEE Advanced in Class 8, built an AI startup in 10th, and plays sitar. Nice try, impostor.'
    },
    {
      label: 'I earn 50 LPA.',
      ok: false,
      feedback: 'SUSPICIOUS! Real Sharma Ji’s son earns 50 LPA in-hand, owns 2 flats, and still asks for free dhaniya. Verification failed!'
    },
    {
      label: 'I wake up at 4 AM.',
      ok: false,
      feedback: 'LIE DETECTED! Hostel router logs confirm you were watching reels at 2:47 AM. Mummy has screenshot proof.'
    },
    {
      label: 'I am a disappointment (according to relatives).',
      ok: true,
      feedback: 'IDENTITY VERIFIED! Authentic Indian Beta detected. Relatives’ expectations remain unfulfilled. (+1 Chai & +1 Samosa for emotional support!)'
    }
  ];

  const FAMILY_LECTURES = [
    {
      speaker: 'CHACHA JI • 14-MIN VOICE NOTE',
      portrait: '0% 0%',
      quote: '“Beta, football wagairah hobby theek hai, par engineering ke baad MBA me hi asli scope hai.”'
    },
    {
      speaker: 'BUA JI • WHATSAPP FORWARD',
      portrait: '100% 0%',
      quote: '“Sharma Ji ke bete ne toh Sunday ko bhi 2 mock test diye. Tumhara Hostel Wi-Fi hi kharab rehta hai kya?”'
    },
    {
      speaker: 'MOHALLA AUNTY • BALCONY RADAR',
      portrait: '0% 100%',
      quote: '“Log kya kahenge jab rishte wale poochenge aur tum ‘passion follow kar raha hoon’ bologe?”'
    },
    {
      speaker: 'PAPA JI • MORNING NEWSPAPER EDITION',
      portrait: '100% 100%',
      quote: '“Subah 4 baje uth ke dekho, 75% attendance kya, 100% zindagi set ho jayegi!”'
    }
  ];

  const PANIC_THUMBNAILS = ['dada.png', 'papa.png', 'nani.png', 'final-scene.png'];

  let chaiCount = 0;
  let samosaCount = 0;
  let dadaLoveChaiGiven = false;
  let captchaRewardGiven = false;
  let chaosActivated = false;
  let lecturesUnlocked = 1;
  let lectureIndex = 0;
  let panicTimers = [];
  let panicThumbTimer = 0;
  let chaosAudioCtx = null;
  let panicFaaah = null;
  const recentToasts = new Map();

  /** Build a DOM node concisely without innerHTML for dynamic values. */
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'className') node.className = v;
      else if (k === 'hidden') node.hidden = Boolean(v);
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, v);
    }
    for (const child of children) {
      if (child != null) node.append(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  function scheduleChaos(fn, ms) {
    const id = setTimeout(fn, ms);
    panicTimers.push(id);
    return id;
  }

  function clearChaosTimers() {
    panicTimers.forEach(clearTimeout);
    panicTimers = [];
    clearInterval(panicThumbTimer);
    panicThumbTimer = 0;
  }

  /** Lazily initialize an isolated AudioContext so existing dialogue audio is untouched. */
  function getChaosAudio() {
    if (!chaosAudioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      chaosAudioCtx = new Ctx();
    }
    if (chaosAudioCtx.state === 'suspended') {
      chaosAudioCtx.resume().catch(() => {});
    }
    return chaosAudioCtx;
  }

  function tone(ctx, { type = 'sine', f1, f2, start, dur, gain = 0.14 }) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, start);
    if (f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), start + dur);
    g.gain.setValueAtTime(0.001, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  /** Short comedic Web Audio sound effects (no interference with dialogue tracks). */
  function playChaosSfx(kind) {
    try {
      const ctx = getChaosAudio();
      if (!ctx) return;
      const now = ctx.currentTime + 0.01;
      if (kind === 'boom') {
        tone(ctx, { type: 'sine', f1: 155, f2: 34, start: now, dur: 0.48, gain: 0.34 });
        tone(ctx, { type: 'triangle', f1: 95, f2: 28, start: now, dur: 0.35, gain: 0.22 });
      } else if (kind === 'siren') {
        for (let i = 0; i < 4; i++) {
          const t = now + i * 0.19;
          tone(ctx, { type: 'square', f1: i % 2 === 0 ? 780 : 540, f2: i % 2 === 0 ? 920 : 480, start: t, dur: 0.16, gain: 0.07 });
        }
      } else if (kind === 'buzzer') {
        tone(ctx, { type: 'sawtooth', f1: 190, f2: 115, start: now, dur: 0.22, gain: 0.11 });
        tone(ctx, { type: 'sawtooth', f1: 165, f2: 95, start: now + 0.16, dur: 0.28, gain: 0.11 });
      } else if (kind === 'fanfare') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          tone(ctx, { type: 'triangle', f1: freq, start: now + idx * 0.09, dur: 0.18, gain: 0.13 });
        });
      } else if (kind === 'snack') {
        tone(ctx, { type: 'sine', f1: 587.33, f2: 880, start: now, dur: 0.12, gain: 0.11 });
        tone(ctx, { type: 'sine', f1: 880, f2: 1174.66, start: now + 0.09, dur: 0.14, gain: 0.1 });
      }
    } catch {
      // Ignore audio failures when blocked by browser policy
    }
  }

  function playReusedPanicFaaah() {
    try {
      if (!panicFaaah) {
        panicFaaah = new Audio('faaah.mp3');
        panicFaaah.volume = 0.55;
      }
      panicFaaah.pause();
      panicFaaah.currentTime = 0;
      panicFaaah.play().catch(() => {});
    } catch {
      // Ignore playback error
    }
  }

  // --- Mount Chai & Samosa HUD Counters next to ₹100 Wallet ---
  const chaiValueEl = el('strong', { id: 'chaiCount' }, '0');
  const chaiChip = el('div', {
    className: 'snack-counter',
    id: 'chaiCounter',
    'aria-label': 'Chai cups earned'
  }, el('span', {}, '☕ CHAI'), chaiValueEl);

  const samosaValueEl = el('strong', { id: 'samosaCount' }, '0');
  const samosaChip = el('div', {
    className: 'snack-counter',
    id: 'samosaCounter',
    'aria-label': 'Samosas earned'
  }, el('span', {}, '🔺 SAMOSA'), samosaValueEl);

  const walletEl = document.getElementById('wallet');
  if (walletEl && walletEl.nextSibling) {
    roomActions.insertBefore(samosaChip, walletEl.nextSibling);
    roomActions.insertBefore(chaiChip, samosaChip);
  } else {
    roomActions.append(chaiChip, samosaChip);
  }

  // --- Mount Bhopal Inside Jokes Notification Container ---
  const toastStack = el('div', {
    className: 'bhopal-toasts',
    id: 'bhopalToasts',
    role: 'status',
    'aria-live': 'polite'
  });
  gameRoot.append(toastStack);

  function showBhopalNotification(message, tag = 'BHOPAL MOHALLA DISPATCH') {
    const now = Date.now();
    const lastSeen = recentToasts.get(message) || 0;
    if (now - lastSeen < 2500) return;
    recentToasts.set(message, now);

    while (toastStack.children.length >= 3) {
      toastStack.firstElementChild.remove();
    }

    const toast = el('div', { className: 'bhopal-toast' },
      el('span', { className: 'bhopal-toast-tag' }, tag),
      el('p', {}, message)
    );
    toastStack.append(toast);

    setTimeout(() => {
      toast.classList.add('leaving');
      setTimeout(() => toast.remove(), 300);
    }, 4200);
  }

  function pulseCounter(chip) {
    chip.classList.remove('got-snack');
    void chip.offsetWidth;
    chip.classList.add('got-snack');
  }

  function awardSnacks({ chai = 0, samosa = 0, reason = '' }) {
    if (chai > 0) {
      chaiCount += chai;
      chaiValueEl.textContent = String(chaiCount);
      pulseCounter(chaiChip);
    }
    if (samosa > 0) {
      samosaCount += samosa;
      samosaValueEl.textContent = String(samosaCount);
      pulseCounter(samosaChip);
    }
    if (chai > 0 || samosa > 0) {
      playChaosSfx('snack');
    }
    if (reason) {
      showBhopalNotification(reason, 'CHAI & SAMOSA ECONOMY');
    }
  }

  // --- Mount Chaos Dock (DO NOT PRESS + Quick Chaos Triggers) ---
  const doNotPressBtn = el('button', {
    type: 'button',
    className: 'do-not-press',
    id: 'doNotPressBtn',
    'aria-label': 'Do not press emergency chaos button',
    onClick: triggerChaosPanic
  },
    el('strong', {}, 'DO NOT PRESS'),
    el('small', {}, '⚠️ RISHTEDAAR ALERT HAZARD')
  );

  const lectureTriggerBtn = el('button', {
    type: 'button',
    className: 'chaos-chip lecture-btn',
    id: 'openLectureBtn',
    onClick: () => openLecturePopup()
  }, '📢 Family Lecture?');

  const captchaTriggerBtn = el('button', {
    type: 'button',
    className: 'chaos-chip captcha-btn',
    id: 'openCaptchaBtn',
    onClick: () => openCaptchaModal()
  }, '🛡️ Sharma Ji CAPTCHA');

  const chaosDock = el('div', { className: 'chaos-dock', id: 'chaosDock' },
    doNotPressBtn,
    el('div', { className: 'chaos-mini-row' }, lectureTriggerBtn, captchaTriggerBtn)
  );
  roomHeader.insertAdjacentElement('afterend', chaosDock);

  // --- Siren Vignette & Emergency Gossip Alert Banner ---
  const sirenOverlay = el('div', { className: 'chaos-siren-overlay', 'aria-hidden': 'true' });
  livingRoom.append(sirenOverlay);

  const panicThumb = el('div', { className: 'chaos-panic-thumb', 'aria-hidden': 'true' });
  const alertTitle = el('h3', { className: 'chaos-alert-title' }, 'EMERGENCY GOSSIP ALERT!');
  const alertSub = el('p', { className: 'chaos-alert-sub' },
    'Button daba diya?! Pure mohalle ke WhatsApp groups me LIVE alert chala gaya hai!'
  );

  const alertBanner = el('aside', {
    className: 'chaos-alert-banner',
    id: 'chaosAlertBanner',
    role: 'alert',
    hidden: true
  },
    panicThumb,
    el('div', {},
      el('div', { className: 'chaos-alert-head' },
        el('span', { className: 'chaos-alert-tag' }, '🚨 BREAKING MOHALLA EMERGENCY'),
        el('button', {
          type: 'button',
          className: 'chaos-close-x',
          id: 'dismissPanicBtn',
          onClick: stopChaosPanic
        }, '✕ Dismiss')
      ),
      alertTitle,
      alertSub,
      el('div', { className: 'chaos-alert-actions' },
        el('button', {
          type: 'button',
          className: 'control captcha-launch',
          id: 'alertCaptchaBtn',
          onClick: () => { stopChaosPanic(); openCaptchaModal(); }
        }, 'Verify: Sharma Ji CAPTCHA'),
        el('button', {
          type: 'button',
          className: 'control',
          id: 'alertLectureBtn',
          onClick: () => { stopChaosPanic(); openLecturePopup(); }
        }, 'Open Family Lecture')
      )
    )
  );
  gameRoot.append(alertBanner);

  function stopChaosPanic() {
    clearChaosTimers();
    livingRoom.classList.remove('chaos-shake', 'chaos-zoom', 'chaos-glitch', 'chaos-panic');
    alertBanner.hidden = true;
    if (panicFaaah) {
      panicFaaah.pause();
      panicFaaah.currentTime = 0;
    }
  }

  function triggerDramaticReaction(classes = ['chaos-shake', 'chaos-zoom']) {
    livingRoom.classList.remove('chaos-shake', 'chaos-zoom', 'chaos-glitch');
    void livingRoom.offsetWidth;
    livingRoom.classList.add(...classes);
    scheduleChaos(() => {
      livingRoom.classList.remove('chaos-shake', 'chaos-zoom', 'chaos-glitch');
    }, 1000);
  }

  function triggerChaosPanic() {
    stopChaosPanic();
    chaosActivated = true;
    captchaTriggerBtn.classList.add('captcha-hot');

    playChaosSfx('boom');
    scheduleChaos(() => playChaosSfx('siren'), 180);
    scheduleChaos(() => playReusedPanicFaaah(), 320);

    triggerDramaticReaction(['chaos-shake', 'chaos-zoom']);
    livingRoom.classList.add('chaos-panic');

    let thumbIdx = 0;
    panicThumb.style.backgroundImage = `url(${PANIC_THUMBNAILS[0]})`;
    panicThumbTimer = setInterval(() => {
      thumbIdx = (thumbIdx + 1) % PANIC_THUMBNAILS.length;
      panicThumb.style.backgroundImage = `url(${PANIC_THUMBNAILS[thumbIdx]})`;
    }, 450);

    alertTitle.textContent = '🚨 EMERGENCY GOSSIP ALERT!';
    alertSub.textContent = 'Aapne "DO NOT PRESS" daba diya! Dada Ji shocked, Papa Ji checking Sharma Ji status, Nani Ji dialling Mama Ji!';
    alertBanner.hidden = false;

    showBhopalNotification(BHOPAL_JOKES.mpNagar, 'MP NAGAR EXPRESS');
    awardSnacks({ chai: 1, reason: '+1 Stress-Chai unlocked during panic!' });

    scheduleChaos(() => {
      livingRoom.classList.add('chaos-glitch');
      showBhopalNotification(BHOPAL_JOKES.hostelWifi, 'HOSTEL NETWORK');
    }, 1150);

    scheduleChaos(() => {
      livingRoom.classList.remove('chaos-glitch', 'chaos-panic');
      clearInterval(panicThumbTimer);
      panicThumbTimer = 0;
    }, 6200);
  }

  // --- Hostile / Sabotage UX: Sharma Ji's Son CAPTCHA ---
  const captchaFeedback = el('div', {
    className: 'captcha-feedback',
    id: 'captchaFeedback',
    role: 'status',
    hidden: true
  });
  const captchaMiniStatus = el('span', { className: 'chaos-mini-status', id: 'captchaMiniStatus' },
    'Optional Chaos Check • Exit anytime'
  );

  const captchaOptionsWrap = el('div', { className: 'captcha-options' },
    ...CAPTCHA_OPTIONS.map((opt, idx) =>
      el('button', {
        type: 'button',
        className: 'captcha-option',
        'data-captcha-idx': String(idx),
        onClick: () => evaluateCaptcha(opt)
      }, opt.label)
    )
  );

  const captchaBackdrop = el('div', {
    className: 'chaos-modal-backdrop',
    id: 'captchaModal',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'captchaTitle',
    hidden: true,
    onClick: (e) => {
      if (e.target === captchaBackdrop) closeCaptchaModal();
    }
  },
    el('div', { className: 'chaos-card chaos-captcha-card' },
      el('div', { className: 'chaos-card-top' },
        el('span', { className: 'chaos-badge' }, 'HOSTILE UX • RISHTEDAAR GATE'),
        el('button', {
          type: 'button',
          className: 'chaos-close-x',
          id: 'captchaCloseX',
          'aria-label': 'Exit CAPTCHA',
          onClick: closeCaptchaModal
        }, '✕ Exit')
      ),
      el('h2', { id: 'captchaTitle' }, "Prove you are Sharma Ji's son."),
      el('p', { className: 'chaos-card-desc' },
        'Mohalla Firewall requires identity proof. Choose carefully — or exit anytime.'
      ),
      captchaOptionsWrap,
      captchaFeedback,
      el('div', { className: 'chaos-card-footer' },
        captchaMiniStatus,
        el('button', {
          type: 'button',
          className: 'control',
          id: 'captchaExitBtn',
          onClick: closeCaptchaModal
        }, 'Exit Verification')
      )
    )
  );
  gameRoot.append(captchaBackdrop);

  function evaluateCaptcha(option) {
    captchaFeedback.hidden = false;
    captchaFeedback.classList.remove('verified', 'shake');
    void captchaFeedback.offsetWidth;
    captchaFeedback.textContent = option.feedback;

    if (option.ok) {
      captchaFeedback.classList.add('verified');
      captchaMiniStatus.textContent = 'Verified as Authentic Indian Beta ✓';
      playChaosSfx('fanfare');
      if (!captchaRewardGiven) {
        captchaRewardGiven = true;
        awardSnacks({ chai: 1, samosa: 1, reason: 'Sympathy Chai & Samosa granted!' });
      }
    } else {
      captchaFeedback.classList.add('shake');
      captchaMiniStatus.textContent = 'Sabotage Security: Impostor Suspected';
      playChaosSfx('buzzer');
      triggerDramaticReaction(['chaos-shake']);
      if (option.label.includes('4 AM')) {
        showBhopalNotification(BHOPAL_JOKES.hostelWifi, 'ROUTER LOG');
      } else if (option.label.includes('JEE')) {
        showBhopalNotification(BHOPAL_JOKES.attendance, 'ACADEMIC CHECK');
      }
    }
  }

  function openCaptchaModal() {
    closeLecturePopup();
    captchaFeedback.hidden = true;
    captchaFeedback.classList.remove('verified', 'shake');
    captchaMiniStatus.textContent = chaosActivated
      ? 'Chaos Mode Active • Optional Check'
      : 'Optional Chaos Check • Exit anytime';
    captchaBackdrop.hidden = false;
    const firstOpt = captchaOptionsWrap.querySelector('button');
    if (firstOpt) firstOpt.focus();
  }

  function closeCaptchaModal() {
    captchaBackdrop.hidden = true;
  }

  // --- Reverse Logic: Fake Optional Family Lecture Popup ---
  const lectureAvatarEl = el('div', { className: 'lecture-avatar', 'aria-hidden': 'true' });
  const lectureCounterEl = el('div', { className: 'lecture-count-pill', id: 'lectureCountPill' },
    'FAMILY LECTURE #1 • OPTIONAL (?)'
  );
  const lectureSpeakerEl = el('div', { className: 'chaos-mini-status', id: 'lectureSpeaker' }, '');
  const lectureQuoteEl = el('p', { className: 'lecture-quote', id: 'lectureQuote' }, '');
  const confettiLayer = el('div', { className: 'chaos-confetti', 'aria-hidden': 'true' });
  const lectureCelebrationTitle = el('strong', { id: 'lectureCelebrateText' },
    'Congratulations! You unlocked another family lecture.'
  );
  const lectureCelebrationSub = el('small', { id: 'lectureCelebrateSub' },
    'Reverse Logic Activated: Clicking Cancel only adds more relatives to the group call.'
  );
  const lectureCelebration = el('div', {
    className: 'lecture-celebration',
    id: 'lectureCelebration',
    hidden: true
  }, confettiLayer, lectureCelebrationTitle, lectureCelebrationSub);

  const lectureBackdrop = el('div', {
    className: 'chaos-modal-backdrop',
    id: 'lectureModal',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'lectureTitle',
    hidden: true
  },
    el('div', { className: 'chaos-card chaos-lecture-card' },
      el('div', { className: 'chaos-card-top' },
        el('span', { className: 'chaos-badge' }, 'OPTIONAL FAMILY UPDATE'),
        el('button', {
          type: 'button',
          className: 'chaos-close-x',
          id: 'lectureCloseBtn',
          'aria-label': 'Close family lecture popup',
          onClick: closeLecturePopup
        }, '✕ Close')
      ),
      el('h2', { id: 'lectureTitle' }, 'Attend Optional Family Lecture?'),
      el('div', { className: 'lecture-meta-row' },
        lectureAvatarEl,
        el('div', {},
          lectureCounterEl,
          lectureSpeakerEl,
          lectureQuoteEl
        )
      ),
      lectureCelebration,
      el('div', { className: 'lecture-actions' },
        el('button', {
          type: 'button',
          className: 'control lecture-listen-btn',
          id: 'lectureListenBtn',
          onClick: handleLectureListen
        }, 'Listen Quietly'),
        el('button', {
          type: 'button',
          className: 'control lecture-cancel-btn',
          id: 'lectureCancelBtn',
          onClick: handleLectureReverseCancel
        }, 'Cancel')
      )
    )
  );
  gameRoot.append(lectureBackdrop);

  function renderLectureContent() {
    const item = FAMILY_LECTURES[lectureIndex % FAMILY_LECTURES.length];
    lectureAvatarEl.style.backgroundPosition = item.portrait;
    lectureCounterEl.textContent = `FAMILY LECTURE #${lecturesUnlocked} • OPTIONAL (?)`;
    lectureSpeakerEl.textContent = item.speaker;
    lectureQuoteEl.textContent = item.quote;
  }

  function spawnConfetti() {
    confettiLayer.replaceChildren();
    const colors = ['#ffe169', '#a4d951', '#ff705c', '#fff6dc', '#74d3ae'];
    for (let i = 0; i < 18; i++) {
      const bit = document.createElement('i');
      bit.style.left = `${(i * 19 + 7) % 96}%`;
      bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = `${(i % 5) * 0.06}s`;
      confettiLayer.append(bit);
    }
  }

  function handleLectureReverseCancel() {
    lecturesUnlocked += 1;
    lectureIndex = (lectureIndex + 1) % FAMILY_LECTURES.length;
    renderLectureContent();

    lectureCelebration.hidden = false;
    lectureCelebrationTitle.textContent = 'Congratulations! You unlocked another family lecture.';
    lectureCelebrationSub.textContent = `Total lectures unlocked: ${lecturesUnlocked}. (Use the ✕ Close button at top-right to actually escape!)`;
    spawnConfetti();
    playChaosSfx('fanfare');
    triggerDramaticReaction(['chaos-zoom']);
    showBhopalNotification(BHOPAL_JOKES.attendance, 'FAMILY LOGIC');
  }

  function handleLectureListen() {
    lectureCelebration.hidden = false;
    confettiLayer.replaceChildren();
    lectureCelebrationTitle.textContent = 'Sanskaari Beta Bonus!';
    lectureCelebrationSub.textContent = 'You nodded politely for 12 minutes. Mummy handed you +1 Samosa and left.';
    awardSnacks({ samosa: 1 });
  }

  function openLecturePopup() {
    closeCaptchaModal();
    lectureCelebration.hidden = true;
    renderLectureContent();
    lectureBackdrop.hidden = false;
    showBhopalNotification(BHOPAL_JOKES.attendance, 'BHOPAL COLLEGE LIFE');
  }

  function closeLecturePopup() {
    lectureBackdrop.hidden = true;
  }

  // --- Non-destructive Integrations with Existing Game Flows ---
  document.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target) return;

    // Dada Ji choices
    if (target.matches('#choicePanel .choice')) {
      const kind = target.dataset.kind;
      if (kind === 'love' && !dadaLoveChaiGiven) {
        scheduleChaos(() => {
          if (!dadaLoveChaiGiven && livingRoom.classList.contains('open') && livingRoom.classList.contains('affection')) {
            dadaLoveChaiGiven = true;
            awardSnacks({ chai: 1, reason: 'Dada Ji ne ₹100 ke saath +1 Chai bhi pilayi!' });
          }
        }, 900);
      } else if (kind === 'jee' || kind === 'football') {
        showBhopalNotification(BHOPAL_JOKES.attendance, 'JEE REALITY CHECK');
      }
    }

    // Mummy choices
    if (target.matches('[data-mum="food"]')) {
      awardSnacks({ chai: 1, samosa: 2, reason: 'Mummy special: +2 Samosa & +1 Chai!' });
    } else if (target.matches('[data-mum="study"]')) {
      showBhopalNotification(BHOPAL_JOKES.mpNagar, 'GOSSIP SPEEDOMETER');
    }

    // Papa coming-out shock
    if (target.id === 'comeOut') {
      scheduleChaos(() => {
        showBhopalNotification(BHOPAL_JOKES.hostelWifi, 'BUFFERING…');
      }, 950);
    }

    // Cleanly close chaos distractions when navigating relatives or replaying intro
    if (target.matches('[data-relative]')) {
      stopChaosPanic();
      closeCaptchaModal();
      closeLecturePopup();
    }

    if (target.id === 'replayOpening' || target.id === 'restart') {
      resetChaosState();
    }
  });

  // Watch gossip map & town finale cleanly via MutationObserver
  if (mapSection) {
    new MutationObserver(() => {
      if (mapSection.classList.contains('active')) {
        stopChaosPanic();
        closeCaptchaModal();
        closeLecturePopup();
        showBhopalNotification(BHOPAL_JOKES.mpNagar, 'MOHALLA RADAR');
      }
    }).observe(mapSection, { attributes: true, attributeFilter: ['class'] });
  }

  let finaleChaiClaimed = false;
  if (townFinalSection) {
    new MutationObserver(() => {
      if (!townFinalSection.hidden && !finaleChaiClaimed) {
        finaleChaiClaimed = true;
        awardSnacks({ chai: 1, reason: 'Chai Wale Uncle served +1 Chai with breaking news!' });
      }
    }).observe(townFinalSection, { attributes: true, attributeFilter: ['hidden'] });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!captchaBackdrop.hidden) closeCaptchaModal();
    if (!lectureBackdrop.hidden) closeLecturePopup();
    if (!alertBanner.hidden) stopChaosPanic();
  });

  function resetChaosState() {
    stopChaosPanic();
    closeCaptchaModal();
    closeLecturePopup();
    chaiCount = 0;
    samosaCount = 0;
    dadaLoveChaiGiven = false;
    captchaRewardGiven = false;
    finaleChaiClaimed = false;
    chaosActivated = false;
    lecturesUnlocked = 1;
    lectureIndex = 0;
    chaiValueEl.textContent = '0';
    samosaValueEl.textContent = '0';
    captchaTriggerBtn.classList.remove('captcha-hot');
    toastStack.replaceChildren();
    recentToasts.clear();
  }
})();
