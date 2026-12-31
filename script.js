// ==========================================
// Customize your messages and photo captions
// ==========================================

const photos = [
  {
    src: 'assets/photos/photo1.jpg',
    caption: 'One of my favorite moments with you. ♡'
  },
  {
    src: 'assets/photos/photo2.jpg',
    caption: 'I love seeing you always.'
  },
  {
    src: 'assets/photos/photo3.jpg',
    caption: 'More memories to make with you.'
  },
  {
    src: 'assets/photos/photo4.jpg',
    caption: 'My favorite person. 💗'
  }
];

const messages = [
  'I love the way you make ordinary days feel special.',
  'To Talk with you is one of my favorite things in the world.',
  'I appreciate all the little things you do for me.',
  'I’m grateful for every moment and memory we share.'
];

const $ = id => document.getElementById(id);


// ==========================================
// Create SVG Flower Bouquet
// ==========================================

const flowers = Array.from({ length: 5 }, (_, i) => {
  const x = 95 + i * 35;
  const y = 70 + Math.abs(i - 2) * 13;

  return `
    <g>
      <path
        d="M160 240 Q${x} 170 ${x} ${y}"
        stroke="#76a881"
        stroke-width="3"
        fill="none"
      />

      <path
        d="M${x} 165 Q${x - 35} 135 ${x - 32} 112 Q${x - 5} 130 ${x} 165"
        fill="#85b990"
      />

      <g transform="translate(${x} ${y})">
        <ellipse
          rx="16"
          ry="26"
          fill="#ee8db0"
        />

        <path
          d="M-15 0 Q-22 -25 -7 -24 L0 -12 L7 -24 Q22 -25 15 0 Q0 19 -15 0"
          fill="${i % 2 ? '#f8bfd2' : '#f4a4c1'}"
          stroke="#e57da5"
          stroke-width="1"
        />
      </g>
    </g>
  `;
}).join('');

$('bouquet').innerHTML = `
  <svg
    viewBox="0 0 320 280"
    role="img"
    aria-label="Pink tulip bouquet"
  >
    ${flowers}

    <path
      d="M80 165 L160 260 L240 165 Q160 205 80 165"
      fill="#fff8fb"
      stroke="#efbed2"
      stroke-width="2"
    />

    <path
      d="M160 208 C120 175 115 220 160 235 C205 220 200 175 160 208"
      fill="#e77ba6"
    />

    <circle
      cx="160"
      cy="218"
      r="5"
      fill="#c94c7e"
    />
  </svg>
`;


// ==========================================
// Photo Gallery
// ==========================================

photos.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'polaroid';

  const img = document.createElement('img');
  img.src = p.src;
  img.alt = 'Our memory ' + (i + 1);
  img.loading = 'lazy';

  const cap = document.createElement('span');
  cap.textContent = p.caption;

  b.append(img, cap);

  b.onclick = () => {
    $('large-photo').src = p.src;
    $('large-photo').alt = img.alt;
    $('photo-caption').textContent = p.caption;
    $('photo-dialog').showModal();
  };

  $('gallery').append(b);
});


// ==========================================
// Close Photo Dialog
// ==========================================

$('close-photo').onclick = () => {
  $('photo-dialog').close();
};

$('photo-dialog').onclick = e => {
  if (e.target === $('photo-dialog')) {
    $('photo-dialog').close();
  }
};


// ==========================================
// Love Notes
// ==========================================

messages.forEach((m, i) => {
  const b = document.createElement('button');
  b.className = 'note';

  b.innerHTML = `<span>💗</span>Open love note ${i + 1}`;

  b.onclick = () => {
    b.classList.toggle('revealed');

    b.textContent = b.classList.contains('revealed')
      ? m
      : `💗 Open love note ${i + 1}`;
  };

  $('notes').append(b);
});


// ==========================================
// Heart and Flower Burst Animation
// ==========================================

