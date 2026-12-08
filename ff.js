const PRIME_TIERS = [
  { level: "Belum Prime", min: 0 },
  { level: "Prime 1", min: 100 },
  { level: "Prime 2", min: 1000 },
  { level: "Prime 3", min: 3000 },
  { level: "Prime 4", min: 10000 },
  { level: "Prime 5", min: 30000 },
  { level: "Prime 6", min: 60000 },
  { level: "Prime 7", min: 120000 },
  { level: "Prime 8", min: 200000 }
];

const FF_CHARACTERS = [
  {
    name: "Alok",
    skillType: "Aktif",
    skillName: "Drop the Beat",
    desc: "Menciptakan aura berukuran 5m yang meningkatkan movement speed serta memulihkan HP dalam durasi tertentu."
  },
  {
    name: "K",
    skillType: "Aktif",
    skillName: "Master of All",
    desc: "Menambah maksimum EP dan memiliki dua mode: Jiu-jitsu (meningkatkan EP conversion rate rekan satu tim) dan Psychology (memulihkan EP secara berkala)."
  },
  {
    name: "Chrono",
    skillType: "Aktif",
    skillName: "Time Turner",
    desc: "Memunculkan medan pelindung (force field) untuk menahan damage dari luar selama beberapa detik."
  },
  {
    name: "Tatsuya",
    skillType: "Aktif",
    skillName: "Rebel Rush",
    desc: "Melakukan dash ke depan dengan kecepatan tinggi dengan cooldown singkat (dapat dipakai beruntun sesuai charge)."
  },
  {
    name: "Kelly",
    skillType: "Pasif",
    skillName: "Dash",
    desc: "Meningkatkan kecepatan berlari (movement speed) secara permanen; versi Awakening menambah damage serangan pertama setelah berlari."
  },
  {
    name: "Moco",
    skillType: "Pasif",
    skillName: "Hacker's Eye",
    desc: "Menandai musuh yang terkena tembakan sehingga posisinya terlihat oleh pengguna dan rekan setim selama beberapa detik."
  },
  {
    name: "Hayato",
    skillType: "Pasif",
    skillName: "Bushido",
    desc: "Meningkatkan penetrasi armor seiring berkurangnya HP karakter."
  },
  {
    name: "Andrew",
    skillType: "Pasif",
    skillName: "Armor Specialist",
    desc: "Mengurangi penurunan durability vest/armor serta menambah pengurangan damage saat memakai vest."
  }
];

const FF_WEAPONS = [
  { name: "MP40", type: "SMG", note: "Fire rate sangat tinggi, rajanya pertempuran jarak dekat." },
  { name: "M82B", type: "Sniper", note: "Peluru bisa menembus Gloo Wall dan memberi bonus damage ke kendaraan." },
  { name: "Groza", type: "AR", note: "Damage besar dan stabil di jarak menengah hingga jauh." },
  { name: "M590", type: "Shotgun", note: "Burst damage tinggi di jarak dekat dengan ledakan area kecil." }
];

