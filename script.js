// ===== DATA KANDIDAT =====
const kandidatList = [
  { 
    nama: "Glenda", 
    visi:"Menjadikan angkatan solid, kreatif, dan berdaya saing.", 
    misi:["Meningkatkan kolaborasi antar mahasiswa.","Mengadakan program pengembangan diri rutin."], 
    foto:"images/kandidat1.png"
  },
  { 
    nama: "Bima", 
    visi:"Membawa angkatan lebih aktif dalam organisasi dan akademik.", 
    misi:["Mendorong partisipasi mahasiswa di kegiatan kampus.","Fokus pada peningkatan prestasi akademik."], 
    foto:"images/kandidat2.png"
  }
];

// ===== INISIALISASI PEMILIH =====
if(!localStorage.getItem("pemilih")){
  localStorage.setItem("pemilih", JSON.stringify([
    {npm:"admin", kode:"admin123", sudahMemilih:false, pilihan:"", isAdmin:true},
    {npm:"220101001", kode:"abcd1234", sudahMemilih:false, pilihan:""},
    {npm:"220101002", kode:"efgh5678", sudahMemilih:false, pilihan:""}
  ]));
}

// ===== LOGIN PEMILIH =====
const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const npm = document.getElementById("npm").value;
    const kode = document.getElementById("kode").value;
    let pemilih = JSON.parse(localStorage.getItem("pemilih"));
    const user = pemilih.find(p=>p.npm===npm && p.kode===kode && !p.isAdmin);
    const msg = document.getElementById("loginMsg");

    if(user){
      localStorage.setItem("currentUser", JSON.stringify(user));
      window.location.href = user.sudahMemilih ? "thanks.html" : "kandidat.html";
    } else {
      msg.textContent="NPM atau kode unik salah!";
      msg.style.color="red";
    }
  });
}

// ===== LOGIN ADMIN =====
const adminForm = document.getElementById("adminLoginForm");
if(adminForm){
  adminForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const npm = document.getElementById("npmAdmin").value;
    const kode = document.getElementById("kodeAdmin").value;
    let pemilih = JSON.parse(localStorage.getItem("pemilih"));
    const user = pemilih.find(p=>p.npm===npm && p.kode===kode && p.isAdmin);
    const msg = document.getElementById("adminLoginMsg");
    if(user){
      localStorage.setItem("currentUser", JSON.stringify(user));
      document.getElementById("adminPanel").style.display = "block";
      loadHasilPemilihan();
      adminForm.style.display="none";
    } else {
      msg.textContent="Login admin gagal!";
      msg.style.color="red";
    }
  });
}

// ===== HALAMAN KANDIDAT =====
const container = document.getElementById("kandidatContainer");
if(container){
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  kandidatList.forEach(k => {
    const section = document.createElement("section");
    section.className = "kandidat";
    section.innerHTML = `
      <img src="${k.foto}" alt="Foto ${k.nama}">
      <h2>${k.nama}</h2>
      <p><strong>Visi:</strong> ${k.visi}</p>
      <p><strong>Misi:</strong></p>
      <ul>${k.misi.map(m=>`<li>${m}</li>`).join('')}</ul>
      <button ${currentUser.sudahMemilih ? 'disabled' : ''} onclick="pilihKandidat('${k.nama}')">Pilih</button>
    `;
    container.appendChild(section);
  });
}

// ===== PILIH KANDIDAT =====
function pilihKandidat(nama){
  let pemilih = JSON.parse(localStorage.getItem("pemilih") || "[]");
  let currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  if(currentUser.sudahMemilih){
    alert("Anda sudah memilih sebelumnya!");
    return;
  }
  currentUser.sudahMemilih = true;
  currentUser.pilihan = nama;
  pemilih = pemilih.map(p=>p.npm===currentUser.npm?currentUser:p);
  localStorage.setItem("pemilih", JSON.stringify(pemilih));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  window.location.href="thanks.html";
}

// ===== ADMIN HASIL PEMILIHAN =====
function loadHasilPemilihan(){
  const tbody = document.querySelector("#tabelHasil tbody");
  if(!tbody) return;
  const pemilih = JSON.parse(localStorage.getItem("pemilih") || "[]");
  const hasil = {};
  kandidatList.forEach(k => hasil[k.nama] = 0);
  pemilih.forEach(p => {
    if(p.sudahMemilih && p.pilihan) hasil[p.pilihan]++;
  });
  tbody.innerHTML = kandidatList.map(k => `
    <tr>
      <td>${k.nama}</td>
      <td>${hasil[k.nama]}</td>
    </tr>
  `).join('');
}
