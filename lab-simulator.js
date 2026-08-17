// ვირტუალური ინტერაქტიული ქიმიური ლაბორატორია
class LabSimulator {
  constructor() {
    this.selectedItem1 = null;
    this.selectedItem2 = null;
    this.activeAction = null; // 'heat', 'cool', 'stir'
    this.isReacting = false;
    this.animationTimer = null;
    this.particles = [];
    this.canvas = document.getElementById("lab-canvas");
    this.ctx = this.canvas ? this.canvas.getContext("2d") : null;

    this.reactionsDatabase = [
      {
        id: "soda_vinegar",
        matches: ["baking_soda", "vinegar"],
        title: "სოდა + ძმარი (აირის გამოყოფა)",
        type: "chemical",
        typeGeorgian: "ქიმიური მოვლენა (რეაქცია)",
        signs: ["🫧 აირის ინტენსიური გამოყოფა (CO₂↑)", "❄️ სუსტი ენდოთერმული გაგრილება"],
        equation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑",
        explanation: "ნატრიუმის ჰიდროკარბონატი (სოდა) რეაქციაში შედის ძმარმჟავასთან. რეაქციის შედეგად წარმოიქმნება ნატრიუმის აცეტატი, წყალი და დიდი რაოდენობით ნახშირორჟანგი (CO₂), რომელიც მძაფრი ქაფითა და ბუშტუკებით გამოიყოფა ჭურჭლიდან.",
        effect: "effervescence",
        flaskColor: "rgba(240, 249, 255, 0.8)",
        bubbleColor: "#38bdf8",
        bubbleIntensity: 45
      },
      {
        id: "water_heat",
        matches: ["water", "action_heat"],
        title: "წყლის გახურება და დუღილი",
        type: "physical",
        typeGeorgian: "ფიზიკური მოვლენა (აგრეგატული გარდაქმნა)",
        signs: ["💨 ორთქლის გამოყოფა", "🫧 დუღილის ბუშტუკები 100°C-ზე"],
        equation: "H₂O (სითხე) + Q → H₂O (ორთქლი)",
        explanation: "100 °C ტემპერატურაზე წყალი ინტენსიურად დუღს. სითხის მთელ მოცულობაში წარმოიქმნება წყლის ორთქლის ბუშტები, რომლებიც ზედაპირზე სკდება. ნივთიერების მოლეკულური შედგენილობა (H₂O) არ იცვლება, იცვლება მხოლოდ მისი აგრეგატული მდგომარეობა (თხევადიდან აირადში).",
        effect: "boiling",
        flaskColor: "rgba(56, 189, 248, 0.35)",
        bubbleColor: "#e0f2fe",
        bubbleIntensity: 30
      },
      {
        id: "water_cool",
        matches: ["water", "action_cool"],
        title: "წყლის გაციება და გაყინვა",
        type: "physical",
        typeGeorgian: "ფიზიკური მოვლენა (კრისტალიზაცია)",
        signs: ["❄️ ყინულის კრისტალების წარმოქმნა (0°C-ზე)"],
        equation: "H₂O (სითხე) - Q → H₂O (ყინული)",
        explanation: "0 °C-ზე წყლის მოლეკულები კარგავენ კინეტიკურ ენერგიას და ლაგდებიან მყარ კრისტალურ მესერში. ეს არის წმინდა ფიზიკური მოვლენა, რომლის დროსაც ახალი ქიმიური ნაერთი არ წარმოიქმნება.",
        effect: "freezing",
        flaskColor: "rgba(186, 230, 253, 0.7)",
        bubbleIntensity: 0
      },
      {
        id: "water_salt",
        matches: ["water", "salt"],
        title: "მარილის წყალში გახსნა",
        type: "physical",
        typeGeorgian: "ფიზიკურ-ქიმიური მოვლენა (გახსნა და დისოციაცია)",
        signs: ["✨ გამჭვირვალე ერთგვაროვანი ხსნარი"],
        equation: "NaCl (მყარი) + H₂O → Na⁺(ხსნ) + Cl⁻(ხსნ)",
        explanation: "წყლის პოლარული მოლეკულები გარს ერტყმიან NaCl-ის კრისტალურ მესერს და შლიან მას ცალკეულ იონებად (ჰიდრატაცია). მარილი უჩინარდება სითხეში და მიიღება ერთგვაროვანი უფერო ხსნარი. წყლის აორთქლებისას მარილის კრისტალები კვლავ უცვლელად გამოიყოფა.",
        effect: "dissolving",
        flaskColor: "rgba(224, 242, 254, 0.45)",
        bubbleIntensity: 3
      },
      {
        id: "sugar_heat",
        matches: ["sugar", "action_heat"],
        title: "შაქრის თერმული დაშლა და კარამელიზაცია",
        type: "chemical",
        typeGeorgian: "ქიმიური მოვლენა (თერმული დაშლა)",
        signs: ["🎨 ფერის ცვლილება (თეთრიდან ყავისფერ-შავში)", "👃 დამახასიათებელი სუნი", "💨 ორთქლის გამოყოფა"],
        equation: "C₁₂H₂₂O₁₁ + გაცხელება → 12C (ნახშირბადი) + 11H₂O↑",
        explanation: "შაქრის (საქაროზას) ძლიერი გაცხელებისას მოლეკულები იშლება. წყალი ორთქლდება, ხოლო ჭურჭელში რჩება შავი ფოროვანი ნახშირბადი. წარმოიქმნა სრულიად ახალი ნივთიერებები, რაც ქიმიური რეაქციის უტყუარი ნიშანია.",
        effect: "caramelization",
        flaskColor: "rgba(120, 53, 15, 0.85)",
        bubbleColor: "#fde68a",
        bubbleIntensity: 12
      },
      {
        id: "iron_water_air",
        matches: ["iron", "water"],
        title: "რკინის დაჟანგვა (კოროზია)",
        type: "chemical",
        typeGeorgian: "ქიმიური მოვლენა (დაჟანგვა)",
        signs: ["🎨 ფერის ცვლილება (ვერცხლისფრიდან წითელ-ყავისფერში)", "🧱 ახალი ფხვიერი ნაერთის წარმოქმნა"],
        equation: "4Fe + 3O₂ + 6H₂O → 4Fe(OH)₃ → 2Fe₂O₃·3H₂O (ჟანგი)",
        explanation: "რკინა წყლისა და ჰაერში არსებული ჟანგბადის ერთობლივი მოქმედებით იჟანგება. მყარი და მბზინვარე ლითონი გარდაიქმნება მყიფე, ყავისფერ ჟანგად. პროცესი შეუქცევადია ჩვეულებრივ პირობებში.",
        effect: "rusting",
        flaskColor: "rgba(180, 83, 9, 0.7)",
        bubbleIntensity: 2
      },
      {
        id: "co2_water",
        matches: ["co2", "water"],
        title: "ნახშირორჟანგის წყალში გახსნა (გაზირება)",
        type: "chemical",
        typeGeorgian: "შექცევადი ქიმიური მოვლენა (მჟავას წარმოქმნა)",
        signs: ["🫧 მცირე ბუშტუკების წარმოქმნა", "🍋 სუსტად მჟავე გემოს გაჩენა"],
        equation: "CO₂ + H₂O ⇄ H₂CO₃ (ნახშირმჟავა)",
        explanation: "ნახშირორჟანგის წყალში გახსნისას წარმოიქმნება სუსტი და არამდგრადი ნახშირმჟავა (H₂CO₃), რომელსაც გაზიან სასმელებში ვხვდებით. წნევის მოხსნისას ან გათბობისას ის კვლავ ადვილად იშლება წყლად და CO₂ აირად.",
        effect: "carbonation",
        flaskColor: "rgba(224, 231, 255, 0.4)",
        bubbleColor: "#cbd5e1",
        bubbleIntensity: 20
      },
      {
        id: "oxygen_heat",
        matches: ["oxygen", "action_heat"],
        title: "წვის პროცესის გაძლიერება ჟანგბადში",
        type: "chemical",
        typeGeorgian: "ქიმიური მოვლენა (სწრაფი დაჟანგვა / წვა)",
        signs: ["🔥 კაშკაშა ალი და სინათლის გამოყოფა", "🌡️ მაღალი სითბოს გამოყოფა (ეგზოთერმული)"],
        equation: "საწვავი + O₂ → CO₂ + H₂O + Q (სითბო/სინათლე)",
        explanation: "ჟანგბადი წარმოადგენს წვის უმთავრეს ხელშემწყობს. ჟანგბადით გამდიდრებულ გარემოში მბჟუტავი ნაპერწკალიც კი მყისიერად კაშკაშა ალით აინთება და გამოყოფს უხვ სითბურ ენერგიას.",
        effect: "fire",
        flaskColor: "rgba(239, 68, 68, 0.7)",
        bubbleIntensity: 0
      }
    ];

    this.initCanvas();
  }

