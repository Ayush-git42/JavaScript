// animal-game.js
// Simple Animal Identifier Game: shows an animal illustration with 3 choices + sound on correct answer.
// Save as `animal-game.js` and include in HTML via: <script src="animal-game.js"></script>

(function () {
  let audioCtx;

  function playCorrectSound() {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 cheerful chime

    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      gain.gain.setValueAtTime(0.15, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.26);
    });
  }

  // Hand-crafted SVG drawings so it works offline without broken external image links
  const animals = [
    {
      name: "Lion",
      svg: `
        <svg viewBox="0 0 200 200" width="180" height="180">
          <!-- Mane -->
          <circle cx="100" cy="105" r="58" fill="#9a4e1c" />
          <!-- Ears -->
          <circle cx="62" cy="64" r="14" fill="#d98a3c" />
          <circle cx="138" cy="64" r="14" fill="#d98a3c" />
          <!-- Face -->
          <circle cx="100" cy="106" r="40" fill="#e69d4c" />
          <!-- Eyes -->
          <circle cx="85" cy="98" r="5" fill="#1f1916" />
          <circle cx="115" cy="98" r="5" fill="#1f1916" />
          <!-- Nose & Mouth -->
          <polygon points="93,110 107,110 100,119" fill="#5c2c12" />
          <path d="M90 124 Q100 132 100 119 Q100 132 110 124" fill="none" stroke="#5c2c12" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      name: "Elephant",
      svg: `
        <svg viewBox="0 0 200 200" width="180" height="180">
          <!-- Big Ears -->
          <ellipse cx="52" cy="102" rx="30" ry="42" fill="#7c8591" />
          <ellipse cx="148" cy="102" rx="30" ry="42" fill="#7c8591" />
          <!-- Head -->
          <circle cx="100" cy="96" r="40" fill="#949ea8" />
          <!-- Trunk -->
          <path d="M92 112 Q92 162 122 158 Q132 156 130 146 Q110 148 108 112 Z" fill="#949ea8" />
          <!-- Eyes -->
          <circle cx="84" cy="90" r="4.5" fill="#18181b" />
          <circle cx="116" cy="90" r="4.5" fill="#18181b" />
        </svg>
      `,
    },
    {
      name: "Penguin",
      svg: `
        <svg viewBox="0 0 200 200" width="180" height="180">
          <!-- Body -->
          <ellipse cx="100" cy="106" rx="46" ry="62" fill="#1e293b" />
          <!-- White Belly & Face -->
          <ellipse cx="100" cy="116" rx="31" ry="46" fill="#f8fafc" />
          <circle cx="85" cy="84" r="13" fill="#f8fafc" />
          <circle cx="115" cy="84" r="13" fill="#f8fafc" />
          <!-- Eyes -->
          <circle cx="86" cy="83" r="4" fill="#0f172a" />
          <circle cx="114" cy="83" r="4" fill="#0f172a" />
          <!-- Beak -->
          <polygon points="91,92 109,92 100,106" fill="#f59e0b" />
          <!-- Feet -->
          <ellipse cx="78" cy="168" rx="14" ry="6" fill="#f59e0b" />
          <ellipse cx="122" cy="168" rx="14" ry="6" fill="#f59e0b" />
        </svg>
      `,
    },
    {
      name: "Panda",
      svg: `
        <svg viewBox="0 0 200 200" width="180" height="180">
          <!-- Ears -->
          <circle cx="60" cy="60" r="18" fill="#18181b" />
          <circle cx="140" cy="60" r="18" fill="#18181b" />
          <!-- Head -->
          <circle cx="100" cy="104" r="48" fill="#ffffff" stroke="#18181b" stroke-width="3" />
          <!-- Eye Patches -->
          <ellipse cx="80" cy="98" rx="12" ry="15" transform="rotate(-15 80 98)" fill="#18181b" />
          <ellipse cx="120" cy="98" rx="12" ry="15" transform="rotate(15 120 98)" fill="#18181b" />
          <!-- Eyes -->
          <circle cx="81" cy="96" r="4" fill="#ffffff" />
          <circle cx="119" cy="96" r="4" fill="#ffffff" />
          <!-- Nose & Smile -->
          <ellipse cx="100" cy="114" rx="8" ry="5" fill="#18181b" />
          <path d="M90 125 Q100 133 110 125" fill="none" stroke="#18181b" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      name: "Frog",
      svg: `
        <svg viewBox="0 0 200 200" width="180" height="180">
          <!-- Eye Bumps -->
          <circle cx="72" cy="70" r="22" fill="#4ade80" />
          <circle cx="128" cy="70" r="22" fill="#4ade80" />
          <!-- Eyes -->
          <circle cx="72" cy="70" r="12" fill="#ffffff" />
          <circle cx="128" cy="70" r="12" fill="#ffffff" />
          <circle cx="72" cy="70" r="6" fill="#14532d" />
          <circle cx="128" cy="70" r="6" fill="#14532d" />
          <!-- Head -->
          <ellipse cx="100" cy="116" rx="58" ry="38" fill="#4ade80" />
          <!-- Mouth -->
          <path d="M65 118 Q100 138 135 118" fill="none" stroke="#14532d" stroke-width="3.5" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      name: "Owl",
      svg: `
        <svg viewBox="0 0 200 200" width="180" height="180">
          <!-- Ear Tufts -->
          <polygon points="58,64 68,42 82,60" fill="#854d27" />
          <polygon points="142,64 132,42 118,60" fill="#854d27" />
          <!-- Body -->
          <ellipse cx="100" cy="112" rx="48" ry="56" fill="#9a5b32" />
          <!-- Belly -->
          <ellipse cx="100" cy="130" rx="30" ry="32" fill="#e7c697" />
          <!-- Big Eyes -->
          <circle cx="80" cy="92" r="17" fill="#fef08a" stroke="#5c3317" stroke-width="3" />
          <circle cx="120" cy="92" r="17" fill="#fef08a" stroke="#5c3317" stroke-width="3" />
          <circle cx="80" cy="92" r="7" fill="#18181b" />
          <circle cx="120" cy="92" r="7" fill="#18181b" />
          <!-- Beak -->
          <polygon points="93,104 107,104 100,118" fill="#f59e0b" />
        </svg>
      `,
    },
  ];

  // Page styling
  document.body.style.cssText =
    "margin:0;height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#f4f6f8;color:#1e293b;";

  const card = document.createElement("div");
  card.style.cssText =
    "background:#ffffff;padding:28px 32px;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,0.08);text-align:center;width:360px;";

  const header = document.createElement("div");
  header.style.cssText =
    "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:14px;color:#64748b;";

  const title = document.createElement("strong");
  title.textContent = "Animal Identifier";
  title.style.cssText = "color:#0f172a;font-size:16px;";

  const scoreEl = document.createElement("span");
  scoreEl.textContent = "Score: 0";

  header.append(title, scoreEl);

  const imgBox = document.createElement("div");
  imgBox.style.cssText =
    "height:190px;display:flex;align-items:center;justify-content:center;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;margin-bottom:18px;";

  const optionsBox = document.createElement("div");
  optionsBox.style.cssText = "display:flex;flex-direction:column;gap:10px;";

  const statusEl = document.createElement("div");
  statusEl.style.cssText = "margin-top:14px;min-height:20px;font-size:14px;font-weight:600;";

  card.append(header, imgBox, optionsBox, statusEl);
  document.body.appendChild(card);

  let score = 0;
  let currentAnimal = null;
  let locked = false;

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function loadRound() {
    locked = false;
    statusEl.textContent = "";
    optionsBox.innerHTML = "";

    currentAnimal = animals[Math.floor(Math.random() * animals.length)];
    imgBox.innerHTML = currentAnimal.svg;

    const wrongChoices = shuffle(animals.filter((a) => a.name !== currentAnimal.name)).slice(0, 2);
    const choices = shuffle([currentAnimal, ...wrongChoices]);

    choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.textContent = choice.name;
      btn.style.cssText =
        "padding:11px;font-size:15px;border-radius:8px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;cursor:pointer;font-weight:500;";

      btn.onclick = () => {
        if (locked) return;
        locked = true;

        if (choice.name === currentAnimal.name) {
          score += 1;
          scoreEl.textContent = `Score: ${score}`;
          playCorrectSound();
          btn.style.background = "#dcfce7";
          btn.style.borderColor = "#16a34a";
          statusEl.style.color = "#16a34a";
          statusEl.textContent = "Correct!";
        } else {
          btn.style.background = "#fee2e2";
          btn.style.borderColor = "#dc2626";
          statusEl.style.color = "#dc2626";
          statusEl.textContent = `Wrong! It's a ${currentAnimal.name}.`;
        }

        setTimeout(loadRound, 1100);
      };

      optionsBox.appendChild(btn);
    });
  }

  loadRound();
})();