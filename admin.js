// ===== DATA AWAL =====
// Tabel pemilih awal kosong
if(!localStorage.getItem("pemilih")){
  localStorage.setItem("pemilih", JSON.stringify([
    {npm:"admin", kode:"admin123", sudahMemilih:false, isAdmin:true}
  ]));
}

const kandidatList = [
  {nama:"Glenda"},
  {nama:"Bima"}
];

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
      adminForm.style.display="none";
      loadTabelPemilih();
      tampilkanChart();
    } else {
      msg.textContent="Login admin gagal!";
      msg.style.color="red";
    }
  });
}

// ===== TABEL PEMILIH =====
function loadTabelPemilih(){
  const tbody = document.querySelector("#tabelPemilih tbody");
  const pemilih = JSON.parse(localStorage.getItem("pemilih") || "[]").filter(p=>!p.isAdmin);
  tbody.innerHTML = pemilih.map(p => `
    <tr>
      <td>${p.npm || ""}</td>
      <td>${p.kode || ""}</td>
      <td>${p.sudahMemilih ? "Ya" : "Belum"}</td>
    </tr>
  `).join('');
}

// ===== TAMBAH PEMILIH =====
document.getElementById("tambahPemilihBtn").addEventListener("click", ()=>{
  const npm = prompt("Masukkan NPM pemilih baru:");
  const kode = prompt("Masukkan kode unik pemilih baru:");
  if(npm && kode){
    let pemilih = JSON.parse(localStorage.getItem("pemilih") || "[]");
    pemilih.push({npm:npm, kode:kode, sudahMemilih:false});
    localStorage.setItem("pemilih", JSON.stringify(pemilih));
    loadTabelPemilih();
    tampilkanChart();
  }
});

// ===== CHART HASIL PEMILIHAN =====
let chartInstance;
function tampilkanChart(){
  const ctx = document.getElementById('chartHasil').getContext('2d');
  const pemilih = JSON.parse(localStorage.getItem("pemilih") || "[]").filter(p=>!p.isAdmin);
  const totalPemilih = pemilih.length;
  const hasil = kandidatList.map(k => {
    const jumlah = pemilih.filter(p=>p.pilihan===k.nama).length;
    return {nama:k.nama, jumlah:jumlah};
  });
  const data = {
    labels: hasil.map(h=>h.nama),
    datasets:[{
      label:'Jumlah Pemilih',
      data: hasil.map(h=>h.jumlah),
      backgroundColor:['#ffd600','#ffeb3b','#ffc107','#ffe082']
    }]
  };
  if(chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx,{
    type:'pie',
    data:data,
    options:{
      plugins:{
        tooltip:{
          callbacks:{
            label:function(context){
              const idx = context.dataIndex;
              const jumlah = context.dataset.data[idx];
              const persen = totalPemilih===0 ? 0 : ((jumlah/totalPemilih)*100).toFixed(1);
              return `${context.label}: ${jumlah} pemilih (${persen}%)`;
            }
          }
        }
      }
    }
  });
}