  initCanvas() {
    if (!this.canvas) return;
    this.canvas.width = 300;
    this.canvas.height = 320;
    this.loop();
  }

  selectItem(id, category) {
    if (category === 'action') {
      this.activeAction = (this.activeAction === id) ? null : id;
    } else {
      if (this.selectedItem1 === id) {
        this.selectedItem1 = null;
      } else if (this.selectedItem2 === id) {
        this.selectedItem2 = null;
      } else if (!this.selectedItem1) {
        this.selectedItem1 = id;
      } else if (!this.selectedItem2) {
        this.selectedItem2 = id;
      } else {
        // Replace second
        this.selectedItem2 = id;
      }
    }
    this.updateUI();
  }

  clearLab() {
    this.selectedItem1 = null;
    this.selectedItem2 = null;
    this.activeAction = null;
    this.particles = [];
    this.updateUI();
  }

  findCurrentReaction() {
    const selected = [];
    if (this.selectedItem1) selected.push(this.selectedItem1);
    if (this.selectedItem2) selected.push(this.selectedItem2);
    if (this.activeAction) selected.push(this.activeAction);

    if (selected.length === 0) return null;

    for (const reaction of this.reactionsDatabase) {
      const matchCount = reaction.matches.filter(m => selected.includes(m)).length;
      if (matchCount === reaction.matches.length && selected.length === reaction.matches.length) {
        return reaction;
      }
    }
    return null;
  }

