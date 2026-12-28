/* ==========================================================================
   PREMIUM ROMANTIC ANNIVERSARY CELEBRATION — INTERACTIVE LOGIC
   Pure Vanilla JavaScript (Zero External Libraries)
   Edit ANNIVERSARY_CONFIG below to customize names, dates, photos & stories.
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   EASY CUSTOMIZATION CONFIG
   Change any field here and the entire website updates automatically.
   -------------------------------------------------------------------------- */
const ANNIVERSARY_CONFIG = {
  couple: {
    partner1: "Aarav",
    partner2: "Meera",
    monogram: "A & M",
    startYear: "2021",
    plaqueScript: "Always & Forever",
    plaqueSub: "Two Souls · One Story",
    heroPhoto:
      "https://images.pexels.com/photos/5055876/pexels-photo-5055876.jpeg?auto=compress&cs=tinysrgb&w=1200",
    heroPhotoAlt: "Aarav and Meera embracing romantically at golden sunset"
  },

  dates: {
    // ISO date string (YYYY-MM-DDTHH:mm:ss) of your relationship or wedding day
    anniversaryDate: "2021-12-28T18:00:00",
    displayDate: "December 28, 2021",
    milestoneBadge: "Celebrating 5 Years of Forever"
  },

  heroLines: [
    "Every quiet morning, every shared laugh, every heartbeat still leads me back to you.",
    "You are the calm in my chaos, the warmth in my winters, and my favorite home.",
    "Five radiant years behind us — and a whole lifetime of love waiting ahead.",
    "Loving you is the easiest, truest, most beautiful story I will ever tell."
  ],

  countdown: {
    message:
      "“In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.”"
  },

  // Timeline milestones for "Our Love Story"
  story: [
    {
      id: "first-meeting",
      tag: "Chapter I",
      date: "October 14, 2020",
      title: "First Meeting",
      location: "Corner Table · Monsoon Evening",
      description:
        "Two coffees cooling slowly beside a rain-streaked window while our conversation drifted effortlessly from books and music into midnight promises.",
      note: "I still remember the exact way you laughed when the rain caught us running to the doorway.",
      image:
        "https://images.pexels.com/photos/3171204/pexels-photo-3171204.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Intimate table moment representing our first meeting"
    },
    {
      id: "first-date",
      tag: "Chapter II",
      date: "November 02, 2020",
      title: "First Date",
      location: "Rooftop Candlelight Terrace",
      description:
        "Beneath flickering string lights and soft evening breezes, dinner stretched past dessert into three hours that felt like five fleeting minutes.",
      note: "Driving home that night, I smiled at every red light because I didn't want the evening to end.",
      image:
        "https://images.pexels.com/photos/5834593/pexels-photo-5834593.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Romantic candlelit dinner celebrating our first date"
    },
    {
      id: "first-photo",
      tag: "Chapter III",
      date: "December 19, 2020",
      title: "First Photo Together",
      location: "Golden Promenade at Dusk",
      description:
        "Slightly windblown, endlessly smiling, and caught right as amber light washed over the sky — our very first keepsake still lives at the front of my heart.",
      note: "No filter, no pose — just two people realizing they never wanted to walk alone again.",
      image:
        "https://images.unsplash.com/photo-1513267000941-598abe7be16f?auto=format&fit=crop&w=1200&q=85",
      alt: "Golden hour moment capturing our first photo together"
    },
    {
      id: "engagement-day",
      tag: "Chapter IV",
      date: "August 21, 2021",
      title: "Engagement Day",
      location: "Rose Garden Pavilion",
      description:
        "With trembling hands, a circle of warm roses, and the simplest question I have ever asked, you whispered yes and turned every dream into forever.",
      note: "The ring sparkled, yes — but nothing shone brighter than the tears of joy in your eyes.",
      image:
        "https://images.pexels.com/photos/3094345/pexels-photo-3094345.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Close-up of interlaced hands wearing engagement rings"
    },
    {
      id: "wedding-day",
      tag: "Chapter V",
      date: "December 28, 2021",
      title: "Wedding Day",
      location: "Under the Starlit Canopy",
      description:
        "Surrounded by everyone we love, glowing lanterns, and soft crimson blooms, we vowed to choose each other gently and fiercely through every season.",
      note: "When you walked toward me beneath the fairy lights, the whole world went beautifully quiet.",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      alt: "Elegant wedding day portrait of the bride and groom"
    },
    {
      id: "special-memories",
      tag: "Chapter VI",
      date: "Every Day Since",
      title: "Special Memories",
      location: "Everywhere With You",
      description:
        "Unplanned sunset drives, Sunday pancake messes, dancing barefoot in the living room, and holding each other close through quiet storms and bright triumphs.",
      note: "The grand milestones took our breath away — the ordinary days with you stole my heart forever.",
      image:
        "https://images.pexels.com/photos/1024963/pexels-photo-1024963.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Couple embracing against a golden sunset horizon"
    }
  ],

  // Curated photo gallery items
  gallery: [
    {
      src: "https://images.pexels.com/photos/6822851/pexels-photo-6822851.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Champagne flutes beside flickering candlelight and deep red roses",
      caption: "Toasts, Roses & Velvet Nights",
      date: "Anniversary Eve",
      layout: "featured-wide"
    },
    {
      src: "https://images.pexels.com/photos/5055876/pexels-photo-5055876.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Romantic couple embracing beside the shore at sunset",
      caption: "Wrapped in Golden Dusk",
      date: "Coastal Escape",
      layout: "featured-tall"
    },
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      alt: "Bride and groom standing close together in soft light",
      caption: "The Day Forever Began",
      date: "December 2021",
      layout: ""
    },
    {
      src: "https://images.unsplash.com/photo-1746502160720-2bb362830e6a?auto=format&fit=crop&w=1200&q=85",
      alt: "Couple hands showing rings above a delicate white rose bouquet",
      caption: "Promises Worn in Gold",
      date: "Engagement Keepsake",
      layout: ""
    },
    {
      src: "https://images.pexels.com/photos/5834593/pexels-photo-5834593.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Warm candlelit dinner shared across a romantic table",
      caption: "Dinner by Candlelight",
      date: "Date Night Magic",
      layout: ""
    },
    {
      src: "https://images.pexels.com/photos/19867741/pexels-photo-19867741/free-photo-of-red-roses-in-shadow.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Deep crimson roses glowing softly in evening shadow",
      caption: "Crimson Petals For You",
      date: "Secret Bouquet",
      layout: ""
    },
    {
      src: "https://images.unsplash.com/photo-1559769732-3a943df124b0?auto=format&fit=crop&w=1200&q=85",
      alt: "Warm silhouette of a couple hugging at twilight",
      caption: "Quietly Holding Forever",
      date: "Evening Walk",
      layout: ""
    },
    {
      src: "https://images.pexels.com/photos/1024963/pexels-photo-1024963.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Couple silhouetted on the beach watching a golden sunset",
      caption: "Chasing Every Sunset",
      date: "Year Four Getaway",
      layout: ""
    }
  ],

  // Lines cycled by the animated typewriter in "Special Love Messages"
  typingLines: [
    "If I had to live my life all over again, I would find you sooner just to love you longer.",
    "You turned ordinary Tuesdays into my favorite memories and quiet silences into comfort.",
    "Thank you for loving my edges, celebrating my dreams, and making every house a home.",
    "No matter how many anniversaries we count, my heart will still skip when you smile at me."
  ],

  // Heartfelt wish cards
  messages: [
    {
      tag: "My Gratitude",
      title: "For Your Gentle Strength",
      body: "Thank you for meeting every storm with patience and every small victory with wholehearted joy. Being loved by you has made me braver, softer, and endlessly grateful.",
      author: "— Always yours"
    },
    {
      tag: "My Favorite Thing",
      title: "For the Little Rituals",
      body: "From morning tea handed across the kitchen counter to late-night playlists on empty roads, it is the tiny everyday tenderness we share that means the entire world to me.",
      author: "— Heart & soul"
    },
    {
      tag: "My Promise",
      title: "For All Our Tomorrows",
      body: "I promise to keep listening with wonder, holding your hand through crowded rooms, kissing your forehead when you fall asleep, and choosing us every single day ahead.",
      author: "— Forever & after"
    }
  ],

  // Wax-sealed letter titled "A Letter From My Heart"
  letter: {
    dateLabel: "December 28, 2026",
    salutation: "My Dearest Meera,",
    paragraphs: [
      "As another year folds softly into our story, I find myself pausing to look at the life we have built — not just the grand celebrations captured in gold frames, but the quiet, unhurried magic tucked inside every single day with you.",
      "You have taught me that real love is not loud or rushed. It lives in the warmth of your hand reaching for mine without looking, in the sound of your laughter echoing from the next room, and in the gentle grace with which you forgive, encourage, and dream beside me.",
      "If someone asked me what home feels like, I would never point to a place on a map. I would tell them about the way your eyes light up over warm rain, the peace I feel the instant I hear your voice after a long day, and the certainty that whatever tomorrow brings, we will meet it side by side.",
      "Happy anniversary, my love. Thank you for being my safest harbor, my favorite adventure, and the most extraordinary part of my life."
    ],
    closing: "With every beat of my heart,",
    signature: "Aarav",
    postscript: "P.S. Look inside the surprise box below — I saved a few secret promises just for tonight."
  },

  // Hidden notes inside the animated gift box surprise modal
  surprise: {
    notes: [
      {
        title: "You Are My Forever Gift",
        message:
          "No ribbon could ever hold what you mean to me. Loving you and being loved in return is the rarest treasure I will ever know.",
        voucher: "Promise Note · Unhurried Weekend Escape Planned Just For You"
      },
      {
        title: "My Favorite Place Is Next To You",
        message:
          "Whether we are dancing beneath chandeliers or sharing midnight noodles on the floor, you make every single room feel like magic.",
        voucher: "Promise Note · Candlelight Dinner & Your Choice of Dessert"
      },
      {
        title: "A Thousand More Slow Dances",
        message:
          "Even when our hair turns silver and the years blur softly together, I will still ask for this dance in the kitchen.",
        voucher: "Promise Note · Handwritten Memory Book Under the Stars"
      },
      {
        title: "Still Falling For You",
        message:
          "After all our days, hours, minutes, and seconds together, I somehow still find brand-new reasons to fall in love with you every morning.",
        voucher: "Promise Note · Unlimited Morning Coffees & Midnight Stargazing"
      }
    ]
  },

  // Music configuration (leave audioUrl empty to use the built-in romantic piano synth)
  music: {
    trackTitle: "Moonlit Serenade",
    artist: "Romantic Piano",
    audioUrl: "" // Optional: paste a direct MP3 path like "assets/our-song.mp3"
  },

  celebration: {
    foreverHeading: "Forever Together ❤️",
    foreverSub:
      "May every candle we ever blow out lead us into a brighter, softer, deeper tomorrow together.",
    wishedSub:
      "Your wish is safely tucked among the stars. Happy Anniversary, my love — here is to eternity in your arms."
  },

  footer: {
    closing:
      "Here is to the love that feels like home, the laughter that never fades, and every tomorrow waiting for us.",
    credit: "Made with ❤️ by Sattu Tech Solution"
  }
};

