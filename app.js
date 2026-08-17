// ძირითადი აპლიკაციის ინიციალიზაცია და მართვა
let particleSim = null;
let labSim = null;
let quizApp = null;

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Sub-modules
  initNavigation();
  initParticleSimulator();
  renderSubstancesCatalog();
  renderPhenomenaCards();
  initLabSimulator();
  initQuiz();
});

// ნავიგაცია და ტაბების გადართვა
function initNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.tab;

      navBtns.forEach(b => b.classList.remove("active"));
      tabPanes.forEach(pane => pane.classList.remove("active"));

      btn.classList.add("active");
      const activePane = document.getElementById(targetTab);
      if (activePane) {
        activePane.classList.add("active");
      }

      // Re-trigger canvas resize if needed
      if (targetTab === "tab-matter" && particleSim) {
        particleSim.resize();
      }
    });
  });
}

// 1. მოლეკულური სიმულატორის ინიციალიზაცია
function initParticleSimulator() {
  particleSim = new ParticleSimulator("matter-canvas");
  particleSim.updateStateUI();

  const tempSlider = document.getElementById("temp-slider");
  if (tempSlider) {
    tempSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      particleSim.setTemperature(val);
    });
  }

  // Quick preset buttons
  document.querySelectorAll(".temp-preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const temp = parseInt(btn.dataset.temp, 10);
      if (tempSlider) tempSlider.value = temp;
      particleSim.setTemperature(temp);
    });
  });
}

// 2. ნივთიერებების კატალოგის გენერირება
function renderSubstancesCatalog(filter = "all", searchQuery = "") {
  const container = document.getElementById("substances-grid");
  if (!container) return;

  const filtered = substancesData.filter(item => {
    const matchesFilter = (filter === "all") ||
      (filter === "simple" && item.category.includes("მარტივი")) ||
      (filter === "compound" && item.category.includes("რთული")) ||
      (filter === "organic" && item.category.includes("ორგანული"));

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      item.name.toLowerCase().includes(query) ||
      item.formula.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="no-results">ნივთიერება ვერ მოიძებნა. სცადეთ სხვა საძიებო სიტყვა.</div>`;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="substance-card" style="border-top: 4px solid ${item.themeColor}">
      <div class="substance-header">
        <div class="substance-title-group">
          <span class="substance-icon">${item.visualIcon}</span>
          <div>
            <h3 class="substance-name">${item.name}</h3>
            <span class="substance-formula">${item.formula}</span>
          </div>
        </div>
        <span class="substance-badge">${item.badge}</span>
      </div>

      <p class="substance-desc">${item.desc}</p>

      <div class="props-block">
        <div class="props-title">🔍 ძირითადი ფიზიკური თვისებები:</div>
        <ul class="props-list">
          <li><strong>მდგომარეობა:</strong> ${item.state}</li>
          <li><strong>ფერი:</strong> ${item.color}</li>
          <li><strong>სუნი & გემო:</strong> ${item.odor}, ${item.taste}</li>
          <li><strong>დნობა / დუღილი:</strong> ${item.meltPoint} / ${item.boilPoint}</li>
          <li><strong>ხსნადობა:</strong> ${item.solubility}</li>
        </ul>
      </div>

      <div class="props-block">
        <div class="props-title">🧪 ქიმიური თვისებები:</div>
        <ul class="props-list chemical">
          ${item.chemicalProps.map(cp => `<li>${cp}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
}

// კატალოგის ფილტრების ივენთები
function setupCatalogEvents() {
  const filterBtns = document.querySelectorAll(".filter-tag");
  const searchInput = document.getElementById("substance-search");

  let currentFilter = "all";
  let currentSearch = "";

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderSubstancesCatalog(currentFilter, currentSearch);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderSubstancesCatalog(currentFilter, currentSearch);
    });
  }
}

// 4. რეაქციის 5 მთავარი მოვლენის ბარათები
function renderPhenomenaCards() {
  const container = document.getElementById("phenomena-cards-container");
  if (!container) return;

  container.innerHTML = reactionPhenomenaData.map((item, index) => `
    <div class="phenomenon-card" style="--accent-color: ${item.color}">
      <div class="phenomenon-header">
        <div class="phenomenon-icon-box" style="background: ${item.color}22; color: ${item.color}">
          ${item.icon}
        </div>
        <div>
          <h3 class="phenomenon-title">${item.title}</h3>
          <span class="phenomenon-summary">${item.summary}</span>
        </div>
      </div>

      <p class="phenomenon-desc">${item.description}</p>

      <div class="phenomenon-example-box">
        <div class="example-title-badge">მაგალითი: ${item.exampleTitle}</div>
        <div class="example-equation"><code>${item.exampleEquation}</code></div>
        <p class="example-text">${item.exampleExplanation}</p>
      </div>
    </div>
  `).join('');
}

// 5. ვირტუალური ლაბორატორიის გაშვება
function initLabSimulator() {
  labSim = new LabSimulator();
  setupCatalogEvents();
}

function handleLabSelect(element, id, category) {
  if (labSim) {
    labSim.selectItem(id, category);
  }
}

function handleLabClear() {
  if (labSim) {
    labSim.clearLab();
  }
}

// 6. ქვიზის ინიციალიზაცია
function initQuiz() {
  quizApp = new QuizManager();
  quizApp.init();
}
