// HTML5 Canvas მოლეკულური და აგრეგატული მდგომარეობის სიმულატორი
class ParticleSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.temperature = 25; // °C
    this.particles = [];
    this.particleCount = 55;
    this.isRunning = true;
    this.showVectors = false;
    this.showBonds = true;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initParticles();
    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width || 600;
    this.height = this.canvas.height = 360;
  }

  initParticles() {
    this.particles = [];
    const cols = 10;
    const rows = Math.ceil(this.particleCount / cols);
    const spacingX = 35;
    const spacingY = 32;
    const startX = (this.width - cols * spacingX) / 2;
    const startY = this.height - rows * spacingY - 40;

    for (let i = 0; i < this.particleCount; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      
      // Hexagonal offset for solid lattice
      const offsetX = (row % 2 === 1) ? spacingX * 0.5 : 0;
      const latticeX = startX + col * spacingX + offsetX;
      const latticeY = startY + row * spacingY;

      this.particles.push({
        id: i,
        x: latticeX + (Math.random() - 0.5) * 5,
        y: latticeY + (Math.random() - 0.5) * 5,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        latticeX: latticeX,
        latticeY: latticeY,
        angle: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.05,
        radius: 12,
        mass: 1
      });
    }
  }

  setTemperature(temp) {
    this.temperature = Math.max(-30, Math.min(130, temp));
    this.updateStateUI();
  }

  getState() {
    if (this.temperature < 0) return "solid";
    if (this.temperature < 100) return "liquid";
    return "gas";
  }

  updateStateUI() {
    const state = this.getState();
    const tempDisplay = document.getElementById("current-temp-val");
    const stateBadge = document.getElementById("current-state-badge");
    const stateDesc = document.getElementById("state-description");
    const kineticBar = document.getElementById("kinetic-energy-bar");

    if (tempDisplay) {
      tempDisplay.innerHTML = `${this.temperature} <span class="unit">°C</span>`;
    }

    if (kineticBar) {
      const energyPercent = Math.min(100, Math.max(5, ((this.temperature + 30) / 160) * 100));
      kineticBar.style.width = `${energyPercent}%`;
      if (this.temperature < 0) {
        kineticBar.style.backgroundColor = '#38bdf8';
      } else if (this.temperature < 100) {
        kineticBar.style.backgroundColor = '#10b981';
      } else {
        kineticBar.style.backgroundColor = '#ef4444';
      }
    }

    if (stateBadge && stateDesc) {
      if (state === "solid") {
        stateBadge.className = "badge badge-solid";
        stateBadge.innerHTML = "❄️ მყარი (ყინული)";
        stateDesc.innerHTML = "<strong>მყარი მდგომარეობა (T < 0°C):</strong> მოლეკულები განლაგებულია მკაცრ კრისტალურ მესერში. მოლეკულათაშორისი მიზიდვის ძალები ძლიერია. ნაწილაკები მხოლოდ ირხევიან წონასწორობის მდებარეობის ირგვლივ. წყლის ყინული ინარჩუნებს როგორც ფორმას, ასევე მოცულობას.";
      } else if (state === "liquid") {
        stateBadge.className = "badge badge-liquid";
        stateBadge.innerHTML = "💧 თხევადი (წყალი)";
        stateDesc.innerHTML = "<strong>თხევადი მდგომარეობა (0°C ≤ T < 100°C):</strong> სითბური ენერგიის მატებასთან ერთად კრისტალური მესერი ირღვევა. მოლეკულები თავისუფლად სრიალებენ და გადაადგილდებიან ერთმანეთის მიმართ. სითხე ინარჩუნებს მოცულობას, მაგრამ იღებს ჭურჭლის ფორმას.";
      } else {
        stateBadge.className = "badge badge-gas";
        stateBadge.innerHTML = "💨 აირადი (ორთქლი)";
        stateDesc.innerHTML = "<strong>აირადი მდგომარეობა (T ≥ 100°C):</strong> დუღილის ტემპერატურაზე მოლეკულების კინეტიკური ენერგია აღემატება მიზიდულობის ძალებს (წყალბადური ბმები ირღვევა). მოლეკულები დიდი სიჩქარით ქაოტურად მოძრაობენ და ავსებენ მთელ ხელმისაწვდომ სივრცეს.";
      }
    }
  }

  updatePhysics() {
    const state = this.getState();
    const speedFactor = Math.max(0.1, (this.temperature + 35) / 45);
    const boxBottom = this.height - 20;
    const boxTop = 20;
    const boxLeft = 20;
    const boxRight = this.width - 20;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      if (state === "solid") {
        // Crystalline lattice attraction with thermal vibration
        const dx = p.latticeX - p.x;
        const dy = p.latticeY - p.y;
        p.vx += dx * 0.15;
        p.vy += dy * 0.15;
        p.vx *= 0.65;
        p.vy *= 0.65;

        // Small vibration proportional to Kelvin temp
        const vib = Math.max(0.2, (this.temperature + 30) * 0.04);
        p.x += p.vx + (Math.random() - 0.5) * vib;
        p.y += p.vy + (Math.random() - 0.5) * vib;
        p.angle += (Math.random() - 0.5) * 0.05;

      } else if (state === "liquid") {
        // Gravity pulls particles down, thermal motion pushes around
        p.vy += 0.18; // gravity
        p.vx += (Math.random() - 0.5) * 0.3 * speedFactor;
        p.vy += (Math.random() - 0.5) * 0.2 * speedFactor;

        p.vx *= 0.94;
        p.vy *= 0.94;

        p.x += p.vx * speedFactor * 0.8;
        p.y += p.vy * speedFactor * 0.8;
        p.angle += p.vRot * speedFactor;

        // Fluid bottom containment
        const liquidLevel = this.height * 0.45;
        if (p.y < liquidLevel) {
          p.vy += 0.3; // surface tension pulls back
        }

      } else {
        // Gas: high velocity, no gravity, fills whole box
        p.vx += (Math.random() - 0.5) * 0.4 * speedFactor;
        p.vy += (Math.random() - 0.5) * 0.4 * speedFactor;

        const maxSpeed = 3.5 * speedFactor;
        const currentSpeed = Math.hypot(p.vx, p.vy);
        if (currentSpeed > maxSpeed) {
          p.vx = (p.vx / currentSpeed) * maxSpeed;
          p.vy = (p.vy / currentSpeed) * maxSpeed;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.angle += (p.vx + p.vy) * 0.05;
      }

      // Boundary collisions with padding
      if (p.x < boxLeft + p.radius) {
        p.x = boxLeft + p.radius;
        p.vx = Math.abs(p.vx) * (state === "gas" ? 0.95 : 0.4);
      } else if (p.x > boxRight - p.radius) {
        p.x = boxRight - p.radius;
        p.vx = -Math.abs(p.vx) * (state === "gas" ? 0.95 : 0.4);
      }

      if (p.y > boxBottom - p.radius) {
        p.y = boxBottom - p.radius;
        p.vy = -Math.abs(p.vy) * (state === "gas" ? 0.95 : 0.3);
      } else if (p.y < boxTop + p.radius) {
        p.y = boxTop + p.radius;
        p.vy = Math.abs(p.vy) * (state === "gas" ? 0.95 : 0.3);
      }

      // Inter-particle collision in liquid / gas
      if (state !== "solid") {
        for (let j = i + 1; j < this.particles.length; j++) {
          const p2 = this.particles[j];
          const distDx = p2.x - p.x;
          const distDy = p2.y - p.y;
          const dist = Math.hypot(distDx, distDy);
          const minDist = p.radius + p2.radius + 2;

          if (dist < minDist && dist > 0) {
            const overlap = 0.5 * (minDist - dist);
            const nx = distDx / dist;
            const ny = distDy / dist;

            p.x -= nx * overlap;
            p.y -= ny * overlap;
            p2.x += nx * overlap;
            p2.y += ny * overlap;

            // Elastic bounce
            const kx = p.vx - p2.vx;
            const ky = p.vy - p2.vy;
            const pComponent = 2 * (nx * kx + ny * ky) / (p.mass + p2.mass);
            p.vx -= pComponent * p2.mass * nx * 0.8;
            p.vy -= pComponent * p2.mass * ny * 0.8;
            p2.vx += pComponent * p.mass * nx * 0.8;
            p2.vy += pComponent * p.mass * ny * 0.8;
          }
        }
      }
    }
  }

  drawWaterMolecule(p) {
    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate(p.angle);

    // Hydrogen atoms (White/Light Blue)
    const hDist = 8;
    const hAngle = 104.5 * (Math.PI / 180) / 2; // H-O-H bond angle

    const h1x = Math.sin(hAngle) * hDist;
    const h1y = -Math.cos(hAngle) * hDist;
    const h2x = -Math.sin(hAngle) * hDist;
    const h2y = -Math.cos(hAngle) * hDist;

    // Chemical bonds
    this.ctx.beginPath();
    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    this.ctx.lineWidth = 2.5;
    this.ctx.moveTo(0, 0);
    this.ctx.lineTo(h1x, h1y);
    this.ctx.moveTo(0, 0);
    this.ctx.lineTo(h2x, h2y);
    this.ctx.stroke();

    // Hydrogen 1
    this.ctx.beginPath();
    this.ctx.arc(h1x, h1y, 4.5, 0, Math.PI * 2);
    this.ctx.fillStyle = "#f8fafc";
    this.ctx.shadowColor = "rgba(255,255,255,0.6)";
    this.ctx.shadowBlur = 4;
    this.ctx.fill();

    // Hydrogen 2
    this.ctx.beginPath();
    this.ctx.arc(h2x, h2y, 4.5, 0, Math.PI * 2);
    this.ctx.fillStyle = "#f8fafc";
    this.ctx.fill();

    // Oxygen atom (Red / Coral)
    this.ctx.beginPath();
    this.ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
    const grad = this.ctx.createRadialGradient(-2, -2, 1, 0, 0, 8);
    grad.addColorStop(0, "#ff6b6b");
    grad.addColorStop(1, "#dc2626");
    this.ctx.fillStyle = grad;
    this.ctx.shadowColor = "rgba(220, 38, 38, 0.5)";
    this.ctx.shadowBlur = 6;
    this.ctx.fill();

    this.ctx.restore();

    // Velocity vector (optional)
    if (this.showVectors) {
      this.ctx.beginPath();
      this.ctx.moveTo(p.x, p.y);
      this.ctx.lineTo(p.x + p.vx * 8, p.y + p.vy * 8);
      this.ctx.strokeStyle = "#38bdf8";
      this.ctx.lineWidth = 1.5;
      this.ctx.stroke();
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Background container styling
    const state = this.getState();
    let bgGrad = this.ctx.createLinearGradient(0, 0, 0, this.height);
    if (state === "solid") {
      bgGrad.addColorStop(0, "#082f49");
      bgGrad.addColorStop(1, "#0369a1");
    } else if (state === "liquid") {
      bgGrad.addColorStop(0, "#0f172a");
      bgGrad.addColorStop(1, "#0284c7");
    } else {
      bgGrad.addColorStop(0, "#1e1b4b");
      bgGrad.addColorStop(1, "#7f1d1d");
    }

    this.ctx.fillStyle = bgGrad;
    this.ctx.roundRect(10, 10, this.width - 20, this.height - 20, 16);
    this.ctx.fill();

    // Glass reflection effect & border
    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    this.ctx.lineWidth = 2;
    this.ctx.roundRect(10, 10, this.width - 20, this.height - 20, 16);
    this.ctx.stroke();

    // Hydrogen bonds (dashed lines in solid / liquid when close)
    if (this.showBonds && (state === "solid" || state === "liquid")) {
      this.ctx.beginPath();
      this.ctx.setLineDash([3, 4]);
      this.ctx.strokeStyle = state === "solid" ? "rgba(56, 189, 248, 0.5)" : "rgba(147, 197, 253, 0.25)";
      this.ctx.lineWidth = 1.5;

      const maxBondDist = state === "solid" ? 42 : 32;
      for (let i = 0; i < this.particles.length; i++) {
        for (let j = i + 1; j < this.particles.length; j++) {
          const p1 = this.particles[i];
          const p2 = this.particles[j];
          const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (d < maxBondDist) {
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
          }
        }
      }
      this.ctx.stroke();
      this.ctx.setLineDash([]); // Reset
    }

    // Boiling bubble effect when T >= 100
    if (this.temperature >= 100) {
      const bubbleCount = Math.floor((this.temperature - 95) * 1.2);
      this.ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      for (let b = 0; b < bubbleCount; b++) {
        const bx = 30 + Math.random() * (this.width - 60);
        const by = 30 + Math.random() * (this.height - 60);
        const br = 3 + Math.random() * 6;
        this.ctx.beginPath();
        this.ctx.arc(bx, by, br, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }

    // Draw all molecules
    for (let i = 0; i < this.particles.length; i++) {
      this.drawWaterMolecule(this.particles[i]);
    }
  }

  animate() {
    if (this.isRunning) {
      this.updatePhysics();
      this.draw();
    }
    requestAnimationFrame(() => this.animate());
  }
}
