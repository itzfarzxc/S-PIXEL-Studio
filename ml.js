const ML_META_HEROES = [
  {
    name: "Fanny",
    role: "Assassin (Jungler)",
    counter: "Khufra, Franco, Saber, Minsitthar",
    build: "Tough Boots, Blade of the Heptaseas, Malefic Roar, Rose Gold Meteor, Sea Halberd, Immortality"
  },
  {
    name: "Hayabusa",
    role: "Assassin (Jungler)",
    counter: "Saber, Eudora, Kaja, Khufra",
    build: "Swift Boots, Hunter Strike, Blade of the Heptaseas, Malefic Roar, Endless Battle, Blade of Despair"
  },
  {
    name: "Zhuxin",
    role: "Mage (Mid Lane)",
    counter: "Ling, Lancelot, Helcurt, Natalia",
    build: "Demon Shoes, Clock of Destiny, Wishing Lantern, Glowing Wand, Ice Queen Wand, Winter Crown"
  },
  {
    name: "Gatotkaca",
    role: "Tank / Fighter (EXP / Roam)",
    counter: "Karrie, Lunox, Valir, X.Borg",
    build: "Tough Boots, Thunder Belt, Radiant Armor, Blade Armor, Dominance Ice, Immortality"
  },
  {
    name: "Granger",
    role: "Marksman (Gold Lane)",
    counter: "Hayabusa, Ling, Lolita, Chou",
    build: "Tough Boots, Hunter Strike, Sky Piercer, Malefic Roar, Blade of Despair, Rose Gold Meteor"
  }
];

const ML_BUILD_BRANCHES = [
  {
    branch: "Physical Burst & Penetration",
    items: "Blade of the Heptaseas, Hunter Strike, Malefic Roar, Blade of Despair",
    use: "Untuk Assassin dan Fighter agar bisa langsung mengeliminasi hero tipis (Mage/Marksman) dalam satu kombo."
  },
  {
    branch: "Attack Speed Trinity",
    items: "Corrosion Scythe, Demon Hunter Sword, Golden Staff",
    use: "Efektif dipakai Marksman/Fighter untuk menghancurkan Tank ber-HP tebal dengan serangan cepat."
  },
  {
    branch: "Magic Burst & Burn",
    items: "Wishing Lantern, Glowing Wand, Divine Glaive, Holy Crystal",
    use: "Memberikan damage sihir tinggi sekaligus efek bakar berbasis persentase HP musuh."
  },
  {
    branch: "Anti-Heal (Penahan Regen)",
    items: "Sea Halberd (Physical), Glowing Wand (Magic), Dominance Ice (Tank)",
    use: "Wajib dibeli saat melawan hero dengan lifesteal/shield deras seperti Estes, Uranus, Ruby, atau Alucard."
  },
  {
    branch: "Defense (Physical & Magic)",
    items: "Antique Cuirass, Blade Armor, Athena's Shield, Radiant Armor",
    use: "Menahan tipe serangan musuh yang paling sakit. Athena untuk burst magic, Radiant untuk magic berkelanjutan."
  }
];

function renderMLPage(container) {
  container.innerHTML = `
    <div class="card intro-card">
      <h2>Tentang Mobile Legends: Bang Bang</h2>
      <p>Mobile Legends adalah game MOBA 5v5 yang dikembangkan oleh Moonton (rilis 2016). Dua tim bertarung menghancurkan base lawan menggunakan hero dengan beragam role dan strategi item.</p>
    </div>

    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:13px; color:var(--muted);">Total Hero Saat Ini</span>
        <strong style="font-size:18px; color:var(--accent);">133 Hero</strong>
      </div>
      <p style="font-size:12px; color:var(--muted); margin-top:4px;">Mencakup role Tank, Fighter, Assassin, Mage, Marksman, dan Support.</p>
    </div>

    <div class="sub-tabs" id="ml-tabs">
      <button class="pill active" data-tab="meta">Hero Meta & Counter</button>
      <button class="pill" data-tab="build">Cabang Build & Kegunaan</button>
    </div>

    <div id="ml-content"></div>
  `;

  const contentEl = document.getElementById("ml-content");

  function showTab(tab) {
    if (tab === "meta") {
      contentEl.innerHTML = ML_META_HEROES.map(h => `
        <div class="card">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
            <strong>${h.name}</strong>
            <span class="badge">${h.role}</span>
          </div>
          <div class="stat-box" style="margin-bottom:6px;">
            <span>Hero Counter</span>${h.counter}
          </div>
          <div class="stat-box">
            <span>Build Rekomendasi</span>${h.build}
          </div>
        </div>
      `).join("");
    } else {
      contentEl.innerHTML = ML_BUILD_BRANCHES.map(b => `
        <div class="card">
          <strong style="display:block; margin-bottom:4px; color:var(--accent);">${b.branch}</strong>
          <p style="font-size:12px; font-weight:600; margin-bottom:6px;">Item: ${b.items}</p>
          <p style="font-size:13px; color:var(--muted); line-height:1.4;">${b.use}</p>
        </div>
      `).join("");
    }
  }

  document.querySelectorAll("#ml-tabs .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#ml-tabs .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      showTab(btn.dataset.tab);
    });
  });

  showTab("meta");
}