/* --------------------------------------------------------------------------
   UTILITY HELPERS
   -------------------------------------------------------------------------- */
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pad = (value) => String(value).padStart(2, "0");

/** Creates a graceful inline SVG fallback image if a remote photo fails offline. */
function buildFallbackPhotoUri(label) {
  const safeLabel = String(label || "Cherished Memory")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#28111b"/>
          <stop offset="55%" stop-color="#5a1829"/>
          <stop offset="100%" stop-color="#130b0f"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="400" cy="240" r="95" fill="none" stroke="#d4af6a" stroke-opacity="0.35" stroke-width="2"/>
      <path d="M400 286s-42-25-51-52c-7-22 8-39 27-39 11 0 19 6 24 14 5-8 13-14 24-14 19 0 34 17 27 39-9 27-51 52-51 52z" fill="#e69aa8" fill-opacity="0.88"/>
      <text x="400" y="388" text-anchor="middle" fill="#ebd29d" font-family="Georgia, serif" font-size="30" font-style="italic">${safeLabel}</text>
      <text x="400" y="424" text-anchor="middle" fill="#f7ecee" fill-opacity="0.7" font-family="sans-serif" font-size="13" letter-spacing="4">FOREVER TOGETHER</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImageFallback(img, label) {
  img.addEventListener(
    "error",
    () => {
      img.src = buildFallbackPhotoUri(label);
    },
    { once: true }
  );
}

/* --------------------------------------------------------------------------
   1. HYDRATE CONTENT FROM ANNIVERSARY_CONFIG
   -------------------------------------------------------------------------- */
function hydrateSiteContent() {
  const { couple, dates, countdown, story, gallery, messages, letter, music, footer } =
    ANNIVERSARY_CONFIG;

  document.title = `Happy Anniversary, My Love — ${couple.partner1} & ${couple.partner2}`;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  };

  setText("nav-monogram", couple.monogram);
  setText("nav-year", `Est. ${couple.startYear}`);
  setText("hero-anniversary-badge", dates.milestoneBadge);
  setText("hero-couple-names", `${couple.partner1} & ${couple.partner2}`);
  setText("hero-date", dates.displayDate);
  setText("hero-plaque-script", couple.plaqueScript);
  setText("hero-plaque-sub", couple.plaqueSub);
  setText("countdown-since-label", `Counting every heartbeat since ${dates.displayDate}`);
  setText("countdown-message", countdown.message);
  setText("music-title", music.trackTitle);
  setText("music-artist", `${music.artist} · Tap to play`);
  setText("footer-monogram", couple.monogram);
  setText("footer-closing", footer.closing);
  setText("footer-credit", footer.credit);

  const heroPhoto = document.getElementById("hero-photo");
  if (heroPhoto) {
    heroPhoto.src = couple.heroPhoto;
    heroPhoto.alt = couple.heroPhotoAlt;
    attachImageFallback(heroPhoto, `${couple.partner1} & ${couple.partner2}`);
  }

  // Render Our Love Story Timeline
  const timeline = document.getElementById("story-timeline");
  if (timeline) {
    story.forEach((item, index) => {
      const article = document.createElement("article");
      article.className = "timeline-item reveal";
      article.dataset.storyId = item.id;
      article.innerHTML = `
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="story-card">
          <div class="story-media">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" width="800" height="600" />
            <span class="story-badge">${item.tag}</span>
          </div>
          <div class="story-content">
            <div class="story-meta">
              <time>${item.date}</time>
              <span aria-hidden="true">·</span>
              <span class="story-location">${item.location}</span>
            </div>
            <h3 class="story-title">${item.title}</h3>
            <p class="story-desc">${item.description}</p>
            <div class="story-extra" id="story-extra-${index}">
              <p>“${item.note}”</p>
            </div>
            <button
              type="button"
              class="story-toggle"
              aria-expanded="false"
              aria-controls="story-extra-${index}"
            >
              <span>Read memory note</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </button>
          </div>
        </div>
      `;

      const img = article.querySelector("img");
      attachImageFallback(img, item.title);

      const toggleBtn = article.querySelector(".story-toggle");
      const labelSpan = toggleBtn.querySelector("span");
      toggleBtn.addEventListener("click", () => {
        const isExpanded = article.classList.toggle("expanded");
        toggleBtn.setAttribute("aria-expanded", String(isExpanded));
        labelSpan.textContent = isExpanded ? "Hide memory note" : "Read memory note";
      });

      timeline.appendChild(article);
    });
  }

  // Render Photo Gallery Grid
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid) {
    gallery.forEach((photo, idx) => {
      const item = document.createElement("figure");
      item.className = `gallery-item reveal${photo.layout ? ` ${photo.layout}` : ""}`;
      item.setAttribute("role", "listitem");
      item.innerHTML = `
        <button type="button" data-gallery-index="${idx}" aria-label="View photograph: ${photo.caption}">
          <img src="${photo.src}" alt="${photo.alt}" loading="lazy" width="900" height="675" />
          <span class="gallery-zoom-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="m21 21-4.3-4.3"></path>
              <path d="M11 8v6M8 11h6"></path>
            </svg>
          </span>
          <span class="gallery-overlay">
            <span class="gallery-caption">${photo.caption}</span>
            <span class="gallery-date">${photo.date}</span>
          </span>
        </button>
      `;

      const img = item.querySelector("img");
      attachImageFallback(img, photo.caption);

      galleryGrid.appendChild(item);
    });
  }

  // Render Love Message Cards
  const messagesGrid = document.getElementById("messages-grid");
  if (messagesGrid) {
    messages.forEach((msg) => {
      const card = document.createElement("article");
      card.className = "message-card reveal";
      card.innerHTML = `
        <p class="message-tag">${msg.tag}</p>
        <h3 class="message-card-title">${msg.title}</h3>
        <p class="message-card-body">${msg.body}</p>
        <p class="message-card-author">${msg.author}</p>
      `;
      messagesGrid.appendChild(card);
    });
  }

  // Render Letter From My Heart
  setText("letter-date", letter.dateLabel);
  setText("letter-salutation", letter.salutation);
  setText("letter-closing", letter.closing);
  setText("letter-signature", letter.signature);
  setText("letter-postscript", letter.postscript);

  const letterBody = document.getElementById("letter-body");
  if (letterBody) {
    letterBody.innerHTML = letter.paragraphs.map((p) => `<p>${p}</p>`).join("");
  }
}