  updateUI() {
    // Update button states
    document.querySelectorAll(".lab-item-btn").forEach(btn => {
      const id = btn.dataset.id;
      const isSelected = (this.selectedItem1 === id || this.selectedItem2 === id || this.activeAction === id);
      btn.classList.toggle("active", isSelected);
    });

    const resultBox = document.getElementById("lab-reaction-result");
    const emptyPrompt = document.getElementById("lab-empty-prompt");
    const reaction = this.findCurrentReaction();

    if (!reaction) {
      if (resultBox) resultBox.style.display = "none";
      if (emptyPrompt) {
        emptyPrompt.style.display = "block";
        const selectedCount = (this.selectedItem1 ? 1 : 0) + (this.selectedItem2 ? 1 : 0) + (this.activeAction ? 1 : 0);
        if (selectedCount > 0) {
          emptyPrompt.innerHTML = `<div class="hint-text">არჩეულია ინგრედიენტები. შეარჩიეთ შესაბამისი მეორე რეაგენტი ან მოქმედება (გაცხელება 🔥 / გაციება ❄️) რეაქციის სანახავად!</div>`;
        } else {
          emptyPrompt.innerHTML = `<div class="hint-text">👈 აირჩიეთ ნივთიერებები მარცხენა პანელიდან (მაგ. <strong>სოდა + ძმარი</strong>, ან <strong>წყალი + გაცხელება</strong>).</div>`;
        }
      }
      return;
    }

    if (emptyPrompt) emptyPrompt.style.display = "none";
    if (resultBox) {
      resultBox.style.display = "block";
      const isChemical = reaction.type === "chemical";

      resultBox.innerHTML = `
        <div class="reaction-card ${reaction.type}">
          <div class="reaction-header">
            <span class="type-pill ${reaction.type}">${reaction.typeGeorgian}</span>
            <h3 class="reaction-title">${reaction.title}</h3>
          </div>
          
          <div class="reaction-equation-box">
            <code>${reaction.equation}</code>
          </div>

          <div class="reaction-signs-list">
            <strong>თანმხლები ნიშნები:</strong>
            <ul>
              ${reaction.signs.map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>

          <div class="reaction-explanation">
            <p>${reaction.explanation}</p>
          </div>
        </div>
      `;
    }

    this.triggerVisualEffects(reaction);
  }