function renderFFPage(container) {
  let skillFilter = "All";

  container.innerHTML = `
    <div class="card intro-card">
      <h2>Tentang Free Fire</h2>
      <p>Free Fire adalah game battle royale mobile yang dikembangkan oleh 111 Dots Studio dan diterbitkan oleh Garena (rilis 2017). 50 pemain terjun ke sebuah pulau untuk bertahan hidup hingga menjadi orang terakhir.</p>
    </div>

    <!-- KALKULATOR PRIME -->
    <div class="card">
      <h3 style="font-size:15px; margin-bottom:4px;">Kalkulator Prime Free Fire</h3>
      <p style="font-size:12px; color:var(--muted); margin-bottom:12px;">
        Patokan nilai: <strong>1 Poin = Rp 150 IDR</strong> (nilai konversi poin, bukan harga jual akun).
      </p>

      <label style="font-size:12px; color:var(--muted); display:block; margin-bottom:4px;">Masukkan Jumlah Poin Prime:</label>
      <input type="number" id="ff-poin-input" value="0" min="0" placeholder="0" />

      <button class="btn-primary" id="ff-calc-btn">Hitung</button>

      <div id="ff-result" style="display:none; margin-top:12px; padding-top:12px; border-top:1px solid var(--border);"></div>
    </div>

    <!-- TABEL TINGKATAN PRIME -->
    <div class="card">
      <h3 style="font-size:14px; margin-bottom:6px;">Daftar Tingkatan Prime</h3>
      <table>
        <thead>
          <tr>
            <th>Tingkatan</th>
            <th>Syarat Poin</th>
            <th>Nilai Setara (IDR)</th>
          </tr>
        </thead>
        <tbody>
          ${PRIME_TIERS.slice(1).map(t => `
            <tr>
              <td><strong>${t.level}</strong></td>
              <td>${t.min.toLocaleString("id-ID")} poin</td>
              <td>Rp ${(t.min * 150).toLocaleString("id-ID")}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <!-- KARAKTER FREE FIRE -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
        <h3 style="font-size:14px;">Karakter & Skill Free Fire</h3>
        <span class="badge badge-gold">50+ Karakter</span>
      </div>
      <p style="font-size:12px; color:var(--muted); margin-bottom:10px;">
        Free Fire memiliki lebih dari 50 karakter (lebih dari 55 karakter) dengan <strong>Skill Aktif</strong> (ditekan/diaktifkan saat bertarung) dan <strong>Skill Pasif</strong> (otomatis bekerja tanpa perlu ditekan).
      </p>

      <div class="sub-tabs" id="ff-skill-filters">
        <button class="pill active" data-skill="All">Semua</button>
        <button class="pill" data-skill="Aktif">Skill Aktif</button>
        <button class="pill" data-skill="Pasif">Skill Pasif</button>
      </div>

      <div id="ff-char-list"></div>
    </div>

    <!-- INFO SENJATA -->
    <div class="card">
      <h3 style="font-size:14px; margin-bottom:8px;">Rekomendasi Senjata Meta</h3>
      ${FF_WEAPONS.map(w => `
        <div class="stat-box" style="margin-bottom:6px;">
          <strong style="color:var(--text);">${w.name}</strong> <span class="badge">${w.type}</span>
          <p style="margin-top:4px; color:var(--muted);">${w.note}</p>
        </div>
      `).join("")}
    </div>
  `;

  document.getElementById("ff-calc-btn").addEventListener("click", () => {
    const poin = Math.max(0, Number(document.getElementById("ff-poin-input").value) || 0);
    const nilaiIDR = poin * 150;

    let currentTier = PRIME_TIERS[0];
    let nextTier = PRIME_TIERS[1];

    for (let i = 0; i < PRIME_TIERS.length; i++) {
      if (poin >= PRIME_TIERS[i].min) {
        currentTier = PRIME_TIERS[i];
        nextTier = PRIME_TIERS[i + 1] || null;
      }
    }

    const resEl = document.getElementById("ff-result");
    resEl.style.display = "block";
    resEl.innerHTML = `
      <div class="grid-2">
        <div class="stat-box">
          <span>Status Saat Ini</span>
          <strong style="color:var(--accent); font-size:14px;">${currentTier.level}</strong>
        </div>
        <div class="stat-box">
          <span>Total Nilai Poin</span>
          <strong style="font-size:14px;">Rp ${nilaiIDR.toLocaleString("id-ID")}</strong>
        </div>
      </div>
      <p style="font-size:12px; color:var(--muted); margin-top:8px;">
        ${nextTier
          ? `Kurang <strong>${(nextTier.min - poin).toLocaleString("id-ID")} poin</strong> lagi untuk mencapai <strong>${nextTier.level}</strong>.`
          : `Sudah mencapai tingkatan tertinggi (<strong>Prime 8</strong>).`}
      </p>
    `;
  });

  const charListEl = document.getElementById("ff-char-list");
  function renderChars() {
    const filtered = FF_CHARACTERS.filter(c => skillFilter === "All" || c.skillType === skillFilter);
    charListEl.innerHTML = filtered.map(c => `
      <div class="stat-box" style="margin-bottom:6px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <strong style="color:var(--text); font-size:13px;">${c.name} — ${c.skillName}</strong>
          <span class="badge ${c.skillType === "Aktif" ? "badge-gold" : ""}">${c.skillType}</span>
        </div>
        <p style="color:var(--muted); line-height:1.4;">${c.desc}</p>
      </div>
    `).join("");
  }

  document.querySelectorAll("#ff-skill-filters .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#ff-skill-filters .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      skillFilter = btn.dataset.skill;
      renderChars();
    });
  });

  renderChars();
}