/* --------------------------------------------------------------------------
   2. NAVIGATION, SCROLL HEADER & TIMELINE PROGRESS
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const timeline = document.getElementById("story-timeline");
  const progressBar = document.getElementById("timeline-progress");

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    document.body.classList.remove("modal-open");
  };

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      navLinks.classList.toggle("open", !isOpen);
      document.body.classList.toggle("modal-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        closeMenu();
      }
    });
  }

  const handleScroll = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }

    if (timeline && progressBar) {
      const rect = timeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.62;
      const total = rect.height;
      const traveled = Math.max(0, Math.min(total, viewportMid - rect.top));
      const pct = total > 0 ? (traveled / total) * 100 : 0;
      progressBar.style.height = `${pct.toFixed(1)}%`;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // "Open Our Love Story" Hero CTA
  const openStoryBtn = document.getElementById("open-story-btn");
  if (openStoryBtn) {
    openStoryBtn.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28, "hearts");
      const target = document.getElementById("love-story");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }
}

/* --------------------------------------------------------------------------
   3. SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. HERO ANIMATED ROMANTIC TEXT ROTATOR
   -------------------------------------------------------------------------- */
function initHeroRotator() {
  const lines = ANNIVERSARY_CONFIG.heroLines;
  const textEl = document.getElementById("hero-animated-text");
  const container = textEl?.parentElement;
  if (!textEl || !lines.length) return;

  let index = 0;
  textEl.textContent = lines[0];

  if (prefersReducedMotion() || lines.length < 2) return;

  setInterval(() => {
    container.classList.add("fading");
    setTimeout(() => {
      index = (index + 1) % lines.length;
      textEl.textContent = lines[index];
      container.classList.remove("fading");
    }, 480);
  }, 5200);
}

