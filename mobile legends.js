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
    name: "Joy",
    role: "Assassin / Fighter (Jungler / EXP)",
    counter: "Minsitthar, Phoveus, Khufra, Esmeralda",
    build: "Arcane Boots, Concentrated Energy, Holy Crystal, Wishing Lantern, Blood Wings, Immortality"
  },
  {
    name: "Zhuxin",
    role: "Mage (Mid Lane)",
    counter: "Ling, Lancelot, Helcurt, Natalia",
    build: "Demon Shoes, Clock of Destiny, Wishing Lantern, Glowing Wand, Ice Queen Wand, Winter Crown"
  },
  {
    name: "Vexana",
    role: "Mage (Mid Lane)",
    counter: "Fanny, Ling, Hayabusa, Chou",
    build: "Arcane Boots, Enchanted Talisman, Glowing Wand, Wishing Lantern, Holy Crystal, Divine Glaive"
  },
  {
    name: "Gatotkaca",
    role: "Tank / Fighter (EXP / Roam)",
    counter: "Karrie, Lunox, Valir, X.Borg",
    build: "Tough Boots, Thunder Belt, Radiant Armor, Blade Armor, Dominance Ice, Immortality"
  },
  {
    name: "Hylos",
    role: "Tank (Roam / EXP)",
    counter: "Karrie, Demon Hunter Sword users, Valir",
    build: "Tough Boots, Clock of Destiny, Thunder Belt, Dominance Ice, Radiant Armor, Blade Armor"
  },
  {
    name: "Granger",
    role: "Marksman (Gold Lane)",
    counter: "Hayabusa, Ling, Lolita, Chou",
    build: "Tough Boots, Hunter Strike, Sky Piercer, Malefic Roar, Blade of Despair, Rose Gold Meteor"
  },
  {
    name: "Harith",
    role: "Mage / Marksman (Gold / Mid)",
    counter: "Minsitthar, Khufra, Phoveus, Esmeralda",
    build: "Boots of Tranquility, Starlium Scythe, Feather of Heaven, Concentrated Energy, Holy Crystal, Divine Glaive"
  }
];

const ML_BUILD_BRANCHES = [
  {
    branch: "Physical Burst & Penetration",
    items: "Hunter Strike, Blade of the Heptaseas, Malefic Roar, Blade of Despair, Sky Piercer",
    use: "Untuk Assassin, Marksman skill, dan Fighter agar bisa menghabisi hero tipis dalam satu kombo serta menembus armor tebal di late game."
  },
  {
    branch: "Attack Speed & Crit",
    items: "Corrosion Scythe, Demon Hunter Sword, Golden Staff, Windtalker, Berserker's Fury, Haas's Claws",
    use: "Fokus pada basic attack cepat atau critical damage. Trinity (Corrosion + DHS + Golden Staff) efektif melawan Tank ber-HP tinggi."
  },
  {
    branch: "Magic Burst, Burn & Cooldown",
    items: "Enchanted Talisman, Clock of Destiny, Wishing Lantern, Glowing Wand, Holy Crystal, Divine Glaive",
    use: "Meningkatkan magic power, penetrasi sihir, atau efek burn berbasis HP musuh untuk Mage dan hybrid damage dealer."
  },
  {
    branch: "Anti-Heal (Penahan Regen & Shield)",
    items: "Sea Halberd (Physical), Glowing Wand (Magic), Dominance Ice (Tank/Roam)",
    use: "Mengurangi efek heal, lifesteal, dan shield musuh. Penting saat menghadapi hero dengan regenerasi deras."
  },
  {
    branch: "Physical & Magic Defense",
    items: "Antique Cuirass, Blade Armor, Twilight Armor, Athena's Shield, Radiant Armor, Thunder Belt",
    use: "Antique Cuirass meredam physical skill musuh; Blade Armor memantulkan damage basic attack; Athena menahan burst magic; Radiant menahan DPS magic."
  },
  {
    branch: "Survivability & Utility",
    items: "Immortality, Winter Crown, Rose Gold Meteor, Queen's Wings",
    use: "Memberi kesempatan hidup kembali, membekukan diri saat terancam, atau memberi shield darurat saat HP menipis."
  }
];

function renderMLPage(container) {
  let heroKeyword = "";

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
      <button class="pill" data-tab="build">Cabang Build & Item</button>
    </div>

    <div id="ml-content"></div>
  `;

  const contentEl = document.getElementById("ml-content");

  function showTab(tab) {
    if (tab === "meta") {
      contentEl.innerHTML = `
        <input type="text" id="ml-search" value="${heroKeyword}" placeholder="Cari hero atau role (cth: Granger, Zhuxin, Tank)..." />
        <div id="ml-hero-list"></div>
      `;

      const listEl = document.getElementById("ml-hero-list");
      function renderHeroes() {
        const filtered = ML_META_HEROES.filter(h =>
          h.name.toLowerCase().includes(heroKeyword.toLowerCase()) ||
          h.role.toLowerCase().includes(heroKeyword.toLowerCase())
        );
        listEl.innerHTML = filtered.map(h => `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong>${h.name}</strong>
              <span class="badge badge-gold">${h.role}</span>
            </div>
            <div class="stat-box" style="margin-bottom:6px;">
              <span>Hero Counter</span>${h.counter}
            </div>
            <div class="stat-box">
              <span>Build Rekomendasi</span>${h.build}
            </div>
          </div>
        `).join("") || `<p style="text-align:center; color:var(--muted); font-size:13px;">Hero tidak ditemukan.</p>`;
      }

      document.getElementById("ml-search").addEventListener("input", e => {
        heroKeyword = e.target.value;
        renderHeroes();
      });

      renderHeroes();
    } else {
      contentEl.innerHTML = ML_BUILD_BRANCHES.map(b => `
        <div class="card">
          <strong style="display:block; margin-bottom:4px; color:var(--accent);">${b.branch}</strong>
          <p style="font-size:12px; font-weight:600; margin-bottom:6px; line-height:1.4;">Item: ${b.items}</p>
          <p style="font-size:13px; color:var(--muted); line-height:1.45;">${b.use}</p>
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