  triggerVisualEffects(reaction) {
    this.particles = [];
    if (!reaction) return;

    // Create particles based on effect
    const count = reaction.bubbleIntensity || 15;
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: 100 + Math.random() * 100,
        y: 260 - Math.random() * 120,
        r: 2 + Math.random() * 6,
        vy: -(1 + Math.random() * 2.5),
        vx: (Math.random() - 0.5) * 1.2,
        color: reaction.bubbleColor || "rgba(255,255,255,0.7)",
        life: 1,
        maxLife: 60 + Math.random() * 40
      });
    }
  }

  loop() {
    if (this.ctx) {
      this.drawFlask();
    }
    requestAnimationFrame(() => this.loop());
  }

  drawFlask() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const reaction = this.findCurrentReaction();

    ctx.clearRect(0, 0, w, h);

    // Flask shape parameters
    const cx = w / 2;
    const neckTop = 45;
    const neckBottom = 110;
    const neckW = 44;
    const flaskBaseY = 270;
    const flaskBottomW = 160;

    // Draw Heat source if activeAction === 'action_heat'
    if (this.activeAction === 'action_heat') {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, flaskBaseY + 28, 22, 0, Math.PI, true);
      const flameGrad = ctx.createRadialGradient(cx, flaskBaseY + 20, 4, cx, flaskBaseY + 20, 24);
      flameGrad.addColorStop(0, "#fef08a");
      flameGrad.addColorStop(0.4, "#f97316");
      flameGrad.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = flameGrad;
      ctx.fill();
      ctx.restore();
    }

    // Flask Path
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - neckW / 2, neckTop);
    ctx.lineTo(cx - neckW / 2, neckBottom);
    ctx.bezierCurveTo(cx - flaskBottomW / 2, neckBottom + 60, cx - flaskBottomW / 2, flaskBaseY - 10, cx - flaskBottomW / 2 + 20, flaskBaseY);
    ctx.lineTo(cx + flaskBottomW / 2 - 20, flaskBaseY);
    ctx.bezierCurveTo(cx + flaskBottomW / 2, flaskBaseY - 10, cx + flaskBottomW / 2, neckBottom + 60, cx + neckW / 2, neckBottom);
    ctx.lineTo(cx + neckW / 2, neckTop);
    ctx.closePath();

    // Clip to flask for liquid fill
    ctx.save();
    ctx.clip();

    // Liquid fill color
    let liquidColor = "rgba(56, 189, 248, 0.2)";
    if (reaction && reaction.flaskColor) {
      liquidColor = reaction.flaskColor;
    } else if (this.selectedItem1 || this.selectedItem2) {
      liquidColor = "rgba(148, 163, 184, 0.3)";
    }

    const liquidTopY = 155;
    ctx.fillStyle = liquidColor;
    ctx.fillRect(cx - flaskBottomW, liquidTopY, flaskBottomW * 2, flaskBaseY - liquidTopY + 20);

    // Liquid meniscus
    ctx.beginPath();
    ctx.ellipse(cx, liquidTopY, 65, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.fill();

    // Draw active effect particles inside beaker
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < liquidTopY) {
        // Popping at surface or turning into steam
        if (reaction && (reaction.effect === "boiling" || reaction.effect === "effervescence")) {
          p.vy *= 1.2;
          p.r *= 0.98;
        } else {
          p.y = flaskBaseY - 5;
        }
      }
      if (p.y < neckTop - 20) {
        p.y = flaskBaseY - 5;
        p.x = cx + (Math.random() - 0.5) * 80;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.r), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    ctx.restore(); // Undo clip

    // Glass stroke and highlight
    ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Flask lip at the top
    ctx.beginPath();
    ctx.ellipse(cx, neckTop, neckW / 2 + 4, 5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Measurement marks on the side
    ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    ctx.lineWidth = 2;
    for (let my = 170; my <= 240; my += 22) {
      ctx.beginPath();
      ctx.moveTo(cx - 38, my);
      ctx.lineTo(cx - 24, my);
      ctx.stroke();
    }

    ctx.restore();
  }
}