/* --------------------------------------------------------------------------
   5. LIVE LOVE COUNTDOWN (DAYS, HOURS, MINUTES, SECONDS TOGETHER)
   -------------------------------------------------------------------------- */
function initLoveCountdown() {
  const daysEl = document.getElementById("count-days");
  const hoursEl = document.getElementById("count-hours");
  const minutesEl = document.getElementById("count-minutes");
  const secondsEl = document.getElementById("count-seconds");
  const summaryEl = document.getElementById("countdown-exact-summary");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetTime = new Date(ANNIVERSARY_CONFIG.dates.anniversaryDate).getTime();

  const update = () => {
    const now = Date.now();
    const diffMs = Math.abs(now - targetTime);
    const totalSeconds = Math.floor(diffMs / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = days.toLocaleString();
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    secondsEl.classList.add("tick");
    setTimeout(() => secondsEl.classList.remove("tick"), 220);

    if (summaryEl) {
      if (now >= targetTime) {
        const years = Math.floor(days / 365.2425);
        const yearWord = years === 1 ? "year" : "years";
        summaryEl.textContent =
          years >= 1
            ? `${years} unforgettable ${yearWord} — and somehow my favorite day is still tomorrow with you.`
            : "Every single day since we began has felt like my favorite chapter.";
      } else {
        summaryEl.textContent =
          "Counting down every heartbeat until our next unforgettable milestone together.";
      }
    }
  };

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   6. PHOTO GALLERY LIGHTBOX (WITH KEYBOARD & MOBILE SWIPE)
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const dateEl = document.getElementById("lightbox-date");
  const counterEl = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const galleryGrid = document.getElementById("gallery-grid");

  if (!lightbox || !galleryGrid) return;

  const photos = ANNIVERSARY_CONFIG.gallery;
  let activeIndex = 0;
  let lastFocused = null;
  let touchStartX = 0;

  const showPhoto = (idx) => {
    activeIndex = (idx + photos.length) % photos.length;
    const item = photos[activeIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    imgEl.onerror = () => {
      imgEl.src = buildFallbackPhotoUri(item.caption);
    };
    captionEl.textContent = item.caption;
    dateEl.textContent = item.date;
    counterEl.textContent = `${activeIndex + 1} / ${photos.length}`;
  };

  const openLightbox = (idx) => {
    lastFocused = document.activeElement;
    showPhoto(idx);
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  galleryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-gallery-index]");
    if (!btn) return;
    openLightbox(Number(btn.dataset.galleryIndex));
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => showPhoto(activeIndex - 1));
  nextBtn.addEventListener("click", () => showPhoto(activeIndex + 1));

  lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  window.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPhoto(activeIndex - 1);
    if (e.key === "ArrowRight") showPhoto(activeIndex + 1);
  });

  // Mobile swipe gestures
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 48) {
        showPhoto(deltaX > 0 ? activeIndex - 1 : activeIndex + 1);
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   7. ANIMATED TYPEWRITER FOR LOVE MESSAGES
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const output = document.getElementById("typewriter-text");
  const toggleBtn = document.getElementById("typewriter-toggle");
  const nextBtn = document.getElementById("typewriter-next");
  const lines = ANNIVERSARY_CONFIG.typingLines;

  if (!output || !lines.length) return;

  let lineIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let paused = false;
  let timerId = null;

  if (prefersReducedMotion()) {
    output.textContent = lines[0];
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        lineIndex = (lineIndex + 1) % lines.length;
        output.textContent = lines[lineIndex];
      });
    }
    if (toggleBtn) toggleBtn.classList.add("hidden");
    return;
  }

  const schedule = (delay) => {
    clearTimeout(timerId);
    if (!paused) {
      timerId = setTimeout(tick, delay);
    }
  };

  const tick = () => {
    const current = lines[lineIndex];
    if (!deleting) {
      charIndex += 1;
      output.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        deleting = true;
        schedule(2400);
      } else {
        schedule(34 + Math.random() * 24);
      }
    } else {
      charIndex -= 1;
      output.textContent = current.slice(0, charIndex);
      if (charIndex <= 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
        schedule(420);
      } else {
        schedule(18);
      }
    }
  };

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      paused = !paused;
      toggleBtn.textContent = paused ? "Resume" : "Pause";
      toggleBtn.setAttribute("aria-label", paused ? "Resume typing animation" : "Pause typing animation");
      if (!paused) schedule(320);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      lineIndex = (lineIndex + 1) % lines.length;
      charIndex = lines[lineIndex].length;
      output.textContent = lines[lineIndex];
      deleting = true;
      schedule(paused ? 0 : 2800);
    });
  }

  schedule(600);
}

