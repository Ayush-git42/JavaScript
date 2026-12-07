// car-picker.js
// Save as `car-picker.js` and link in HTML with `<script src="car-picker.js"></script>`.
// Place `gtr.mp3`, `porsche.mp3`, `bmw.mp3`, `mustang.mp3`, `r8.mp3` in the same folder for real audio.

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
      audioFile: "gtr.mp3",
      fallbackHz: 70,
      draw(ctx) {
        // Boxy muscular coupe + tall rear GT-R wing + signature round tail light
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
        ctx.lineTo(132, 32); // steep windshield
        ctx.lineTo(205, 32); // flat roof
        ctx.lineTo(242, 64);
        ctx.lineTo(312, 70); // long muscular hood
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
      audioFile: "porsche.mp3",
      fallbackHz: 95,
      draw(ctx) {
        // Sloping teardrop fastback roofline + low nose + ducktail
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.moveTo(22, 102);
        ctx.quadraticCurveTo(20, 74, 46, 66); // rounded rear fender
        ctx.quadraticCurveTo(115, 24, 178, 30); // iconic 911 sloping roof
        ctx.lineTo(232, 62);
        ctx.quadraticCurveTo(295, 65, 316, 86); // low sloped Porsche hood
        ctx.quadraticCurveTo(320, 98, 310, 102);
        ctx.closePath();
        ctx.fill();

        // Teardrop Side Window
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(86, 62);
        ctx.quadraticCurveTo(132, 32, 175, 35);
        ctx.lineTo(222, 62);
        ctx.closePath();
        ctx.fill();

        // Rear light bar & Oval Porsche Headlight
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
      audioFile: "bmw.mp3",
      fallbackHz: 82,
      draw(ctx) {
        // 3-box sports sedan profile + Hofmeister kink window + M stripes
        ctx.fillStyle = "#2563eb";
        ctx.beginPath();
        ctx.moveTo(24, 102);
        ctx.lineTo(26, 66);
        ctx.lineTo(76, 64); // trunk deck
        ctx.lineTo(104, 32); // C-pillar
        ctx.lineTo(196, 32); // sedan roof
        ctx.lineTo(232, 64);
        ctx.lineTo(312, 68); // long hood
        ctx.lineTo(316, 102);
        ctx.closePath();
        ctx.fill();

        // Sedan Windows with Hofmeister kink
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

        // M-Sport 3-color side stripe
        ["#38bdf8", "#1d4ed8", "#ef4444"].forEach((stripe, i) => {
          ctx.fillStyle = stripe;
          ctx.fillRect(118 + i * 5, 76, 4, 16);
        });

        // Angel-eye headlight & L-shaped taillight
        ctx.fillStyle = "#fef08a";
        ctx.fillRect(298, 72, 16, 7);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(26, 70, 14, 8);
      },
    },
    {
      id: "mustang",
      name: "Mustang GT",
      audioFile: "mustang.mp3",
      fallbackHz: 50,
      draw(ctx) {
        // Long muscle-car hood + fastback rear + shark nose + tri-bar lights
        ctx.fillStyle = "#dc2626";
        ctx.beginPath();
        ctx.moveTo(22, 102);
        ctx.lineTo(26, 66);
        ctx.lineTo(116, 32); // fastback slope
        ctx.lineTo(186, 32);
        ctx.lineTo(218, 62);
        ctx.lineTo(318, 66); // extra long muscle hood
        ctx.lineTo(312, 102); // forward-angled shark nose
        ctx.closePath();
        ctx.fill();

        // Black racing stripe along hood/roof & side scoop
        ctx.fillStyle = "#18181b";
        ctx.fillRect(225, 62, 88, 4);
        ctx.beginPath();
        ctx.moveTo(118, 76);
        ctx.lineTo(148, 76);
        ctx.lineTo(142, 92);
        ctx.lineTo(118, 92);
        ctx.closePath();
        ctx.fill();

        // Fastback Window
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(78, 61);
        ctx.lineTo(120, 37);
        ctx.lineTo(182, 37);
        ctx.lineTo(210, 61);
        ctx.closePath();
        ctx.fill();

        // Tri-bar Mustang taillights & aggressive headlight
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
      audioFile: "r8.mp3",
      fallbackHz: 110,
      draw(ctx) {
        // Cab-forward mid-engine supercar + signature Carbon Sideblade
        ctx.fillStyle = "#f4f4f5";
        ctx.beginPath();
        ctx.moveTo(22, 102);
        ctx.lineTo(24, 66);
        ctx.lineTo(92, 60); // mid-engine rear deck
        ctx.lineTo(132, 30); // cab-forward roof
        ctx.lineTo(205, 30);
        ctx.lineTo(252, 62); // short supercar nose
        ctx.lineTo(316, 78);
        ctx.lineTo(316, 102);
        ctx.closePath();
        ctx.fill();

        // Signature Audi R8 Carbon Sideblade behind door
        ctx.fillStyle = "#18181b";
        ctx.beginPath();
        ctx.moveTo(112, 60);
        ctx.lineTo(136, 60);
        ctx.lineTo(126, 98);
        ctx.lineTo(102, 98);
        ctx.closePath();
        ctx.fill();

        // Supercar Canopy Window
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(114, 58);
        ctx.lineTo(136, 35);
        ctx.lineTo(200, 35);
        ctx.lineTo(240, 60);
        ctx.closePath();
        ctx.fill();

        // Sleek LED headlights & rear grille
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

    // Draw selected brand's custom body silhouette
    selected.draw(ctx);

    // Draw Wheels & Brake Calipers
    [76, 256].forEach((wx) => {
      // Tire
      ctx.fillStyle = "#09090b";
      ctx.beginPath();
      ctx.arc(wx, 102, 23, 0, Math.PI * 2);
      ctx.fill();

      // Alloy Rim
      ctx.fillStyle = "#d4d4d8";
      ctx.beginPath();
      ctx.arc(wx, 102, 13, 0, Math.PI * 2);
      ctx.fill();

      // Spokes
      ctx.strokeStyle = "#3f3f46";
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.moveTo(wx, 102);
        ctx.lineTo(wx + Math.cos(a) * 12, 102 + Math.sin(a) * 12);
        ctx.stroke();
      }

      // Center Cap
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