/* ==========================================================================
   Saja 2026 Wrapped — Interactive 12-Page Controller & Keepsake Generator
   ========================================================================== */

(function () {
  const C = window.SajaContent;
  const S = window.SajaSVGs;

  const state = {
    page: 0,
    direction: 'next',
    timelineIdx: 3, // default to 2026, clickable 2023..2026
    flippedCards: {},
    polaroidOrder: [0, 1, 2, 3],
    revealedStats: {},
    seasonId: 'winter',
    vinylTrack: 0,
    vinylPlaying: true,
    giftStage: 0, // 0, 1, 2 -> 3 unwrapped
    globeShakes: 0,
    jarIndex: -1,
    jarOpenedSet: {},
    jarShowAll: false,
    claimedCoupons: {},
    letterOpen: false,
    dodgeCount: 0,
    accepted2027: false
  };

  let atmosphere = null;
  let toastTimer = null;

  const els = {};

  function init() {
    els.storyBars = document.getElementById('story-bars');
    els.viewport = document.getElementById('page-viewport');
    els.container = document.getElementById('page-container');
    els.prevBtn = document.getElementById('prev-btn');
    els.nextBtn = document.getElementById('next-btn');
    els.pageNum = document.getElementById('page-num');
    els.pageTitle = document.getElementById('page-title');
    els.soundBtn = document.getElementById('sound-btn');
    els.menuBtn = document.getElementById('menu-btn');
    els.drawerBackdrop = document.getElementById('drawer-backdrop');
    els.drawer = document.getElementById('chapter-drawer');
    els.drawerClose = document.getElementById('drawer-close');
    els.drawerList = document.getElementById('drawer-list');
    els.toast = document.getElementById('toast');

    const canvas = document.getElementById('atmosphere-canvas');
    atmosphere = new window.SajaAtmosphere(canvas);

    buildStoryBars();
    buildDrawerList();
    bindChromeEvents();
    updateSoundButton();
    renderPage(true);
  }

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('visible');
    }, 2400);
  }

  function buildStoryBars() {
    els.storyBars.innerHTML = C.chapters
      .map((ch, idx) => `
        <button class="story-bar-btn" data-jump="${idx}" aria-label="go to page ${ch.num} ${ch.name}">
          <span class="story-bar-track"><span class="story-bar-fill"></span></span>
        </button>
      `)
      .join('');

    els.storyBars.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump]');
      if (!btn) return;
      goToPage(Number(btn.dataset.jump));
    });
  }

  function buildDrawerList() {
    els.drawerList.innerHTML = C.chapters
      .map((ch, idx) => `
        <button class="drawer-item" data-jump="${idx}">
          <span class="drawer-num">${ch.num}</span>
          <span class="drawer-text">
            <span class="drawer-name">${ch.name}</span>
            <span class="drawer-sub">${ch.sub}</span>
          </span>
        </button>
      `)
      .join('');

    els.drawerList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump]');
      if (!btn) return;
      closeDrawer();
      goToPage(Number(btn.dataset.jump));
    });
  }

  function openDrawer() {
    els.drawer.classList.add('open');
    els.drawerBackdrop.classList.add('open');
  }

  function closeDrawer() {
    els.drawer.classList.remove('open');
    els.drawerBackdrop.classList.remove('open');
  }

  function updateSoundButton() {
    const on = window.SajaAudio.enabled;
    els.soundBtn.innerHTML = `${on ? S.icons.soundOn : S.icons.soundOff}<span>${on ? 'music on' : 'music off'}</span>`;
    els.soundBtn.classList.toggle('is-active', on);
  }

  function bindChromeEvents() {
    els.prevBtn.addEventListener('click', () => goToPage(state.page - 1));
    els.nextBtn.addEventListener('click', () => goToPage(state.page + 1));

    els.soundBtn.addEventListener('click', () => {
      const on = window.SajaAudio.toggle();
      updateSoundButton();
      showToast(on ? 'soft music playing for Saja' : 'music paused');
    });

    els.menuBtn.addEventListener('click', openDrawer);
    els.drawerClose.addEventListener('click', closeDrawer);
    els.drawerBackdrop.addEventListener('click', closeDrawer);

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (els.drawer.classList.contains('open')) {
        if (e.key === 'Escape') closeDrawer();
        return;
      }
      if (e.key === 'ArrowRight') {
        goToPage(state.page + 1);
      } else if (e.key === 'ArrowLeft') {
        goToPage(state.page - 1);
      }
    });

    // Touch swipe left / right
    let touchStartX = 0;
    let touchStartY = 0;
    els.viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    els.viewport.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goToPage(state.page + 1);
        else goToPage(state.page - 1);
      }
    }, { passive: true });

    // Subtle global tap sparkle (and fireworks on Page 12!)
    document.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.chapter-drawer')) return;
      const ch = C.chapters[state.page];
      if (ch.id === 'finale') {
        atmosphere.launchFirework(e.clientX, e.clientY);
        window.SajaAudio.playEffect('firework');
      } else if (!e.target.closest('button')) {
        atmosphere.burst(e.clientX, e.clientY, ch.id === 'christmas' ? 'snow' : 'soft');
      }
    });
  }

  function goToPage(nextIndex) {
    if (nextIndex < 0 || nextIndex >= C.chapters.length || nextIndex === state.page) return;
    state.direction = nextIndex > state.page ? 'next' : 'prev';
    state.page = nextIndex;
    window.SajaAudio.playEffect('page');
    renderPage(true);
  }

  function syncChrome() {
    const ch = C.chapters[state.page];

    // Theme & particle mode (respect active season on Page 6)
    if (ch.id === 'seasons') {
      const activeSeason = C.seasons2026.find(s => s.id === state.seasonId) || C.seasons2026[0];
      document.body.dataset.theme = activeSeason.theme;
      atmosphere.setMode(activeSeason.mode);
    } else {
      document.body.dataset.theme = ch.theme;
      atmosphere.setMode(ch.mode);
    }

    // Story bars
    const bars = els.storyBars.querySelectorAll('.story-bar-btn');
    bars.forEach((b, idx) => {
      b.classList.toggle('done', idx < state.page);
      b.classList.toggle('active', idx === state.page);
    });

    // Drawer active item
    const drawerItems = els.drawerList.querySelectorAll('.drawer-item');
    drawerItems.forEach((item, idx) => {
      item.classList.toggle('active', idx === state.page);
    });

    // Bottom nav labels (strictly zero punctuation!)
    els.prevBtn.disabled = state.page === 0;
    const isLast = state.page === C.chapters.length - 1;
    els.nextBtn.disabled = isLast;
    els.nextBtn.innerHTML = isLast
      ? `<span>end of wrapped</span>${S.icons.heart}`
      : `<span>next page</span>${S.icons.arrowRight}`;

    els.pageNum.textContent = `page ${ch.num} of 12`;
    els.pageTitle.textContent = ch.name;
  }

  function renderPage(animateEntrance) {
    const shouldAnimate = animateEntrance !== false;
    syncChrome();
    if (shouldAnimate) {
      els.viewport.scrollTop = 0;
    }

    const ch = C.chapters[state.page];
    const builders = {
      cover: buildCoverPage,
      origin: buildOriginPage,
      older: buildOlderGirlPage,
      lastyear: buildLastYearPage,
      stats: buildStatsPage,
      seasons: buildSeasonsPage,
      vinyl: buildVinylPage,
      christmas: buildChristmasPage,
      jar: buildJarPage,
      coupons: buildCouponsPage,
      letter: buildLetterPage,
      finale: buildFinalePage
    };

    if (shouldAnimate) {
      els.container.className = 'page-container ' + (state.direction === 'next' ? 'page-enter-next' : 'page-enter-prev');
    } else {
      els.container.className = 'page-container no-page-anim';
    }
    els.container.innerHTML = builders[ch.id]();
    bindPageInteractions(ch.id, shouldAnimate);
  }

  /* ========================================================================
     12 Page Builders (ZERO punctuation marks, ZERO emojis in all text!)
     ======================================================================== */

  function buildCoverPage() {
    return `
      <div class="cover-stage">
        <div class="cover-year-badge reveal delay-1">
          ${S.icons.sparkle}
          <span>december 2026 edition</span>
          ${S.icons.sparkle}
        </div>
        <div class="cover-emblem reveal delay-2">
          <div class="cover-orbit"></div>
          ${S.coverEmblem()}
        </div>
        <div class="reveal delay-3">
          <div class="display-name">Saja</div>
          <h1 class="display-title">your 2026 wrapped</h1>
        </div>
        <div class="cover-sublines reveal delay-4">
          <p class="subtitle">twelve little pages made only for my favorite girl</p>
          <p class="handwritten">three years in the making and still my whole heart</p>
        </div>
        <div class="cover-cta-wrap reveal delay-5">
          <button class="cta-btn" id="open-wrapped-btn">
            <span>open your wrapped</span>
            ${S.icons.arrowRight}
          </button>
          <span class="soft-hint">tap anywhere for sparkles or turn on soft music up top</span>
        </div>
      </div>
    `;
  }

  function buildOriginPage() {
    const active = C.timelineYears[state.timelineIdx];
    return `
      <div class="eyebrow reveal delay-1">${S.icons.star}<span>chapter 02 where it started</span></div>
      <h2 class="display-title reveal delay-2">we met <span class="highlight-italic">three years ago</span></h2>
      <p class="subtitle reveal delay-3">from 2023 through last year and all of 2026 every single day with you has been my favorite</p>

      <div class="glass-card timeline-card reveal delay-4">
        <div class="timeline-track">
          <div class="timeline-line"></div>
          ${C.timelineYears.map((item, i) => `
            <button class="year-node ${i === state.timelineIdx ? 'active' : ''}" data-year-idx="${i}">
              <span class="year-dot">${S.icons.star}</span>
              <span class="year-label">${item.year}</span>
            </button>
          `).join('')}
        </div>
        <div class="year-memory-box" id="year-memory-box">
          <span class="year-memory-tag">${active.tag}</span>
          <p class="year-memory-text">${active.text}</p>
        </div>
      </div>

      <div class="counter-strip reveal delay-5">
        <div class="counter-pill">
          <span class="counter-num" data-count-to="3">0</span>
          <span class="counter-desc">unforgettable years</span>
        </div>
        <div class="counter-pill">
          <span class="counter-num" data-count-to="36">0</span>
          <span class="counter-desc">months loving Saja</span>
        </div>
        <div class="counter-pill">
          <span class="counter-num" data-count-to="1095">0</span>
          <span class="counter-desc">days and counting</span>
        </div>
      </div>
      <span class="soft-hint reveal delay-6">tap each year star above to read every chapter</span>
    `;
  }

  function buildOlderGirlPage() {
    return `
      <div class="eyebrow reveal delay-1">${S.icons.crown}<span>chapter 03 appreciation</span></div>
      <h2 class="display-title reveal delay-2">my favorite <span class="highlight-italic">older girl</span></h2>
      <div class="older-hero-art reveal delay-2">${S.olderGirlBunnies()}</div>
      <p class="subtitle reveal delay-3">you had a head start on life and somehow still waited around for me</p>

      <div class="flip-grid reveal delay-4">
        ${C.olderGirlCards.map((card, idx) => `
          <div class="flip-card ${state.flippedCards[idx] ? 'flipped' : ''}" data-flip="${idx}" role="button" tabindex="0">
            <div class="flip-inner">
              <div class="flip-face flip-front">
                <span class="flip-badge">${card.badge}</span>
                <span class="flip-front-title">${card.front}</span>
                <span class="soft-hint">tap to flip</span>
              </div>
              <div class="flip-face flip-back">
                <span class="flip-badge">${card.front}</span>
                <p class="flip-back-copy">${card.back}</p>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function buildLastYearPage() {
    const topIdx = state.polaroidOrder[0];
    const story = C.lastYearPolaroids[topIdx];
    return `
      <div class="eyebrow reveal delay-1">${S.icons.sparkle}<span>chapter 04 throwback</span></div>
      <h2 class="display-title reveal delay-2">looking back at <span class="highlight-italic">last year</span></h2>
      <p class="subtitle reveal delay-3">before we celebrate 2026 i had to give 2025 its flowers because last year made us who we are tonight</p>

      <div class="polaroid-layout reveal delay-4">
        <div class="polaroid-deck" id="polaroid-deck" role="button" tabindex="0">
          ${state.polaroidOrder.map((cardIdx, pos) => {
            const p = C.lastYearPolaroids[cardIdx];
            return `
              <div class="polaroid-card pos-${pos}">
                <div class="polaroid-art">${S.polaroidArt(cardIdx)}</div>
                <div class="polaroid-caption">${p.caption}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="glass-card polaroid-story soft-swap">
          <span class="polaroid-story-step">${story.step}</span>
          <h3 class="polaroid-story-title">${story.title}</h3>
          <p class="polaroid-story-body">${story.body}</p>
          <div class="polaroid-actions">
            <button class="cta-btn" id="next-polaroid-btn">
              <span>next 2025 frame</span>
              ${S.icons.arrowRight}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function buildStatsPage() {
    return `
      <div class="eyebrow reveal delay-1">${S.icons.heart}<span>chapter 05 by the numbers</span></div>
      <h2 class="display-title reveal delay-2">your <span class="highlight-italic">2026</span> love stats</h2>
      <p class="subtitle reveal delay-3">real data collected straight from my heart all year long tap any card for a hidden truth</p>

      <div class="stats-grid reveal delay-4">
        ${C.stats2026.map((st, idx) => `
          <div class="glass-card stat-tile ${state.revealedStats[idx] ? 'revealed' : ''}" data-stat="${idx}" role="button" tabindex="0">
            <div class="stat-top">
              <span class="stat-label">${st.label}</span>
              ${S.icons.sparkle}
            </div>
            <div class="stat-value">
              ${st.countTarget
                ? `<span data-count-to="${st.countTarget}">0</span><span>${st.suffix}</span>`
                : st.displayText}
            </div>
            <p class="stat-note">${st.note}</p>
            <div class="stat-bar-bg">
              <div class="stat-bar-fill" data-bar-width="${st.bar}"></div>
            </div>
            <div class="stat-secret">${st.secret}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function buildSeasonsPage() {
    const active = C.seasons2026.find(s => s.id === state.seasonId) || C.seasons2026[0];
    return `
      <div class="eyebrow reveal delay-1">${S.icons.sparkle}<span>chapter 06 all year round</span></div>
      <h2 class="display-title reveal delay-2">four seasons <span class="highlight-italic">loving you</span></h2>
      <p class="subtitle reveal delay-3">tap each season of 2026 and watch the whole mood shift with it</p>

      <div class="season-tabs reveal delay-3">
        ${C.seasons2026.map(s => `
          <button class="season-tab ${s.id === active.id ? 'active' : ''}" data-season="${s.id}">
            <span>${s.label}</span>
          </button>
        `).join('')}
      </div>

      <div class="glass-card season-showcase reveal delay-4">
        <div class="season-art-box soft-swap">${S.seasonArt(active.id)}</div>
        <div class="season-copy soft-swap">
          <span class="season-mood">${active.mood}</span>
          <h3 class="season-heading">${active.heading}</h3>
          <p class="season-body">${active.body}</p>
        </div>
      </div>
    `;
  }

  function buildVinylPage() {
    const activeTrack = C.vinylTracks[state.vinylTrack];
    return `
      <div class="eyebrow reveal delay-1">${S.icons.star}<span>chapter 07 soundtrack</span></div>
      <h2 class="display-title reveal delay-2">if 2026 was <span class="highlight-italic">your record</span></h2>
      <p class="subtitle reveal delay-3">five tracks played on repeat all year pick any track to spin the vinyl</p>

      <div class="vinyl-layout reveal delay-4">
        <div class="turntable-wrap" id="turntable-toggle" role="button" tabindex="0">
          <div class="vinyl-disc ${state.vinylPlaying ? 'spinning' : ''}">
            ${S.vinylDisc(activeTrack.color)}
          </div>
          <div class="tonearm-svg ${state.vinylPlaying ? 'engaged' : ''}">
            ${S.tonearm()}
          </div>
        </div>

        <div class="track-panel">
          ${C.vinylTracks.map((tr, idx) => `
            <button class="track-item ${idx === state.vinylTrack ? 'active' : ''}" data-track="${idx}">
              <span class="track-left">
                <span class="track-num">${tr.num}</span>
                <span class="track-name">${tr.name}</span>
              </span>
              <span class="eq-bars" aria-hidden="true">
                <span class="eq-bar"></span>
                <span class="eq-bar"></span>
                <span class="eq-bar"></span>
              </span>
            </button>
          `).join('')}
          <div class="lyric-card">${activeTrack.lyric}</div>
        </div>
      </div>
    `;
  }

  function buildChristmasPage() {
    const tapsLeft = 3 - state.giftStage;
    const unwrapped = state.giftStage >= 3;
    return `
      <div class="fairy-lights-wrap reveal delay-1">${S.fairyLights()}</div>
      <div class="eyebrow reveal delay-1">${S.icons.snowflake}<span>chapter 08 december magic</span></div>
      <h2 class="display-title reveal delay-2">our <span class="highlight-italic">christmas 2026</span></h2>
      <p class="subtitle reveal delay-3">christmas just passed and honestly spending december talking to you was the only thing on my whole wishlist</p>

      <div class="christmas-grid reveal delay-4">
        <div class="glass-card xmas-card">
          <span class="stat-label">cozy snow globe</span>
          <button class="snowglobe-btn" id="snowglobe-btn" aria-label="shake the snow globe">
            ${S.snowGlobe()}
          </button>
          <p class="stat-note">two little bunnies wishing each other a cozy december under the same snowfall</p>
          <button class="ghost-btn" id="shake-globe-btn">
            ${S.icons.snowflake}
            <span>${state.globeShakes > 0 ? 'shake for more snow' : 'shake the snow globe'}</span>
          </button>
        </div>

        <div class="glass-card xmas-card">
          <span class="stat-label">late christmas surprise</span>
          ${!unwrapped ? `
            <button class="gift-box-btn" id="gift-box-btn" aria-label="unwrap christmas gift">
              ${S.giftBox(state.giftStage)}
            </button>
            <p class="stat-note">${tapsLeft === 1 ? 'one last tap to pop the ribbon' : `tap the gift ${tapsLeft} times to open your note`}</p>
            <button class="cta-btn" id="unwrap-cta-btn">
              ${S.icons.gift}
              <span>pull the ribbon</span>
            </button>
          ` : `
            <div class="xmas-note-revealed">
              <span class="xmas-note-title">merry christmas my sweet Saja</span>
              <p class="xmas-note-copy">every december since we met three years ago has felt warmer than the last just knowing you are in my life</p>
              <p class="xmas-note-copy">no gift under a tree could ever top waking up to your name on my screen heading into a whole new year</p>
              <span class="handwritten">my favorite gift every single year</span>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function buildJarPage() {
    const hasDrawn = state.jarIndex >= 0;
    const currentNote = hasDrawn ? C.jarNotes[state.jarIndex] : 'tap the glass jar to pull out one of the twelve little things i adore about you';
    return `
      <div class="eyebrow reveal delay-1">${S.icons.heart}<span>chapter 09 pure cuteness</span></div>
      <h2 class="display-title reveal delay-2">the <span class="highlight-italic">little things</span> jar</h2>
      <p class="subtitle reveal delay-3">twelve tiny reasons my heart still melts every single time i think of you</p>

      <div class="jar-layout reveal delay-4">
        <div class="jar-stage">
          <button class="jar-btn" id="jar-btn" aria-label="pull a love note from the jar">
            ${S.loveJar()}
          </button>
          <span class="soft-hint">${Object.keys(state.jarOpenedSet).length} of 12 notes pulled</span>
        </div>

        <div class="jar-note-stage">
          <div class="drawn-note" id="drawn-note-card">
            <span class="drawn-note-count">${hasDrawn ? `note ${String(state.jarIndex + 1).padStart(2, '0')} of 12` : 'ready whenever you are'}</span>
            <p class="drawn-note-text">${currentNote}</p>
          </div>
          <div class="jar-controls">
            <button class="cta-btn" id="pull-note-btn">
              ${S.icons.sparkle}
              <span>${hasDrawn ? 'pull another note' : 'pull your first note'}</span>
            </button>
            <button class="ghost-btn" id="toggle-all-notes-btn">
              <span>${state.jarShowAll ? 'hide full list' : 'read all 12 notes'}</span>
            </button>
          </div>
        </div>
      </div>

      ${state.jarShowAll ? `
        <div class="all-notes-grid reveal">
          ${C.jarNotes.map((n, idx) => `
            <div class="mini-jar-note">
              <strong style="color:var(--accent);display:block;margin-bottom:4px">note ${String(idx + 1).padStart(2, '0')}</strong>
              <span>${n}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function buildCouponsPage() {
    const claimedCount = Object.values(state.claimedCoupons).filter(Boolean).length;
    return `
      <div class="eyebrow reveal delay-1">${S.icons.sparkle}<span>chapter 10 just for you</span></div>
      <h2 class="display-title reveal delay-2">redeemable <span class="highlight-italic">tonight</span></h2>
      <p class="subtitle reveal delay-3">tap every ticket you want to cash in tonight and send me a screenshot</p>

      <div class="coupon-tally reveal delay-3">
        ${S.icons.heart}
        <span>${claimedCount} of 6 tickets claimed by Saja</span>
      </div>

      <div class="coupons-grid reveal delay-4">
        ${C.coupons.map(cp => {
          const claimed = !!state.claimedCoupons[cp.id];
          return `
            <button class="coupon-ticket ${claimed ? 'claimed' : ''}" data-coupon="${cp.id}">
              <span class="coupon-kicker">${cp.kicker}</span>
              <span class="coupon-title">${cp.title}</span>
              <span class="coupon-desc">${cp.desc}</span>
              ${claimed ? `<span class="coupon-stamp">claimed by Saja</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function buildLetterPage() {
    return `
      <div class="eyebrow reveal delay-1">${S.icons.heart}<span>chapter 11 from my heart</span></div>
      <h2 class="display-title reveal delay-2">what i really <span class="highlight-italic">want to say</span></h2>

      ${!state.letterOpen ? `
        <p class="subtitle reveal delay-3">i wrote this slowly and meant every single word tap the wax seal to open it</p>
        <div class="envelope-wrapper reveal delay-4">
          <button class="sealed-envelope" id="open-letter-btn" aria-label="open love letter">
            <div class="envelope-flap"></div>
            <div class="wax-seal" id="wax-seal">S</div>
            <span class="envelope-label">for Saja only</span>
          </button>
          <span class="soft-hint">tap the wax seal to break it open</span>
        </div>
      ` : `
        <article class="letter-paper">
          <div class="letter-salutation">my sweetest Saja</div>
          ${C.letterParagraphs.map(p => `<p class="letter-para">${p}</p>`).join('')}
          <div class="letter-signoff">
            <span style="font-size:0.9rem;color:#7a4a57">always yours from 2023 through 2026 and beyond</span>
            <span class="letter-signature">the luckiest guy on earth</span>
          </div>
        </article>
      `}
    `;
  }

  function buildFinalePage() {
    const claimedCount = Object.values(state.claimedCoupons).filter(Boolean).length;
    const tease = state.dodgeCount > 0 ? C.dodgeTeases[Math.min(state.dodgeCount - 1, C.dodgeTeases.length - 1)] : '';
    return `
      <div class="eyebrow reveal delay-1">${S.icons.star}<span>chapter 12 almost 2027</span></div>
      <h2 class="display-title reveal delay-2">happy almost 2027 <span class="highlight-italic">Saja</span></h2>
      <div class="finale-scene reveal delay-2">${S.finaleBunnies()}</div>
      <p class="subtitle reveal delay-3">tap anywhere on the sky to light up fireworks for us</p>

      <div class="glass-card finale-card reveal delay-4">
        ${!state.accepted2027 ? `
          <div class="finale-question">will you stay mine in 2027 and every single year after</div>
          <div class="finale-buttons">
            <button class="cta-btn" id="yes-2027-btn">
              ${S.icons.heart}
              <span>obviously yes</span>
            </button>
            <button class="ghost-btn dodge-btn" id="dodge-2027-btn">
              <span>let me think</span>
            </button>
          </div>
          <div class="finale-tease" id="finale-tease">${tease}</div>
        ` : `
          <div class="celebration-panel">
            <div class="finale-question">best choice you made all year</div>
            <p class="subtitle">now screenshot this and text me right now my favorite older girl</p>
            <div class="keepsake-preview">
              <span class="stat-label">your 2026 keepsake summary</span>
              <span style="font-size:0.95rem;color:var(--text-primary)">three years since 2023 and ${claimedCount} tickets claimed tonight</span>
            </div>
            <div class="finale-actions-row">
              <button class="cta-btn" id="save-keepsake-btn">
                ${S.icons.download}
                <span>save keepsake card</span>
              </button>
              <button class="ghost-btn" id="replay-wrapped-btn">
                <span>replay from page 01</span>
              </button>
            </div>
          </div>
        `}
      </div>
    `;
  }

  /* ========================================================================
     Page-Specific Event Binding & Micro-Animations
     ======================================================================== */

  function animateCounters(instant) {
    const counters = els.container.querySelectorAll('[data-count-to]');
    counters.forEach((el) => {
      const target = Number(el.dataset.countTo);
      if (instant) {
        el.textContent = String(target);
        return;
      }
      const start = performance.now();
      const duration = target > 5000 ? 1500 : 1000;

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function animateStatBars(instant) {
    const bars = els.container.querySelectorAll('[data-bar-width]');
    if (instant) {
      bars.forEach((bar) => {
        bar.style.transition = 'none';
        bar.style.width = bar.dataset.barWidth + '%';
      });
      return;
    }
    requestAnimationFrame(() => {
      bars.forEach((bar) => {
        bar.style.width = bar.dataset.barWidth + '%';
      });
    });
  }

  function bindPageInteractions(pageId, shouldAnimate) {
    if (pageId === 'cover') {
      const openBtn = document.getElementById('open-wrapped-btn');
      openBtn.addEventListener('click', (e) => {
        const rect = openBtn.getBoundingClientRect();
        atmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'grand');
        if (!window.SajaAudio.enabled) {
          window.SajaAudio.start();
          updateSoundButton();
        }
        window.SajaAudio.playEffect('chime');
        goToPage(1);
      });
    }

    if (pageId === 'origin') {
      animateCounters(!shouldAnimate);
      els.container.querySelectorAll('[data-year-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.timelineIdx = Number(btn.dataset.yearIdx);
          window.SajaAudio.playEffect('flip');
          const rect = btn.getBoundingClientRect();
          atmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'soft');
          renderPage(false);
        });
      });
    }

    if (pageId === 'older') {
      els.container.querySelectorAll('[data-flip]').forEach((card) => {
        const toggle = (e) => {
          const idx = card.dataset.flip;
          state.flippedCards[idx] = !state.flippedCards[idx];
          card.classList.toggle('flipped', state.flippedCards[idx]);
          window.SajaAudio.playEffect('flip');
          const rect = card.getBoundingClientRect();
          atmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'soft');
        };
        card.addEventListener('click', toggle);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        });
      });
    }

    if (pageId === 'lastyear') {
      const cycle = () => {
        const first = state.polaroidOrder.shift();
        state.polaroidOrder.push(first);
        window.SajaAudio.playEffect('flip');
        renderPage(false);
      };
      document.getElementById('polaroid-deck').addEventListener('click', cycle);
      document.getElementById('next-polaroid-btn').addEventListener('click', cycle);
    }

    if (pageId === 'stats') {
      animateCounters(!shouldAnimate);
      animateStatBars(!shouldAnimate);
      els.container.querySelectorAll('[data-stat]').forEach((tile) => {
        tile.addEventListener('click', () => {
          const idx = tile.dataset.stat;
          state.revealedStats[idx] = !state.revealedStats[idx];
          tile.classList.toggle('revealed', state.revealedStats[idx]);
          window.SajaAudio.playEffect('chime');
          const rect = tile.getBoundingClientRect();
          atmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'soft');
        });
      });
    }

    if (pageId === 'seasons') {
      els.container.querySelectorAll('[data-season]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.seasonId = btn.dataset.season;
          window.SajaAudio.playEffect('flip');
          renderPage(false);
        });
      });
    }

    if (pageId === 'vinyl') {
      const toggleSpin = () => {
        state.vinylPlaying = !state.vinylPlaying;
        window.SajaAudio.playEffect('flip');
        renderPage(false);
      };
      document.getElementById('turntable-toggle').addEventListener('click', toggleSpin);
      els.container.querySelectorAll('[data-track]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.vinylTrack = Number(btn.dataset.track);
          state.vinylPlaying = true;
          window.SajaAudio.setTrack(state.vinylTrack);
          window.SajaAudio.playEffect('chime');
          renderPage(false);
        });
      });
    }

    if (pageId === 'christmas') {
      const shakeGlobe = () => {
        state.globeShakes += 1;
        const globeBtn = document.getElementById('snowglobe-btn');
        globeBtn.classList.remove('shaking');
        void globeBtn.offsetWidth;
        globeBtn.classList.add('shaking');
        atmosphere.snowStorm();
        window.SajaAudio.playEffect('chime');
        showToast('extra christmas snow for Saja');
      };
      document.getElementById('snowglobe-btn').addEventListener('click', shakeGlobe);
      document.getElementById('shake-globe-btn').addEventListener('click', shakeGlobe);

      const unwrapStep = () => {
        if (state.giftStage >= 3) return;
        state.giftStage += 1;
        const box = document.getElementById('gift-box-btn');
        if (state.giftStage < 3) {
          window.SajaAudio.playEffect('flip');
          if (box) {
            const rect = box.getBoundingClientRect();
            atmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'snow');
          }
          renderPage(false);
          const newBox = document.getElementById('gift-box-btn');
          if (newBox) newBox.classList.add('wiggle');
        } else {
          window.SajaAudio.playEffect('unwrap');
          atmosphere.burst(window.innerWidth / 2, window.innerHeight / 2, 'grand');
          atmosphere.snowStorm();
          renderPage(false);
        }
      };

      const giftBtn = document.getElementById('gift-box-btn');
      const unwrapBtn = document.getElementById('unwrap-cta-btn');
      if (giftBtn) giftBtn.addEventListener('click', unwrapStep);
      if (unwrapBtn) unwrapBtn.addEventListener('click', unwrapStep);
    }

    if (pageId === 'jar') {
      const pullNote = () => {
        state.jarIndex = (state.jarIndex + 1) % C.jarNotes.length;
        state.jarOpenedSet[state.jarIndex] = true;
        window.SajaAudio.playEffect('chime');
        const jar = document.getElementById('jar-btn');
        if (jar) {
          const rect = jar.getBoundingClientRect();
          atmosphere.burst(rect.left + rect.width / 2, rect.top + 40, 'soft');
        }
        renderPage(false);
      };
      document.getElementById('jar-btn').addEventListener('click', pullNote);
      document.getElementById('pull-note-btn').addEventListener('click', pullNote);
      document.getElementById('toggle-all-notes-btn').addEventListener('click', () => {
        state.jarShowAll = !state.jarShowAll;
        renderPage(false);
      });
    }

    if (pageId === 'coupons') {
      els.container.querySelectorAll('[data-coupon]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.coupon;
          state.claimedCoupons[id] = !state.claimedCoupons[id];
          window.SajaAudio.playEffect(state.claimedCoupons[id] ? 'stamp' : 'flip');
          if (state.claimedCoupons[id]) {
            const rect = btn.getBoundingClientRect();
            atmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'soft');
            showToast('ticket claimed and locked in for tonight');
          }
          renderPage(false);
        });
      });
    }

    if (pageId === 'letter') {
      const openBtn = document.getElementById('open-letter-btn');
      if (openBtn) {
        openBtn.addEventListener('click', () => {
          const seal = document.getElementById('wax-seal');
          if (seal) seal.classList.add('breaking');
          window.SajaAudio.playEffect('unwrap');
          const rect = openBtn.getBoundingClientRect();
          atmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'grand');
          setTimeout(() => {
            state.letterOpen = true;
            renderPage(false);
          }, 420);
        });
      }
    }

    if (pageId === 'finale') {
      const yesBtn = document.getElementById('yes-2027-btn');
      const dodgeBtn = document.getElementById('dodge-2027-btn');

      if (yesBtn) {
        yesBtn.addEventListener('click', () => {
          state.accepted2027 = true;
          window.SajaAudio.playEffect('unwrap');
          for (let i = 0; i < 6; i++) {
            setTimeout(() => atmosphere.launchFirework(), i * 240);
          }
          renderPage(false);
        });
      }

      if (dodgeBtn) {
        const dodge = () => {
          state.dodgeCount += 1;
          window.SajaAudio.playEffect('flip');
          const yesScale = Math.min(1.24, 1 + state.dodgeCount * 0.06);
          const dodgeScale = Math.max(0.76, 1 - state.dodgeCount * 0.06);
          const tx = (state.dodgeCount % 2 === 0 ? -1 : 1) * Math.min(34, 14 + state.dodgeCount * 5);
          dodgeBtn.style.transform = `translateX(${tx}px) scale(${dodgeScale})`;
          if (yesBtn) {
            yesBtn.style.transform = `scale(${yesScale})`;
          }
          const teaseEl = document.getElementById('finale-tease');
          if (teaseEl) {
            teaseEl.textContent = C.dodgeTeases[Math.min(state.dodgeCount - 1, C.dodgeTeases.length - 1)];
          }
        };
        dodgeBtn.addEventListener('click', dodge);
        dodgeBtn.addEventListener('mouseenter', () => {
          if (window.innerWidth > 760) dodge();
        });
      }

      const saveBtn = document.getElementById('save-keepsake-btn');
      if (saveBtn) {
        saveBtn.addEventListener('click', downloadKeepsakeCard);
      }

      const replayBtn = document.getElementById('replay-wrapped-btn');
      if (replayBtn) {
        replayBtn.addEventListener('click', () => goToPage(0));
      }
    }
  }

  /* ========================================================================
     Downloadable Keepsake Card PNG (100% Canvas, Zero Punctuation/Emojis!)
     ======================================================================== */
  function downloadKeepsakeCard() {
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1350;
    const ctx = c.getContext('2d');

    // Velvet midnight rose gradient background
    const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, '#190c1c');
    bg.addColorStop(0.5, '#33152c');
    bg.addColorStop(1, '#120918');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1350);

    // Soft glowing radial accents
    const g1 = ctx.createRadialGradient(240, 260, 10, 240, 260, 420);
    g1.addColorStop(0, 'rgba(246, 176, 196, 0.28)');
    g1.addColorStop(1, 'rgba(246, 176, 196, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 1080, 1350);

    const g2 = ctx.createRadialGradient(840, 1060, 10, 840, 1060, 460);
    g2.addColorStop(0, 'rgba(246, 212, 146, 0.25)');
    g2.addColorStop(1, 'rgba(246, 212, 146, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, 1080, 1350);

    // Outer elegant gold border
    ctx.strokeStyle = 'rgba(248, 212, 147, 0.42)';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, 968, 1238);

    // Twinkling stars
    ctx.fillStyle = '#fae0a4';
    const stars = [[180, 190, 5], [900, 210, 6], [860, 520, 4], [210, 880, 5], [890, 1080, 5], [220, 1140, 4]];
    stars.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8d493';
    ctx.font = '500 28px Georgia, serif';
    ctx.fillText('december 2026 keepsake', 540, 170);

    // Saja Name
    ctx.fillStyle = '#ffd0e0';
    ctx.font = 'italic 600 132px Georgia, serif';
    ctx.fillText('Saja', 540, 330);

    ctx.fillStyle = '#fff6f2';
    ctx.font = '600 60px Georgia, serif';
    ctx.fillText('your 2026 wrapped', 540, 420);

    // Decorative heart in center
    ctx.fillStyle = '#f6a7c1';
    ctx.beginPath();
    ctx.moveTo(540, 525);
    ctx.bezierCurveTo(540, 488, 480, 488, 480, 525);
    ctx.bezierCurveTo(480, 568, 540, 598, 540, 616);
    ctx.bezierCurveTo(540, 598, 600, 568, 600, 525);
    ctx.bezierCurveTo(600, 488, 540, 488, 540, 525);
    ctx.fill();

    // Stats card box
    ctx.fillStyle = 'rgba(255, 246, 242, 0.08)';
    ctx.strokeStyle = 'rgba(255, 224, 214, 0.25)';
    ctx.lineWidth = 2;
    ctx.fillRect(140, 680, 800, 370);
    ctx.strokeRect(140, 680, 800, 370);

    const claimedCount = Object.values(state.claimedCoupons).filter(Boolean).length;
    ctx.fillStyle = '#fae0a4';
    ctx.font = '600 34px Georgia, serif';
    ctx.fillText('three years since 2023', 540, 765);

    ctx.fillStyle = '#fff6f2';
    ctx.font = '400 30px sans-serif';
    ctx.fillText('my favorite older girl', 540, 835);
    ctx.fillText('from last year 2025 into 2027 together', 540, 900);
    ctx.fillStyle = '#ffb8cf';
    ctx.fillText(`${claimedCount} love tickets claimed tonight`, 540, 975);

    // Footer promise
    ctx.fillStyle = '#fff6f2';
    ctx.font = 'italic 500 42px Georgia, serif';
    ctx.fillText('she said obviously yes to 2027', 540, 1155);

    ctx.fillStyle = 'rgba(255, 232, 224, 0.72)';
    ctx.font = '400 26px sans-serif';
    ctx.fillText('always yours', 540, 1215);

    const link = document.createElement('a');
    link.download = 'saja-2026-wrapped-keepsake.png';
    link.href = c.toDataURL('image/png');
    link.click();
    window.SajaAudio.playEffect('chime');
    showToast('keepsake card saved for Saja');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