/* --------------------------------------------------------------------------
   8. WAX-SEALED LETTER: "A LETTER FROM MY HEART"
   -------------------------------------------------------------------------- */
function initWaxSealedLetter() {
  const sealBtn = document.getElementById("wax-seal-btn");
  const paper = document.getElementById("letter-paper");
  const hint = document.getElementById("letter-hint");

  if (!sealBtn || !paper) return;

  sealBtn.addEventListener("click", () => {
    const isOpen = sealBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isOpen;

    sealBtn.setAttribute("aria-expanded", String(nextState));
    paper.classList.toggle("open", nextState);
    paper.setAttribute("aria-hidden", String(!nextState));

    if (hint) {
      hint.textContent = nextState
        ? "Tap the golden seal anytime to fold your letter"
        : "Tap the crimson wax seal to open your letter";
    }

    if (nextState) {
      const rect = sealBtn.getBoundingClientRect();
      launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34, "hearts");
      setTimeout(() => {
        paper.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 220);
    }
  });
}

/* --------------------------------------------------------------------------
   9. INTERACTIVE SURPRISE (ANIMATED GIFT BOX & POPUP)
   -------------------------------------------------------------------------- */
function initSurpriseBox() {
  const giftBtn = document.getElementById("gift-box-btn");
  const ctaText = document.getElementById("gift-cta-text");
  const modal = document.getElementById("surprise-modal");
  const closeBtn = document.getElementById("surprise-close");
  const nextBtn = document.getElementById("next-surprise-btn");
  const badgeEl = document.getElementById("surprise-note-badge");
  const titleEl = document.getElementById("surprise-modal-title");
  const messageEl = document.getElementById("surprise-modal-message");
  const voucherEl = document.getElementById("surprise-voucher");

  if (!giftBtn || !modal) return;

  const notes = ANNIVERSARY_CONFIG.surprise.notes;
  let noteIndex = 0;

  const renderNote = (idx) => {
    const note = notes[idx % notes.length];
    badgeEl.textContent = `Secret Note ${(idx % notes.length) + 1} of ${notes.length}`;
    titleEl.textContent = note.title;
    messageEl.textContent = note.message;
    voucherEl.textContent = note.voucher;
  };

  const openModal = () => {
    renderNote(noteIndex);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    giftBtn.focus();
  };

  giftBtn.addEventListener("click", () => {
    const rect = giftBtn.getBoundingClientRect();
    giftBtn.classList.add("opened");
    if (ctaText) ctaText.textContent = "Your surprise is open — tap again anytime ❤️";

    launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 75, "romantic");
    setTimeout(openModal, 460);
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      noteIndex = (noteIndex + 1) % notes.length;
      renderNote(noteIndex);
      launchBurst(window.innerWidth / 2, window.innerHeight * 0.45, 32, "hearts");
    });
  }

  closeBtn.addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-surprise]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  window.addEventListener("keydown", (e) => {
    if (!modal.hidden && e.key === "Escape") closeModal();
  });
}