function burst(
  x = innerWidth / 2,
  y = innerHeight / 2
) {
  for (let i = 0; i < 35; i++) {
    const s = document.createElement('span');

    s.className = 'burst';
    s.textContent = ['💗', '🌸', '✨', '🎀'][i % 4];

    s.style.left = x + 'px';
    s.style.top = y + 'px';

    s.style.setProperty(
      '--x',
      (Math.random() - 0.5) * innerWidth * 0.7 + 'px'
    );

    s.style.setProperty(
      '--y',
      (Math.random() - 0.5) * innerHeight * 0.7 + 'px'
    );

    document.body.append(s);

    setTimeout(() => s.remove(), 1200);
  }
}


// ==========================================
// Floating Hearts Animation
// ==========================================

function float() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const s = document.createElement('span');

  s.className = 'float';

  s.textContent = ['♡', '♥', '🌸', '✿'][
    Math.floor(Math.random() * 4)
  ];

  s.style.left = Math.random() * 100 + 'vw';
  s.style.fontSize = 12 + Math.random() * 18 + 'px';
  s.style.animationDuration = 7 + Math.random() * 7 + 's';
  s.style.color = '#e88bb0';

  $('hearts').append(s);

  setTimeout(() => s.remove(), 14000);
}

setInterval(float, 850);


// ==========================================
// Background Music - Automatic Playback
// ==========================================

const audio = $('audio');

// Customize the music settings
audio.volume = 0.4;
audio.loop = true;
audio.preload = 'auto';

let manuallyPaused = false;
let surpriseOpened = false;


// Update the music player display
function syncMusic() {
  const playing = !audio.paused;

  $('music').textContent = playing ? 'Ⅱ' : '▶';

  $('music-status').textContent = playing
    ? 'Now playing ♫'
    : 'Tap to play music';

  $('music').setAttribute(
    'aria-label',
    playing
      ? 'Pause background music'
      : 'Play background music'
  );
}


// Play the background music
async function play() {
  if (manuallyPaused) {
    return;
  }

  try {
    await audio.play();
  } catch (e) {
    if (audio.error) {
      $('music-status').textContent =
        'Add your music.mp3 file';
    } else {
      $('music-status').textContent =
        'Music will start when you open the surprise ♫';
    }
  }
}


// Attempt to automatically play when the page loads
play();


// Automatically play on the first interaction
function startMusicOnInteraction() {
  if (!manuallyPaused && audio.paused) {
    play();
  }
}

document.addEventListener(
  'pointerdown',
  startMusicOnInteraction,
  { once: true }
);


// Manual music controls
$('music').onclick = () => {
  if (audio.paused) {
    manuallyPaused = false;
    play();
  } else {
    manuallyPaused = true;
    audio.pause();
  }
};


// Keep the music player synchronized
audio.addEventListener('play', syncMusic);
audio.addEventListener('pause', syncMusic);

audio.addEventListener('error', () => {
  $('music-status').textContent =
    'Add your music.mp3 file';
});


// ==========================================
// Open Surprise
// ==========================================

$('open').onclick = () => {
  surpriseOpened = true;

  // Automatically start the background music
  // when she opens her birthday surprise.
  if (audio.paused && !manuallyPaused) {
    play();
  }

  $('surprise').hidden = false;
  $('player').hidden = false;

  burst();

  $('surprise').scrollIntoView({
    behavior: 'smooth'
  });
};


// ==========================================
// Birthday Cake and Candles
// ==========================================

$('cake').onclick = () => {
  const lit = $('candles').textContent.includes('🕯');

  $('candles').textContent = lit
    ? '✨ ✨ ✨'
    : '🕯️ 🕯️ 🕯️';

  $('wish').textContent = lit
    ? 'Yay! Happy Birthday, my love! 🎉'
    : 'Make another wish, love! 💗';

  if (lit) {
    burst();
  }
};


// ==========================================
// Replay Button
// ==========================================

$('replay').onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  burst();
};