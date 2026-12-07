// car-picker.js
// Save as `car-picker.js` and link in HTML with `<script src="car-picker.js"></script>`.
// Place `gtr.mp3`, `porsche.mp3`, `bmw.mp3`, `mustang.mp3`, `r8.mp3` inside the `assets/` folder.

(function () {
  let audioCtx;
  let currentAudio = null;

  function playCarAudio(car) {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    const audio = new Audio(car.audioFile);
    currentAudio = audio;
    audio.play().catch(() => {
      playFallbackSynth(car);
    });
  }

  function playFallbackSynth(car) {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(car.fallbackHz, now);
    osc.frequency.exponentialRampToValueAtTime(car.fallbackHz * 2.8, now + 0.35);
    osc.frequency.exponentialRampToValueAtTime(car.fallbackHz * 1.1, now + 0.9);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  }

  // Distinct car silhouettes & styling details
  const cars = [
    {
      id: "gtr",
      name: "Nissan GT-R",
      audioFile: "assets/gtr.mp3",
      fallbackHz: 70,
      draw(ctx) {
        // Rear Wing
        ctx.fillStyle = "#18181b";
        ctx.fillRect(26, 48, 8, 22);
        ctx.fillRect(16, 44, 28, 6);

        // Main Body (angular, muscular)
        ctx.fillStyle = "#9ca3af";
        ctx.beginPath();
        ctx.moveTo(20, 102);
        ctx.lineTo(22, 66);
        ctx.lineTo(95, 64);
        ctx.lineTo(132, 32);
        ctx.lineTo(205, 32);
        ctx.lineTo(242, 64);
        ctx.lineTo(312, 70);
        ctx.lineTo(318, 92);
        ctx.lineTo(314, 102);
        ctx.closePath();
        ctx.fill();

        // Black GT-R V-Motion front grille & side vent
        ctx.fillStyle = "#18181b";
        ctx.fillRect(306, 78, 12, 20);
        ctx.fillRect(122, 74, 14, 18);

        // Windows
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(104, 62);
        ctx.lineTo(135, 37);
        ctx.lineTo(200, 37);
        ctx.lineTo(232, 62);
        ctx.closePath();
        ctx.fill();

        // Iconic Dual Round GT-R Taillights + Sharp Headlight
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(27, 74, 5, 0, Math.PI * 2);
        ctx.arc(38, 74, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.moveTo(292, 72);
        ctx.lineTo(312, 74);
        ctx.lineTo(304, 80);
        ctx.closePath();
        ctx.fill();
      },
    },
    {
      id: "porsche",
      name: "Porsche 911",
      audioFile: "assets/porsche.mp3",
      fallbackHz: 95,
      draw(ctx) {
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.moveTo(22, 102);
        ctx.quadraticCurveTo(20, 74, 46, 66);
        ctx.quadraticCurveTo(115, 24, 178, 30);
        ctx.lineTo(232, 62);
        ctx.quadraticCurveTo(295, 65, 316, 86);
        ctx.quadraticCurveTo(320, 98, 310, 102);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(86, 62);
        ctx.quadraticCurveTo(132, 32, 175, 35);
        ctx.lineTo(222, 62);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ef4444";
        ctx.fillRect(24, 76, 22, 4);

        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.ellipse(294, 76, 9, 5, -0.35, 0, Math.PI * 2);
        ctx.fill();
      },
    },
    {
      id: "bmw",
      name: "BMW M3",
      audioFile: "assets/bmw.mp3",
      fallbackHz: 82,
      draw(ctx) {
        ctx.fillStyle = "#2563eb";
        ctx.beginPath();
        ctx.moveTo(24, 102);
        ctx.lineTo(26, 66);
        ctx.lineTo(76, 64);
        ctx.lineTo(104, 32);
        ctx.lineTo(196, 32);
        ctx.lineTo(232, 64);
        ctx.lineTo(312, 68);
        ctx.lineTo(316, 102);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(86, 61);
        ctx.lineTo(108, 37);
        ctx.lineTo(152, 37);
        ctx.lineTo(152, 61);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(159, 61);
        ctx.lineTo(159, 37);
        ctx.lineTo(192, 37);
        ctx.lineTo(222, 61);
        ctx.closePath();
        ctx.fill();

        ["#38bdf8", "#1d4ed8", "#ef4444"].forEach((stripe, i) => {
          ctx.fillStyle = stripe;
          ctx.fillRect(118 + i * 5, 76, 4, 16);
        });

        ctx.fillStyle = "#fef08a";
        ctx.fillRect(298, 72, 16, 7);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(26, 70, 14, 8);
      },
    },
    {
      id: "mustang",
      name: "Mustang GT",
      audioFile: "assets/mustang.mp3",
      fallbackHz: 50,
      draw(ctx) {
        ctx.fillStyle = "#dc2626";
        ctx.beginPath();
        ctx.moveTo(22, 102);
        ctx.lineTo(26, 66);
        ctx.lineTo(116, 32);
        ctx.lineTo(186, 32);
        ctx.lineTo(218, 62);
        ctx.lineTo(318, 66);
        ctx.lineTo(312, 102);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#18181b";
        ctx.fillRect(225, 62, 88, 4);
        ctx.beginPath();
        ctx.moveTo(118, 76);
        ctx.lineTo(148, 76);
        ctx.lineTo(142, 92);
        ctx.lineTo(118, 92);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(78, 61);
        ctx.lineTo(120, 37);
        ctx.lineTo(182, 37);
        ctx.lineTo(210, 61);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#fca5a5";
        ctx.fillRect(25, 70, 3, 12);
        ctx.fillRect(30, 70, 3, 12);
        ctx.fillRect(35, 70, 3, 12);

        ctx.fillStyle = "#fef08a";
        ctx.fillRect(300, 71, 15, 6);
      },
    },
    {
      id: "r8",
      name: "Audi R8",
      audioFile: "assets/r8.mp3",
      fallbackHz: 110,
      draw(ctx) {
        ctx.fillStyle = "#f4f4f5";
        ctx.beginPath();
        ctx.moveTo(22, 102);
        ctx.lineTo(24, 66);
        ctx.lineTo(92, 60);
        ctx.lineTo(132, 30);
        ctx.lineTo(205, 30);
        ctx.lineTo(252, 62);
        ctx.lineTo(316, 78);
        ctx.lineTo(316, 102);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#18181b";
        ctx.beginPath();
        ctx.moveTo(112, 60);
        ctx.lineTo(136, 60);
        ctx.lineTo(126, 98);
        ctx.lineTo(102, 98);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(114, 58);
        ctx.lineTo(136, 35);
        ctx.lineTo(200, 35);
        ctx.lineTo(240, 60);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(294, 78, 18, 5);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(24, 70, 18, 6);
      },
    },
  ];

  let selected = cars[0];
  let revBounce = 0;

  // Layout
  document.body.style.cssText =
    "margin:0;display:flex;height:100vh;font-family:sans-serif;background:#18181b;color:#fff;";

  const sidebar = document.createElement("div");
  sidebar.style.cssText =
    "width:210px;padding:18px;background:#27272a;display:flex;flex-direction:column;gap:8px;border-right:1px solid #3f3f46;";

  const title = document.createElement("div");
  title.textContent = "CARS";
  title.style.cssText =
    "font-size:13px;font-weight:bold;letter-spacing:1px;color:#a1a1aa;margin-bottom:4px;";
  sidebar.appendChild(title);

  const stage = document.createElement("div");
  stage.style.cssText =
    "flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;";

  const label = document.createElement("div");
  label.textContent = selected.name;
  label.style.cssText = "font-size:20px;font-weight:bold;";

  const canvas = document.createElement("canvas");
  canvas.width = 460;
  canvas.height = 240;

  stage.append(label, canvas);
  document.body.append(sidebar, stage);

  const buttons = [];
  cars.forEach((car) => {
    const btn = document.createElement("button");
    btn.textContent = car.name;
    btn.style.cssText =
      "padding:10px 12px;text-align:left;border:1px solid #3f3f46;border-radius:6px;background:#18181b;color:#fff;cursor:pointer;font-size:14px;";

    btn.onclick = () => {
      selected = car;
      label.textContent = car.name;
      revBounce = 1;
      playCarAudio(car);
      updateActive();
    };

    buttons.push({ btn, car });
    sidebar.appendChild(btn);
  });

  function updateActive() {
    buttons.forEach(({ btn, car }) => {
      const isActive = car === selected;
      btn.style.background = isActive ? "#3f3f46" : "#18181b";
      btn.style.borderColor = isActive ? "#f4f4f5" : "#3f3f46";
    });
  }
  updateActive();

  // Render Loop
  const ctx = canvas.getContext("2d");
  function draw(t) {
    const idle = Math.sin(t * 0.025) * (0.5 + revBounce * 2.2);
    if (revBounce > 0) revBounce = Math.max(0, revBounce - 0.03);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Road line
    ctx.fillStyle = "#3f3f46";
    ctx.fillRect(30, 188, 400, 4);

    ctx.save();
    ctx.translate(60, 82 + idle);

    selected.draw(ctx);

    [76, 256].forEach((wx) => {
      ctx.fillStyle = "#09090b";
      ctx.beginPath();
      ctx.arc(wx, 102, 23, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#d4d4d8";
      ctx.beginPath();
      ctx.arc(wx, 102, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#3f3f46";
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.moveTo(wx, 102);
        ctx.lineTo(wx + Math.cos(a) * 12, 102 + Math.sin(a) * 12);
        ctx.stroke();
      }

      ctx.fillStyle = "#18181b";
      ctx.beginPath();
      ctx.arc(wx, 102, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();