/* --------------------------------------------------------------------------
   10. SPECIAL ANNIVERSARY CELEBRATION (CAKE, CANDLES & MAKE A WISH)
   -------------------------------------------------------------------------- */
function initCelebration() {
  const cakeStage = document.getElementById("cake-stage");
  const halo = document.getElementById("celebration-halo");
  const wishBtn = document.getElementById("make-wish-btn");
  const wishLabel = document.getElementById("make-wish-label");
  const relightBtn = document.getElementById("relight-btn");
  const banner = document.getElementById("forever-banner");
  const heading = document.getElementById("forever-heading");
  const sub = document.getElementById("forever-sub");

  if (!cakeStage || !wishBtn) return;

  if (heading) heading.textContent = ANNIVERSARY_CONFIG.celebration.foreverHeading;
  if (sub) sub.textContent = ANNIVERSARY_CONFIG.celebration.foreverSub;

  wishBtn.addEventListener("click", () => {
    cakeStage.classList.add("extinguished");
    if (halo) halo.classList.add("wished");
    if (banner) banner.classList.add("celebrated");
    if (wishLabel) wishLabel.textContent = "Wish Sent to the Stars";
    if (sub) sub.textContent = ANNIVERSARY_CONFIG.celebration.wishedSub;
    if (relightBtn) relightBtn.classList.remove("hidden");

    const rect = cakeStage.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + 40;

    // Multi-wave romantic confetti + rose petals + hearts celebration
    launchBurst(originX, originY, 95, "celebration");
    setTimeout(() => launchBurst(window.innerWidth * 0.25, window.innerHeight * 0.35, 45, "celebration"), 260);
    setTimeout(() => launchBurst(window.innerWidth * 0.75, window.innerHeight * 0.35, 45, "celebration"), 480);
  });

  if (relightBtn) {
    relightBtn.addEventListener("click", () => {
      cakeStage.classList.remove("extinguished");
      if (halo) halo.classList.remove("wished");
      if (banner) banner.classList.remove("celebrated");
      if (wishLabel) wishLabel.textContent = "Make a Wish";
      if (sub) sub.textContent = ANNIVERSARY_CONFIG.celebration.foreverSub;
      relightBtn.classList.add("hidden");
    });
  }
}

/* --------------------------------------------------------------------------
   11. ROMANTIC MUSIC PLAYER (NO AUTOPLAY · MP3 + WEB AUDIO PIANO FALLBACK)
   -------------------------------------------------------------------------- */
