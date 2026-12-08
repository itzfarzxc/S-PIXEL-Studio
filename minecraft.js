const MC_MOBS = [
  {
    name: "Creeper",
    type: "Hostile",
    hp: "20 (10 ❤️)",
    damage: "Hingga 43 (Ledakan)",
    spawn: "Overworld (Tempat Gelap)",
    drop: "Gunpowder, Music Disc",
    desc: "Mob ikonik berwarna hijau yang mendekati pemain tanpa suara lalu meledak."
  },
  {
    name: "Warden",
    type: "Hostile",
    hp: "500 (250 ❤️)",
    damage: "30 (Melee) / 10 (Sonic Boom)",
    spawn: "Deep Dark (Sculk Shrieker)",
    drop: "Sculk Catalyst",
    desc: "Mob buta yang sangat kuat, mendeteksi pemain lewat getaran suara dan penciuman."
  },
  {
    name: "Enderman",
    type: "Neutral",
    hp: "40 (20 ❤️)",
    damage: "7 (Normal)",
    spawn: "Overworld, Nether, The End",
    drop: "Ender Pearl",
    desc: "Bisa berteleportasi dan memindahkan blok. Akan menyerang jika matanya ditatap."
  },
  {
    name: "Iron Golem",
    type: "Neutral",
    hp: "100 (50 ❤️)",
    damage: "7.5 – 21.5",
    spawn: "Village / Dibuat Pemain",
    drop: "Iron Ingot, Poppy",
    desc: "Pelindung penduduk desa dari serangan monster dan dapat dibuat sendiri oleh pemain."
  },
  {
    name: "Ender Dragon",
    type: "Boss",
    hp: "200 (100 ❤️)",
    damage: "10 (Melee) / Dragon Breath",
    spawn: "The End",
    drop: "Dragon Egg, 12.000 XP",
    desc: "Bos utama di dimensi The End yang memulihkan darahnya melalui End Crystal."
  },
  {
    name: "Allay",
    type: "Passive",
    hp: "20 (10 ❤️)",
    damage: "0",
    spawn: "Pillager Outpost, Woodland Mansion",
    drop: "Tidak ada",
    desc: "Makhluk terbang ramah yang suka mengumpulkan item sejenis yang diberikan kepadanya."
  }
];

function renderMinecraftPage(container) {
  let currentFilter = "All";
  let keyword = "";

  container.innerHTML = `
    <div class="card intro-card">
      <h2>Tentang Minecraft</h2>
      <p>Minecraft adalah game sandbox bertema dunia blok 3D yang dikembangkan oleh Mojang Studios (rilis 2011). Pemain bebas mengeksplorasi, menambang, merakit item, dan bertahan hidup dari berbagai makhluk.</p>
    </div>

    <input type="text" id="mc-search" placeholder="Cari nama mob (cth: Warden, Creeper)..." />

    <div class="sub-tabs" id="mc-filters">
      <button class="pill active" data-type="All">Semua</button>
      <button class="pill" data-type="Passive">Passive</button>
      <button class="pill" data-type="Neutral">Neutral</button>
      <button class="pill" data-type="Hostile">Hostile</button>
      <button class="pill" data-type="Boss">Boss</button>
    </div>

    <div id="mc-list"></div>
  `;

  const listEl = document.getElementById("mc-list");

  function renderList() {
    const filtered = MC_MOBS.filter(mob => {
      const matchType = currentFilter === "All" || mob.type === currentFilter;
      const matchName = mob.name.toLowerCase().includes(keyword.toLowerCase());
      return matchType && matchName;
    });

    listEl.innerHTML = filtered.map(mob => `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <strong style="font-size:15px;">${mob.name}</strong>
          <span class="badge">${mob.type}</span>
        </div>
        <p style="font-size:13px; color:var(--muted); margin-bottom:8px;">${mob.desc}</p>
        <div class="grid-2">
          <div class="stat-box"><span>Health (HP)</span>${mob.hp}</div>
          <div class="stat-box"><span>Damage</span>${mob.damage}</div>
          <div class="stat-box"><span>Lokasi Spawn</span>${mob.spawn}</div>
          <div class="stat-box"><span>Drop Item</span>${mob.drop}</div>
        </div>
      </div>
    `).join("") || `<p style="text-align:center; color:var(--muted); font-size:13px;">Mob tidak ditemukan.</p>`;
  }

  document.getElementById("mc-search").addEventListener("input", e => {
    keyword = e.target.value;
    renderList();
  });

  document.querySelectorAll("#mc-filters .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#mc-filters .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.type;
      renderList();
    });
  });

  renderList();
}
