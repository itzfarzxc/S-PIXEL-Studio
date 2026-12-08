const MC_MOBS = [
  {
    name: "Creeper",
    type: "Hostile",
    hp: "20 (10 ❤️)",
    damage: "Hingga 43 (Ledakan)",
    spawn: "Overworld (Tempat Gelap)",
    drop: "Gunpowder, Music Disc",
    desc: "Mob ikonik berwarna hijau yang mendekati pemain tanpa suara lalu meledak. Takut pada Kucing dan Ocelot."
  },
  {
    name: "Skeleton",
    type: "Hostile",
    hp: "20 (10 ❤️)",
    damage: "2 – 5 (Panah)",
    spawn: "Overworld (Gelap), Soul Sand Valley",
    drop: "Bone, Arrow, Bow",
    desc: "Penembak jitu jarak jauh dengan busur. Terbakar di bawah sinar matahari kecuali memakai helm atau berteduh."
  },
  {
    name: "Zombie",
    type: "Hostile",
    hp: "20 (10 ❤️)",
    damage: "2.5 – 4.5",
    spawn: "Overworld (Tempat Gelap)",
    drop: "Rotten Flesh, Iron Ingot, Carrot, Potato",
    desc: "Mob mayat hidup yang menyerang secara berkelompok dan bisa mengejar Villager."
  },
  {
    name: "Warden",
    type: "Hostile",
    hp: "500 (250 ❤️)",
    damage: "30 (Melee) / 10 (Sonic Boom)",
    spawn: "Deep Dark (Sculk Shrieker)",
    drop: "Sculk Catalyst",
    desc: "Mob buta yang sangat kuat, mendeteksi pemain lewat getaran suara dan penciuman serta memberi efek Darkness."
  },
  {
    name: "Breeze",
    type: "Hostile",
    hp: "30 (15 ❤️)",
    damage: "Wind Charge (Knockback + Burst)",
    spawn: "Trial Chambers",
    drop: "Breeze Rod",
    desc: "Mob berbasis angin yang melompat lincah dan menembakkan Wind Charge yang dapat memicu tombol, pintu, atau trapdoor."
  },
  {
    name: "Creaking",
    type: "Hostile",
    hp: "1 (Terhubung ke Creaking Heart)",
    damage: "Tergantung tingkat kesulitan",
    spawn: "Pale Garden",
    drop: "Resin Clump (via Creaking Heart)",
    desc: "Mob pohon yang membeku saat dilihat langsung oleh pemain, dan menyerang saat pemain memalingkan pandangan."
  },
  {
    name: "Enderman",
    type: "Neutral",
    hp: "40 (20 ❤️)",
    damage: "7 (Normal)",
    spawn: "Overworld, Nether, The End",
    drop: "Ender Pearl",
    desc: "Bisa berteleportasi dan memindahkan blok. Akan menyerang jika matanya ditatap dan terkena damage dari air."
  },
  {
    name: "Iron Golem",
    type: "Neutral",
    hp: "100 (50 ❤️)",
    damage: "7.5 – 21.5",
    spawn: "Village / Dibuat Pemain",
    drop: "Iron Ingot, Poppy",
    desc: "Pelindung penduduk desa dari serangan monster dan dapat dibuat sendiri oleh pemain menggunakan 4 Iron Block + Pumpkin."
  },
  {
    name: "Wolf",
    type: "Neutral",
    hp: "8 (4 ❤️) / 20 (Tamed)",
    damage: "4 (Wild) / 4–12 (Tamed)",
    spawn: "Forest, Taiga, Grove",
    drop: "Tidak ada",
    desc: "Dapat dijinakkan menggunakan Bone untuk menjadi teman bertarung, dan bisa dipasangi Wolf Armor."
  },
  {
    name: "Ender Dragon",
    type: "Boss",
    hp: "200 (100 ❤️)",
    damage: "10 (Melee) / Dragon Breath",
    spawn: "The End",
    drop: "Dragon Egg, 12.000 XP",
    desc: "Bos utama di dimensi The End yang memulihkan darahnya melalui End Crystal di atas obsidian pillar."
  },
  {
    name: "Wither",
    type: "Boss",
    hp: "300 (150 ❤️) / 600 (Bedrock)",
    damage: "Wither Skull + Efek Wither II",
    spawn: "Dipanggil Pemain",
    drop: "Nether Star",
    desc: "Bos terbang yang menghancurkan blok di sekitarnya dan memicu efek Wither yang menguras HP."
  },
  {
    name: "Allay",
    type: "Passive",
    hp: "20 (10 ❤️)",
    damage: "0",
    spawn: "Pillager Outpost, Woodland Mansion",
    drop: "Tidak ada",
    desc: "Makhluk terbang ramah yang mengumpulkan item sejenis yang diberikan kepadanya dan menjatuhkannya di dekat Note Block."
  },
  {
    name: "Sniffer",
    type: "Passive",
    hp: "14 (7 ❤️)",
    damage: "0",
    spawn: "Menetas dari Sniffer Egg",
    drop: "Torchflower Seeds, Pitcher Pod",
    desc: "Mob purba yang mengendus tanah untuk menemukan benih tanaman dekoratif kuno."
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

    <input type="text" id="mc-search" placeholder="Cari nama mob (cth: Warden, Breeze, Creaking)..." />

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
          <span class="badge badge-gold">${mob.type}</span>
        </div>
        <p style="font-size:13px; color:var(--muted); margin-bottom:8px; line-height:1.45;">${mob.desc}</p>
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