function initMusicPlayer() {
  const player = document.getElementById("music-player");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const heroBtn = document.getElementById("hero-music-btn");
  const heroLabel = document.getElementById("hero-music-label");
  const artistEl = document.getElementById("music-artist");
  const volumeInput = document.getElementById("music-volume");
  const collapseBtn = document.getElementById("music-collapse-btn");
  const audioEl = document.getElementById("bg-audio");

  if (!player || !toggleBtn) return;

  const customUrl = (ANNIVERSARY_CONFIG.music.audioUrl || "").trim();
  const useCustomAudio = Boolean(customUrl && audioEl);
  if (useCustomAudio) {
    audioEl.src = customUrl;
  }

  let isPlaying = false;
  let volume = (volumeInput ? Number(volumeInput.value) : 60) / 100;

  // Web Audio gentle romantic piano/music-box synthesizer
  let audioCtx = null;
  let masterGain = null;
  let synthInterval = null;
  let stepIndex = 0;

  // Tender romantic chord progression (frequencies in Hz): Fmaj7 -> C/E -> Dm7 -> Bbmaj7
  const progression = [
    [174.61, 220.0, 261.63, 329.63, 440.0, 523.25],
    [164.81, 196.0, 261.63, 329.63, 392.0, 493.88],
    [146.83, 220.0, 261.63, 349.23, 440.0, 523.25],
    [116.54, 174.61, 220.0, 293.66, 349.23, 440.0]
  ];
  const arpPattern = [0, 1, 2, 3, 4, 3, 5, 3];

  const ensureSynth = () => {
    if (audioCtx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = volume * 0.24;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1850;
    filter.Q.value = 0.7;

    masterGain.connect(filter);
    filter.connect(audioCtx.destination);
  };

  const playNote = (freq, duration = 2.6, velocity = 0.65) => {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();

    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = audioCtx.createGain();
    harmonicGain.gain.value = 0.14;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(noteGain);
    osc2.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  };

  const startSynth = async () => {
    ensureSynth();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }
    if (synthInterval) clearInterval(synthInterval);

    const trigger = () => {
      const chordIdx = Math.floor(stepIndex / arpPattern.length) % progression.length;
      const patternPos = stepIndex % arpPattern.length;
      const chord = progression[chordIdx];

      if (patternPos === 0) {
        playNote(chord[0], 4.2, 0.55); // warm bass root
      }
      const noteFreq = chord[arpPattern[patternPos]];
      playNote(noteFreq, patternPos === 6 ? 3.2 : 2.3, patternPos === 6 ? 0.55 : 0.42);
      stepIndex += 1;
    };

    trigger();
    synthInterval = setInterval(trigger, 580);
  };

  const stopSynth = () => {
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
  };

  const syncUI = () => {
    player.classList.toggle("playing", isPlaying);
    toggleBtn.setAttribute("aria-pressed", String(isPlaying));
    toggleBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause romantic background music" : "Play romantic background music"
    );

    if (artistEl) {
      artistEl.textContent = isPlaying
        ? `${ANNIVERSARY_CONFIG.music.artist} · Playing`
        : `${ANNIVERSARY_CONFIG.music.artist} · Paused`;
    }

    if (heroBtn) heroBtn.classList.toggle("playing", isPlaying);
    if (heroLabel) heroLabel.textContent = isPlaying ? "Pause Our Song" : "Play Our Song";
  };

  const togglePlay = async () => {
    if (isPlaying) {
      if (useCustomAudio) {
        audioEl.pause();
      } else {
        stopSynth();
      }
      isPlaying = false;
    } else {
      try {
        if (useCustomAudio) {
          audioEl.volume = volume;
          await audioEl.play();
        } else {
          await startSynth();
        }
        isPlaying = true;
      } catch (_err) {
        isPlaying = false;
      }
    }
    syncUI();
  };

  toggleBtn.addEventListener("click", togglePlay);
  if (heroBtn) heroBtn.addEventListener("click", togglePlay);

  if (volumeInput) {
    volumeInput.addEventListener("input", () => {
      volume = Number(volumeInput.value) / 100;
      if (useCustomAudio && audioEl) {
        audioEl.volume = volume;
      }
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(volume * 0.24, audioCtx.currentTime, 0.08);
      }
    });
  }

  if (collapseBtn) {
    collapseBtn.addEventListener("click", () => {
      const collapsed = player.classList.toggle("collapsed");
      collapseBtn.setAttribute("aria-expanded", String(!collapsed));
      collapseBtn.setAttribute("aria-label", collapsed ? "Expand music player" : "Collapse music player");
    });
  }
}

/* --------------------------------------------------------------------------
   12. SHARE LINK BUTTON IN FOOTER
   -------------------------------------------------------------------------- */
