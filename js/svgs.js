/* ==========================================================================
   Saja 2026 Wrapped — Custom Handcrafted Animated Inline SVGs
   100 percent custom vector art — zero emojis, zero punctuation marks
   ========================================================================== */

(function () {
  const SVGS = {
    icons: {
      heart: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.6c-.3 0-.7-.1-.9-.3C5.8 15.8 2.5 12.6 2.5 8.6 2.5 5.5 4.9 3.2 7.9 3.2c1.7 0 3.3.8 4.1 2.1.9-1.3 2.4-2.1 4.1-2.1 3 0 5.4 2.3 5.4 5.4 0 4-3.3 7.2-8.6 11.7-.2.2-.6.3-.9.3z"/></svg>`,
      sparkle: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2z"/></svg>`,
      arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>`,
      arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>`,
      menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h12"/></svg>`,
      close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6l-12 12"/></svg>`,
      soundOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>`,
      soundOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
      crown: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18zm1 2h16v1.8H4V20z"/></svg>`,
      snowflake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/></svg>`,
      gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>`,
      download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>`,
      star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9L12 2.6z"/></svg>`
    },

    // Page 1: Constellation Heart Emblem
    coverEmblem() {
      return `
        <svg viewBox="0 0 180 180" width="150" height="150" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="covGrad" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ffd0e0"/>
              <stop offset="55%" stop-color="#f6a7c1"/>
              <stop offset="100%" stop-color="#f6d592"/>
            </linearGradient>
            <radialGradient id="covGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#f6b0c4" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="#f6b0c4" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="90" r="76" fill="url(#covGlow)"/>
          <g class="anim-heart">
            <path class="anim-draw" d="M90 136 C90 136 40 105 40 70 C40 50 56 38 72 38 C82 38 87 44 90 50 C93 44 98 38 108 38 C124 38 140 50 140 70 C140 105 90 136 90 136 Z"
                  fill="rgba(246, 176, 196, 0.14)" stroke="url(#covGrad)" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M90 120 C90 120 55 98 55 72 C55 59 65 51 75 51 C82 51 87 56 90 61 C93 56 98 51 105 51 C115 51 125 59 125 72 C125 98 90 120 90 120 Z"
                  fill="url(#covGrad)" opacity="0.22"/>
          </g>
          <circle cx="40" cy="70" r="3.5" fill="#fae0a4"/>
          <circle cx="140" cy="70" r="3.5" fill="#fae0a4"/>
          <circle cx="90" cy="136" r="4" fill="#ffc4d6"/>
          <circle cx="90" cy="50" r="3" fill="#ffffff"/>
          <path d="M138 34 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" fill="#fae0a4" class="anim-float"/>
          <path d="M36 124 l1.5 4.5 4.5 1.5 -4.5 1.5 -1.5 4.5 -1.5 -4.5 -4.5 -1.5 4.5 -1.5 z" fill="#ffc7db" class="anim-tilt"/>
        </svg>
      `;
    },

    // Page 3: Cute Older-Girl Bunny Couple (taller bunny with tiny gold crown!)
    olderGirlBunnies() {
      return `
        <svg viewBox="0 0 240 155" width="230" height="148" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="crownG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffe7a8"/>
              <stop offset="100%" stop-color="#f2b969"/>
            </linearGradient>
          </defs>
          <!-- Soft ground shadow -->
          <ellipse cx="120" cy="140" rx="82" ry="9" fill="rgba(255, 200, 218, 0.14)"/>

          <!-- Floating heart between them -->
          <g class="anim-float">
            <path d="M120 46 c0-5 7-8 10-3 3 5-5 11-10 15 -5-4-13-10-10-15 3-5 10-2 10 3z" fill="#ff9ebb"/>
          </g>

          <!-- Taller Bunny (Saja, older & cute with tilted gold crown) -->
          <g class="anim-bunny">
            <!-- Ears -->
            <ellipse cx="76" cy="48" rx="9" ry="26" transform="rotate(-10 76 48)" fill="#fff3ee"/>
            <ellipse cx="76" cy="50" rx="4.5" ry="17" transform="rotate(-10 76 50)" fill="#ffc3d5"/>
            <g class="anim-ear">
              <ellipse cx="97" cy="46" rx="9" ry="26" transform="rotate(8 97 46)" fill="#fff3ee"/>
              <ellipse cx="97" cy="48" rx="4.5" ry="17" transform="rotate(8 97 48)" fill="#ffc3d5"/>
            </g>
            <!-- Tiny tilted crown -->
            <g class="anim-tilt" transform="translate(74, 14) rotate(-8)">
              <path d="M2 16 L0 5 L7 10 L12 1 L17 10 L24 5 L22 16 Z" fill="url(#crownG)" stroke="#fff2cf" stroke-width="1"/>
              <circle cx="12" cy="1" r="2" fill="#fff8e0"/>
            </g>
            <!-- Body -->
            <ellipse cx="86" cy="112" rx="28" ry="27" fill="#fff3ee"/>
            <!-- Head -->
            <ellipse cx="86" cy="80" rx="27" ry="24" fill="#fff6f2"/>
            <!-- Eyes -->
            <g class="anim-eye">
              <circle cx="77" cy="79" r="3" fill="#3e212e"/>
              <circle cx="96" cy="79" r="3" fill="#3e212e"/>
              <circle cx="78" cy="78" r="1" fill="#ffffff"/>
              <circle cx="97" cy="78" r="1" fill="#ffffff"/>
            </g>
            <!-- Rosy cheeks & tiny smile -->
            <ellipse cx="70" cy="85" rx="5" ry="3" fill="#ffa8c4" opacity="0.65"/>
            <ellipse cx="102" cy="85" rx="5" ry="3" fill="#ffa8c4" opacity="0.65"/>
            <path d="M83 84 q3 3.5 6 0" stroke="#6c3a4c" stroke-width="1.8" stroke-linecap="round"/>
          </g>

          <!-- Shorter Bunny leaning lovingly toward her -->
          <g class="anim-bunny" style="animation-delay: 0.45s">
            <!-- Ears -->
            <ellipse cx="144" cy="64" rx="8" ry="22" transform="rotate(-14 144 64)" fill="#f7e7dd"/>
            <ellipse cx="144" cy="66" rx="4" ry="14" transform="rotate(-14 144 66)" fill="#f6c2b8"/>
            <ellipse cx="163" cy="62" rx="8" ry="22" transform="rotate(10 163 62)" fill="#f7e7dd"/>
            <ellipse cx="163" cy="64" rx="4" ry="14" transform="rotate(10 163 64)" fill="#f6c2b8"/>
            <!-- Body -->
            <ellipse cx="152" cy="116" rx="25" ry="23" fill="#f7e7dd"/>
            <!-- Head -->
            <ellipse cx="152" cy="89" rx="24" ry="21" fill="#fbf0e8"/>
            <!-- Happy eyes looking at her -->
            <g class="anim-eye" style="animation-delay: 0.8s">
              <circle cx="143" cy="88" r="2.8" fill="#3e212e"/>
              <circle cx="159" cy="88" r="2.8" fill="#3e212e"/>
              <circle cx="144" cy="87" r="1" fill="#ffffff"/>
              <circle cx="160" cy="87" r="1" fill="#ffffff"/>
            </g>
            <ellipse cx="137" cy="93" rx="4.5" ry="2.6" fill="#ffa8c4" opacity="0.65"/>
            <ellipse cx="165" cy="93" rx="4.5" ry="2.6" fill="#ffa8c4" opacity="0.65"/>
            <path d="M148 93 q3 3 6 0" stroke="#6c3a4c" stroke-width="1.8" stroke-linecap="round"/>
            <!-- Holding a tiny heart -->
            <path class="anim-heart" d="M126 111 c0-4 5.5-6 8-2 2.5 4-4 8.5-8 12 -4-3.5-10.5-8-8-12 2.5-4 8-2 8 2z" fill="#ff8db0"/>
          </g>

          <!-- Cute sparkles -->
          <path d="M40 50 l1.8 5 5 1.8 -5 1.8 -1.8 5 -1.8 -5 -5 -1.8 5 -1.8 z" fill="#ffe2a3"/>
          <path d="M202 58 l1.5 4.2 4.2 1.5 -4.2 1.5 -1.5 4.2 -1.5 -4.2 -4.2 -1.5 4.2 -1.5 z" fill="#ffc4d6"/>
        </svg>
      `;
    },

    // Page 4: 4 Vintage 2025 Polaroid Artworks
    polaroidArt(index) {
      if (index === 0) {
        // Midnight starry ride & crescent moon
        return `
          <svg viewBox="0 0 240 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="p0" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#191936"/>
                <stop offset="65%" stop-color="#3c2a4d"/>
                <stop offset="100%" stop-color="#7c475e"/>
              </linearGradient>
            </defs>
            <rect width="240" height="200" fill="url(#p0)"/>
            <path d="M175 44 a22 22 0 1 0 18 32 a18 18 0 1 1 -18 -32 z" fill="#fae0a4"/>
            <circle cx="48" cy="40" r="2" fill="#fff"/>
            <circle cx="88" cy="28" r="1.6" fill="#ffd9a8"/>
            <circle cx="132" cy="54" r="2.2" fill="#fff"/>
            <circle cx="64" cy="76" r="1.5" fill="#ffc9dc"/>
            <circle cx="195" cy="96" r="1.8" fill="#fff"/>
            <path d="M0 154 Q60 128 120 148 T240 138 L240 200 L0 200 Z" fill="#23162a"/>
            <path d="M0 170 Q120 154 240 174 L240 200 L0 200 Z" fill="#170f1d"/>
            <ellipse cx="120" cy="182" rx="58" ry="6" fill="#f7c894" opacity="0.22"/>
            <path d="M116 124 c0-4 5-6 7.5-2 2.5 4-3.5 8-7.5 11 -4-3-10-7-7.5-11 2.5-4 7.5-2 7.5 2z" fill="#ffb3c8" opacity="0.9"/>
          </svg>
        `;
      }
      if (index === 1) {
        // Late night glowing phone call & starry window
        return `
          <svg viewBox="0 0 240 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="p1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#231830"/>
                <stop offset="100%" stop-color="#4a2c44"/>
              </linearGradient>
            </defs>
            <rect width="240" height="200" fill="url(#p1)"/>
            <circle cx="48" cy="36" r="2.2" fill="#fae2a8"/>
            <circle cx="192" cy="42" r="2" fill="#ffffff"/>
            <circle cx="176" cy="78" r="1.6" fill="#ffc9da"/>
            <circle cx="62" cy="84" r="1.8" fill="#ffd8b5"/>
            <!-- Soft glow behind phone -->
            <circle cx="120" cy="104" r="62" fill="#ffb3cb" opacity="0.16"/>
            <!-- Glowing Phone Screen -->
            <rect x="82" y="34" width="76" height="134" rx="14" fill="#181024" stroke="#f6c992" stroke-width="2.5"/>
            <rect x="90" y="46" width="60" height="106" rx="8" fill="#2c1d3d"/>
            <!-- Call wave rings + heart inside screen -->
            <circle cx="120" cy="86" r="22" stroke="#f6b0c4" stroke-width="1.5" opacity="0.35" fill="none"/>
            <circle cx="120" cy="86" r="15" stroke="#fae0a4" stroke-width="1.5" opacity="0.55" fill="none"/>
            <path class="anim-heart" d="M120 82 c0-4 5.5-6 8-2 2.5 4-4 8.5-8 11.5 -4-3-10.5-7.5-8-11.5 2.5-4 8-2 8 2z" fill="#ff9ebb"/>
            <!-- Tiny audio bars on phone -->
            <rect x="104" y="122" width="4" height="12" rx="2" fill="#fae0a4"/>
            <rect x="112" y="116" width="4" height="18" rx="2" fill="#ffb8cf"/>
            <rect x="120" y="120" width="4" height="14" rx="2" fill="#fae0a4"/>
            <rect x="128" y="115" width="4" height="19" rx="2" fill="#ffb8cf"/>
            <rect x="136" y="123" width="4" height="11" rx="2" fill="#fae0a4"/>
          </svg>
        `;
      }
      if (index === 2) {
        // Two glowing stars connected by a golden thread across twilight sky
        return `
          <svg viewBox="0 0 240 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="p2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2a193d"/>
                <stop offset="52%" stop-color="#87425c"/>
                <stop offset="100%" stop-color="#f2b982"/>
              </linearGradient>
            </defs>
            <rect width="240" height="200" fill="url(#p2)"/>
            <!-- Glowing connecting thread between two distant stars -->
            <path d="M62 114 Q120 56 178 96" stroke="#ffe5a8" stroke-width="2.2" stroke-dasharray="5 5" fill="none" opacity="0.88"/>
            <g class="anim-float">
              <circle cx="62" cy="114" r="18" fill="#ffc4d6" opacity="0.25"/>
              <path d="M62 98 l3 11 11 3 -11 3 -3 11 -3 -11 -11 -3 11 -3 z" fill="#fff2d6"/>
            </g>
            <g class="anim-tilt">
              <circle cx="178" cy="96" r="20" fill="#fae0a4" opacity="0.28"/>
              <path d="M178 78 l3.4 12.6 12.6 3.4 -12.6 3.4 -3.4 12.6 -3.4 -12.6 -12.6 -3.4 12.6 -3.4 z" fill="#ffe7b5"/>
            </g>
            <path d="M120 78 c0-4 5-6 7.5-2 2.5 4-3.5 8-7.5 11 -4-3-10-7-7.5-11 2.5-4 7.5-2 7.5 2z" fill="#ff9ebb"/>
            <path d="M0 162 Q80 144 150 160 T240 152 L240 200 L0 200 Z" fill="#2c162b"/>
          </svg>
        `;
      }
      // Glowing floating paper lanterns
      return `
        <svg viewBox="0 0 240 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="p3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#191224"/>
              <stop offset="100%" stop-color="#3c2235"/>
            </linearGradient>
          </defs>
          <rect width="240" height="200" fill="url(#p3)"/>
          <g class="anim-float">
            <ellipse cx="94" cy="96" rx="22" ry="28" fill="#f9bc76"/>
            <ellipse cx="94" cy="100" rx="14" ry="18" fill="#fff0bd"/>
            <rect x="85" y="122" width="18" height="4" rx="2" fill="#8f4c30"/>
          </g>
          <g class="anim-tilt">
            <ellipse cx="152" cy="80" rx="19" ry="25" fill="#f7a49e"/>
            <ellipse cx="152" cy="84" rx="12" ry="15" fill="#ffe8c8"/>
            <rect x="144" y="103" width="16" height="4" rx="2" fill="#8f4c30"/>
          </g>
          <circle cx="52" cy="54" r="7" fill="#f8cc8c" opacity="0.55"/>
          <circle cx="195" cy="130" r="6" fill="#f8cc8c" opacity="0.45"/>
          <circle cx="130" cy="152" r="5" fill="#ffb8c9" opacity="0.5"/>
          <circle cx="44" cy="144" r="2" fill="#fff"/>
          <circle cx="188" cy="44" r="2" fill="#fff"/>
        </svg>
      `;
    },

    // Page 6: Four Seasons Illustrations
    seasonArt(seasonId) {
      if (seasonId === 'winter') {
        return `
          <svg viewBox="0 0 160 160" width="150" height="150" fill="none" aria-hidden="true">
            <circle cx="80" cy="80" r="62" fill="rgba(188, 227, 255, 0.1)"/>
            <g stroke="#d4eeff" stroke-width="2.4" stroke-linecap="round">
              <path d="M80 28v28M66 42h28M70 32l20 20M90 32L70 52"/>
            </g>
            <!-- Two cozy cocoa mugs -->
            <rect x="38" y="88" width="36" height="36" rx="8" fill="#e9f5ff"/>
            <path d="M74 96 c8 0 8 18 0 18" stroke="#e9f5ff" stroke-width="4"/>
            <rect x="88" y="92" width="34" height="32" rx="8" fill="#f7c5d3"/>
            <path d="M122 99 c8 0 8 16 0 16" stroke="#f7c5d3" stroke-width="4"/>
            <path class="anim-steam" d="M54 80 q-5-8 2-15" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
            <path class="anim-steam-2" d="M104 84 q5-8 -2-15" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        `;
      }
      if (seasonId === 'spring') {
        return `
          <svg viewBox="0 0 160 160" width="150" height="150" fill="none" aria-hidden="true">
            <circle cx="80" cy="80" r="62" fill="rgba(255, 194, 220, 0.1)"/>
            <path d="M26 116 Q72 86 134 62" stroke="#b98395" stroke-width="4.5" stroke-linecap="round"/>
            <g class="anim-float">
              <circle cx="62" cy="86" r="13" fill="#ffc4dc"/>
              <circle cx="76" cy="72" r="13" fill="#ffd8e8"/>
              <circle cx="86" cy="88" r="13" fill="#ffc4dc"/>
              <circle cx="72" cy="96" r="13" fill="#ffb3d2"/>
              <circle cx="74" cy="85" r="7" fill="#fae2a6"/>
            </g>
            <g class="anim-tilt">
              <circle cx="114" cy="60" r="9" fill="#ffd8e8"/>
              <circle cx="124" cy="68" r="9" fill="#ffc4dc"/>
              <circle cx="114" cy="74" r="9" fill="#ffb3d2"/>
              <circle cx="116" cy="67" r="4.5" fill="#fae2a6"/>
            </g>
            <ellipse cx="48" cy="52" rx="7" ry="4" transform="rotate(-24 48 52)" fill="#ffc7de"/>
            <ellipse cx="118" cy="112" rx="6" ry="3.5" transform="rotate(28 118 112)" fill="#c9f0d2"/>
          </svg>
        `;
      }
      if (seasonId === 'summer') {
        return `
          <svg viewBox="0 0 160 160" width="150" height="150" fill="none" aria-hidden="true">
            <circle cx="80" cy="80" r="62" fill="rgba(255, 207, 150, 0.12)"/>
            <circle cx="80" cy="74" r="32" fill="#ffd196" class="anim-float"/>
            <circle cx="80" cy="74" r="22" fill="#fff0c9"/>
            <path d="M26 106 Q53 96 80 106 T134 106" stroke="#ffa5b8" stroke-width="4" stroke-linecap="round"/>
            <path d="M36 120 Q58 112 80 120 T124 120" stroke="#ffd196" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M44 40 l1.8 5 5 1.8 -5 1.8 -1.8 5 -1.8 -5 -5 -1.8 5 -1.8 z" fill="#fff2c2"/>
            <path d="M122 44 l1.4 4 4 1.4 -4 1.4 -1.4 4 -1.4 -4 -4 -1.4 4 -1.4 z" fill="#ffb8ca"/>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 160 160" width="150" height="150" fill="none" aria-hidden="true">
          <circle cx="80" cy="80" r="62" fill="rgba(247, 186, 140, 0.11)"/>
          <path d="M96 40 a30 30 0 1 0 22 48 a24 24 0 1 1 -22 -48 z" fill="#f7d699" class="anim-float"/>
          <g class="anim-tilt">
            <path d="M46 108 C46 84 74 84 74 108 C64 114 56 114 46 108 Z" fill="#e88763"/>
            <path d="M60 88 L60 122" stroke="#fbe3c0" stroke-width="2"/>
          </g>
          <path d="M98 116 C98 98 120 98 120 116 C112 120 106 120 98 116 Z" fill="#f5b982"/>
          <circle cx="44" cy="54" r="2.5" fill="#fff0d2"/>
          <circle cx="122" cy="54" r="2" fill="#fff0d2"/>
        </svg>
      `;
    },

    // Page 7: Spinning Vinyl Record & Tonearm
    vinylDisc(labelColor) {
      return `
        <svg viewBox="0 0 240 240" width="100%" height="100%" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="vGloss" cx="32%" cy="28%" r="70%">
              <stop offset="0%" stop-color="#3a3044"/>
              <stop offset="42%" stop-color="#191321"/>
              <stop offset="100%" stop-color="#0d0912"/>
            </radialGradient>
          </defs>
          <circle cx="120" cy="120" r="115" fill="url(#vGloss)" stroke="rgba(255,235,220,0.16)" stroke-width="2"/>
          <circle cx="120" cy="120" r="98" stroke="rgba(255,240,232,0.08)" stroke-width="1"/>
          <circle cx="120" cy="120" r="84" stroke="rgba(255,240,232,0.08)" stroke-width="1"/>
          <circle cx="120" cy="120" r="70" stroke="rgba(255,240,232,0.08)" stroke-width="1"/>
          <circle cx="120" cy="120" r="56" stroke="rgba(255,240,232,0.08)" stroke-width="1"/>
          <!-- Gloss reflection -->
          <path d="M52 58 A92 92 0 0 1 114 28" stroke="rgba(255,255,255,0.14)" stroke-width="7" stroke-linecap="round"/>
          <!-- Center label -->
          <circle cx="120" cy="120" r="42" fill="${labelColor || '#f2b89b'}"/>
          <circle cx="120" cy="120" r="35" stroke="rgba(30,12,24,0.22)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <!-- Tiny heart on vinyl label -->
          <path d="M120 102 c0-3 4.2-4.5 6-1.5 1.8 3-2.8 6.2-6 8.5 -3.2-2.3-7.8-5.5-6-8.5 1.8-3 6-1.5 6 1.5z" fill="#2c1320" opacity="0.72"/>
          <circle cx="120" cy="120" r="6" fill="#181020"/>
        </svg>
      `;
    },

    tonearm() {
      return `
        <svg viewBox="0 0 90 140" width="100%" height="100%" fill="none" aria-hidden="true">
          <circle cx="64" cy="20" r="14" fill="#3a2d45" stroke="#f2c496" stroke-width="2"/>
          <circle cx="64" cy="20" r="5" fill="#f2c496"/>
          <path d="M64 20 L54 88 L32 118" stroke="#e9d2bd" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="20" y="112" width="16" height="22" rx="4" transform="rotate(34 28 122)" fill="#f2c496"/>
        </svg>
      `;
    },

    // Page 8: Twinkling Christmas Fairy Lights
    fairyLights() {
      const bulbs = [
        { x: 55, y: 24, c: '#fae08c', d: '0s' },
        { x: 145, y: 31, c: '#ff9eb4', d: '0.4s' },
        { x: 240, y: 26, c: '#fff0c2', d: '0.8s' },
        { x: 340, y: 32, c: '#8fe6b8', d: '1.1s' },
        { x: 440, y: 26, c: '#fae08c', d: '0.3s' },
        { x: 540, y: 31, c: '#ff9eb4', d: '0.9s' },
        { x: 640, y: 26, c: '#fff0c2', d: '0.5s' },
        { x: 730, y: 22, c: '#8fe6b8', d: '1.3s' }
      ];
      return `
        <svg viewBox="0 0 780 46" width="100%" height="44" fill="none" aria-hidden="true">
          <path d="M0 10 Q195 38 390 22 T780 12" stroke="rgba(255, 240, 210, 0.35)" stroke-width="2" fill="none"/>
          ${bulbs.map(b => `
            <g style="color:${b.c}; animation: twinkle 2.4s ease-in-out ${b.d} infinite; transform-origin:${b.x}px ${b.y}px">
              <circle cx="${b.x}" cy="${b.y}" r="9" fill="${b.c}" opacity="0.22"/>
              <ellipse cx="${b.x}" cy="${b.y}" rx="4.2" ry="6" fill="${b.c}"/>
            </g>
          `).join('')}
        </svg>
      `;
    },

    // Page 8: Cozy Christmas Snow Globe (with our two bundled-up bunnies + glowing tree!)
    snowGlobe() {
      return `
        <svg viewBox="0 0 210 225" width="196" height="210" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="globeGlass" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#3a6b60" stop-opacity="0.35"/>
              <stop offset="65%" stop-color="#132e27" stop-opacity="0.65"/>
              <stop offset="100%" stop-color="#0a1c17" stop-opacity="0.9"/>
            </radialGradient>
            <linearGradient id="baseWood" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#6c2330"/>
              <stop offset="50%" stop-color="#9b3446"/>
              <stop offset="100%" stop-color="#5a1c28"/>
            </linearGradient>
          </defs>
          <!-- Glass Sphere -->
          <circle cx="105" cy="98" r="84" fill="url(#globeGlass)" stroke="rgba(255, 246, 230, 0.35)" stroke-width="2.5"/>
          <!-- Snow floor inside globe -->
          <path d="M32 140 Q105 124 178 140 A84 84 0 0 1 32 140 Z" fill="#f2f8f7"/>
          <!-- Cozy glowing Christmas Tree -->
          <polygon points="134,54 108,104 160,104" fill="#2b6e52"/>
          <polygon points="134,74 102,126 166,126" fill="#215c44"/>
          <rect x="129" y="126" width="10" height="12" rx="2" fill="#6b402c"/>
          <!-- Tree Star & Ornaments -->
          <path d="M134 45 l2.2 5.2 5.5.6 -4.1 3.7 1.2 5.5 -4.8-2.8 -4.8 2.8 1.2-5.5 -4.1-3.7 5.5-.6 z" fill="#fae08c"/>
          <circle cx="126" cy="94" r="3" fill="#ff96aa"/>
          <circle cx="144" cy="100" r="3" fill="#fae08c"/>
          <circle cx="120" cy="116" r="3" fill="#fae08c"/>
          <circle cx="148" cy="118" r="3" fill="#ff96aa"/>
          <!-- Two cozy bunnies snuggled in red scarves -->
          <g class="anim-bunny">
            <ellipse cx="64" cy="106" rx="4" ry="12" fill="#fff4ee"/>
            <ellipse cx="73" cy="105" rx="4" ry="12" fill="#fff4ee"/>
            <circle cx="68" cy="122" r="11" fill="#fff4ee"/>
            <rect x="59" y="130" width="18" height="5" rx="2.5" fill="#d94f66"/>
            <circle cx="65" cy="121" r="1.5" fill="#321822"/>
            <circle cx="71" cy="121" r="1.5" fill="#321822"/>
          </g>
          <g class="anim-bunny" style="animation-delay:0.4s">
            <ellipse cx="86" cy="112" rx="3.6" ry="10" fill="#f7e7dd"/>
            <ellipse cx="94" cy="111" rx="3.6" ry="10" fill="#f7e7dd"/>
            <circle cx="90" cy="125" r="9.5" fill="#f7e7dd"/>
            <rect x="82" y="132" width="16" height="4.5" rx="2.2" fill="#f2c46d"/>
            <circle cx="87" cy="124" r="1.4" fill="#321822"/>
            <circle cx="93" cy="124" r="1.4" fill="#321822"/>
          </g>
          <!-- Snow dots inside -->
          <circle cx="58" cy="64" r="2.2" fill="#fff" opacity="0.85"/>
          <circle cx="92" cy="52" r="2.6" fill="#fff" opacity="0.9"/>
          <circle cx="158" cy="68" r="2" fill="#fae08c" opacity="0.85"/>
          <circle cx="48" cy="96" r="1.8" fill="#fff" opacity="0.8"/>
          <circle cx="104" cy="84" r="2" fill="#fff" opacity="0.75"/>
          <!-- Glass highlight -->
          <path d="M52 54 A66 66 0 0 1 92 26" stroke="rgba(255,255,255,0.42)" stroke-width="5" stroke-linecap="round"/>
          <!-- Wooden Base -->
          <path d="M46 172 L164 172 L174 202 Q105 212 36 202 Z" fill="url(#baseWood)" stroke="#f4cf8e" stroke-width="1.5"/>
          <rect x="74" y="182" width="62" height="12" rx="6" fill="#f4cf8e" opacity="0.88"/>
        </svg>
      `;
    },

    // Page 8: Interactive Gift Box (stage 0..2 sealed/loosening)
    giftBox(stage) {
      const lidOffset = stage === 0 ? 0 : stage === 1 ? -8 : -16;
      const lidTilt = stage === 0 ? 0 : stage === 1 ? -5 : 7;
      return `
        <svg viewBox="0 0 180 180" width="166" height="166" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="boxRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#c93f5d"/>
              <stop offset="100%" stop-color="#871f37"/>
            </linearGradient>
            <linearGradient id="ribGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffe7a8"/>
              <stop offset="100%" stop-color="#e8b364"/>
            </linearGradient>
          </defs>
          <!-- Soft glow behind box -->
          <circle cx="90" cy="100" r="64" fill="rgba(247, 210, 136, 0.16)"/>
          <!-- Box Body -->
          <rect x="36" y="76" width="108" height="78" rx="12" fill="url(#boxRed)" stroke="rgba(255,230,200,0.28)" stroke-width="1.5"/>
          <rect x="81" y="76" width="18" height="78" fill="url(#ribGold)"/>
          <!-- Lid Group -->
          <g transform="translate(0, ${lidOffset}) rotate(${lidTilt} 90 74)">
            <rect x="28" y="54" width="124" height="26" rx="8" fill="#d94d6b" stroke="rgba(255,235,210,0.3)" stroke-width="1.5"/>
            <rect x="81" y="54" width="18" height="26" fill="url(#ribGold)"/>
            <!-- Ribbon Bow -->
            <path d="M90 54 C70 28 46 36 56 54 C64 60 80 56 90 54 Z" fill="url(#ribGold)"/>
            <path d="M90 54 C110 28 134 36 124 54 C116 60 100 56 90 54 Z" fill="url(#ribGold)"/>
            <circle cx="90" cy="52" r="7" fill="#fff1c4"/>
          </g>
          ${stage > 0 ? `<path d="M90 22 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" fill="#fae0a4"/>` : ''}
        </svg>
      `;
    },

    // Page 9: Glass Jar of Love Notes
    loveJar() {
      return `
        <svg viewBox="0 0 210 245" width="200" height="232" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="jarGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(255,244,248,0.28)"/>
              <stop offset="50%" stop-color="rgba(255,222,234,0.08)"/>
              <stop offset="100%" stop-color="rgba(255,236,210,0.22)"/>
            </linearGradient>
          </defs>
          <!-- Cork stopper -->
          <rect x="74" y="16" width="62" height="26" rx="8" fill="#c9956b"/>
          <rect x="74" y="28" width="62" height="10" fill="#ae7b54"/>
          <!-- Jar neck -->
          <rect x="64" y="40" width="82" height="18" rx="8" fill="rgba(255,242,246,0.2)" stroke="rgba(255,236,242,0.45)" stroke-width="2"/>
          <!-- Jar body -->
          <rect x="34" y="58" width="142" height="168" rx="34" fill="url(#jarGlass)" stroke="rgba(255,236,242,0.45)" stroke-width="2.5"/>
          <!-- Cute floating hearts & folded glowing stars inside -->
          <g class="anim-float">
            <path d="M80 116 c0-6 8.5-9.5 12-3.5 3.5 6-6 13-12 18 -6-5-15.5-12-12-18 3.5-6 12-2.5 12 3.5z" fill="#ffb3cb"/>
            <path d="M132 104 c0-5 7-8 10-3 3 5-5 11-10 15 -5-4-13-10-10-15 3-5 10-2 10 3z" fill="#ffe0a6"/>
          </g>
          <g class="anim-tilt">
            <rect x="60" y="150" width="38" height="22" rx="6" transform="rotate(-14 79 161)" fill="#ffd0df"/>
            <rect x="108" y="146" width="40" height="22" rx="6" transform="rotate(11 128 157)" fill="#ffe3b5"/>
            <rect x="78" y="180" width="46" height="24" rx="6" transform="rotate(-4 101 192)" fill="#fff0f4"/>
          </g>
          <path d="M106 84 l2 5.5 5.5 2 -5.5 2 -2 5.5 -2 -5.5 -5.5 -2 5.5 -2 z" fill="#fff4cf"/>
          <!-- Glass shine -->
          <path d="M52 84 L52 194" stroke="rgba(255,255,255,0.34)" stroke-width="5" stroke-linecap="round"/>
          <!-- Ribbon tied around neck -->
          <rect x="62" y="53" width="86" height="8" rx="4" fill="#f59ab7"/>
          <path d="M105 57 L92 70 M105 57 L118 70" stroke="#f59ab7" stroke-width="3.5" stroke-linecap="round"/>
        </svg>
      `;
    },

    // Page 12: Finale Bunnies Watching 2027 Fireworks Together
    finaleBunnies() {
      return `
        <svg viewBox="0 0 240 132" width="240" height="132" fill="none" aria-hidden="true">
          <!-- Hill silhouette -->
          <path d="M14 128 Q120 84 226 128 Z" fill="rgba(250, 224, 164, 0.14)"/>
          <!-- Floating heart above them -->
          <g class="anim-heart">
            <path d="M120 26 c0-5 7-8 10-3 3 5-5 11-10 15 -5-4-13-10-10-15 3-5 10-2 10 3z" fill="#ff9ebb"/>
          </g>
          <!-- Taller bunny (Saja) from behind with tiny crown -->
          <g class="anim-bunny">
            <ellipse cx="94" cy="48" rx="7" ry="20" transform="rotate(-8 94 48)" fill="#fff2ea"/>
            <ellipse cx="109" cy="48" rx="7" ry="20" transform="rotate(10 109 48)" fill="#fff2ea"/>
            <path d="M93 30 L92 22 L97 26 L101 19 L105 26 L110 22 L109 30 Z" fill="#fae096"/>
            <circle cx="102" cy="74" r="19" fill="#fff4ee"/>
            <ellipse cx="102" cy="102" rx="22" ry="20" fill="#fff0e8"/>
            <circle cx="84" cy="112" r="6" fill="#ffffff"/>
          </g>
          <!-- Boyfriend bunny leaning softly against her shoulder -->
          <g class="anim-bunny" style="animation-delay:0.5s">
            <ellipse cx="131" cy="58" rx="6.5" ry="18" transform="rotate(-12 131 58)" fill="#f7e5da"/>
            <ellipse cx="145" cy="58" rx="6.5" ry="18" transform="rotate(12 145 58)" fill="#f7e5da"/>
            <circle cx="138" cy="81" r="17" fill="#f9ece3"/>
            <ellipse cx="138" cy="105" rx="20" ry="18" fill="#f5e3d7"/>
            <circle cx="155" cy="114" r="5.5" fill="#fff7f2"/>
          </g>
          <path d="M46 42 l1.8 5 5 1.8 -5 1.8 -1.8 5 -1.8 -5 -5 -1.8 5 -1.8 z" fill="#fae0a4"/>
          <path d="M194 38 l1.6 4.5 4.5 1.6 -4.5 1.6 -1.6 4.5 -1.6 -4.5 -4.5 -1.6 4.5 -1.6 z" fill="#ffabc8"/>
        </svg>
      `;
    }
  };

  window.SajaSVGs = SVGS;
})();