function initShareButton() {
  const shareBtn = document.getElementById("share-link-btn");
  const toast = document.getElementById("share-toast");
  if (!shareBtn) return;

  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: document.title,
      text: "Celebrate our anniversary story with us ❤️",
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        if (toast) toast.textContent = "Link copied — ready to share with your love ❤️";
      } else if (toast) {
        toast.textContent = "Copy the page URL from your browser to share this keepsake.";
      }
    } catch (_err) {
      if (toast) toast.textContent = "";
    }

    if (toast && toast.textContent) {
      setTimeout(() => {
        toast.textContent = "";
      }, 3600);
    }
  });
}

/* --------------------------------------------------------------------------
   13. AMBIENT FLOATING HEARTS, ROSE PETALS & GOLDEN SPARKLES CANVAS
   -------------------------------------------------------------------------- */
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas || prefersReducedMotion()) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const count = width < 640 ? 26 : 46;
  const particles = Array.from({ length: count }, (_, i) => {
    const types = ["petal", "heart", "sparkle"];
    return {
      type: types[i % 3 === 0 ? 0 : i % 3 === 1 ? 2 : 1],
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 8,
      speedY: 0.25 + Math.random() * 0.55,
      speedX: -0.25 + Math.random() * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.18 + Math.random() * 0.42
    };
  });

  const drawHeart = (x, y, s, color, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.6, -s * 0.3, -s * 1.1, s * 0.35, 0, s * 1.05);
    ctx.bezierCurveTo(s * 1.1, s * 0.35, s * 0.6, -s * 0.3, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  };

  const drawPetal = (x, y, s, angle, color, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.62, s * 1.05, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const loop = () => {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.phase += 0.018;
      p.y += p.type === "heart" ? -p.speedY * 0.72 : p.speedY * 0.78;
      p.x += p.speedX + Math.sin(p.phase) * 0.35;
      p.angle += p.spin;

      if (p.y > height + 24) {
        p.y = -24;
        p.x = Math.random() * width;
      }
      if (p.y < -24) {
        p.y = height + 24;
        p.x = Math.random() * width;
      }
      if (p.x > width + 24) p.x = -24;
      if (p.x < -24) p.x = width + 24;

      if (p.type === "sparkle") {
        const twinkle = p.alpha * (0.55 + 0.45 * Math.sin(p.phase * 2));
        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = "#ebd29d";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.type === "heart") {
        drawHeart(p.x, p.y, p.size * 0.85, "#e69aa8", p.alpha * 0.68);
      } else {
        drawPetal(p.x, p.y, p.size * 0.78, p.angle, "#c42b46", p.alpha * 0.56);
      }
    });

    requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
}

/* --------------------------------------------------------------------------
   14. INTERACTIVE BURST CANVAS (CONFETTI, HEARTS & ROSE PETALS)
   -------------------------------------------------------------------------- */
let burstParticles = [];
let burstAnimating = false;

function launchBurst(originX, originY, count = 60, mode = "celebration") {
  const canvas = document.getElementById("burst-canvas");
  if (!canvas || prefersReducedMotion()) return;

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const palettes = {
    hearts: ["#c42b46", "#e69aa8", "#f3c1ca", "#ebd29d"],
    romantic: ["#c42b46", "#9e1f36", "#e69aa8", "#ebd29d", "#fff6f1"],
    celebration: ["#d4af6a", "#f2d89c", "#c42b46", "#e69aa8", "#ffffff"]
  };
  const colors = palettes[mode] || palettes.celebration;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3.2 + Math.random() * 8.6;
    const shapes = mode === "hearts" ? ["heart"] : ["heart", "confetti", "petal"];
    burstParticles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4.2,
      gravity: 0.14 + Math.random() * 0.08,
      size: 5 + Math.random() * 8,
      color: colors[i % colors.length],
      shape: shapes[i % shapes.length],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      life: 1,
      decay: 0.008 + Math.random() * 0.009
    });
  }

  if (burstAnimating) return;
  burstAnimating = true;

  const render = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    burstParticles = burstParticles.filter((p) => p.life > 0.02);

    burstParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.992;
      p.rotation += p.vRot;
      p.life -= p.decay;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;

      if (p.shape === "heart") {
        const s = p.size * 0.85;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s * 0.6, -s * 0.3, -s * 1.1, s * 0.35, 0, s * 1.05);
        ctx.bezierCurveTo(s * 1.1, s * 0.35, s * 0.6, -s * 0.3, 0, s * 0.3);
        ctx.fill();
      } else if (p.shape === "petal") {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.48, p.size * 0.95, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.28, p.size, p.size * 0.56);
      }

      ctx.restore();
    });

    if (burstParticles.length > 0) {
      requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      burstAnimating = false;
    }
  };

  requestAnimationFrame(render);
}

/* --------------------------------------------------------------------------
   BOOT SEQUENCE
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  hydrateSiteContent();
  initNavigation();
  initScrollReveal();
  initHeroRotator();
  initLoveCountdown();
  initLightbox();
  initTypewriter();
  initWaxSealedLetter();
  initSurpriseBox();
  initCelebration();
  initMusicPlayer();
  initShareButton();
  initAmbientCanvas();
});
