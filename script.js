// gorevleri burda tutuyoruz
var gorevler = [];

// sayfa acilinca localstoragedan cek
if (localStorage.getItem("gorevler") != null) {
  gorevler = JSON.parse(localStorage.getItem("gorevler"));
}

listeyiGoster();

// gorev ekleme fonksiyonu
function gorevEkle() {
  var input = document.getElementById("input");
  var yazi = input.value.trim(); // bosluklari siliyo sadece bosluk yazarsa eklemesin diye

  // bos birakirsa uyari ver
  if (yazi == "") {
    alert("lutfen bir gorev yazin!");
    return;
  }

  // ayni gorev zaten varsa ekleme
  for (var i = 0; i < gorevler.length; i++) {
    if (gorevler[i].text.toLowerCase() == yazi.toLowerCase()) {
      alert("bu gorev zaten listede var");
      return;
    }
  }

  // bugunun tarihini aliyoruz
  var simdi = new Date();
  var tarih = simdi.getDate() + "." + (simdi.getMonth() + 1) + "." + simdi.getFullYear() + " " + simdi.getHours() + ":" + simdi.getMinutes();

  var yeniGorev = {
    text: yazi,
    yapildi: false,
    tarih: tarih
  };

  gorevler.push(yeniGorev);
  console.log(gorevler);

  input.value = "";
  kaydet();
  listeyiGoster();
}

// listeyi ekrana yazdiriyo
function listeyiGoster() {
  var liste = document.getElementById("liste");
  var filtre = document.getElementById("filtre").value;
  liste.innerHTML = "";

  var gosterilenSayi = 0;

  for (var i = 0; i < gorevler.length; i++) {

    // filtreye gore atla
    if (filtre == "yapildi" && gorevler[i].yapildi == false) {
      continue;
    }
    if (filtre == "yapilmadi" && gorevler[i].yapildi == true) {
      continue;
    }

    var li = document.createElement("li");

    // yapildiysa class ekle
    if (gorevler[i].yapildi == true) {
      li.className = "tamamlandi";
    }

    // eski gorevlerde tarih yok onlar undefined yazmasin
    var tarihYazisi = "";
    if (gorevler[i].tarih) {
      tarihYazisi = "<span class='tarih'>eklendi: " + gorevler[i].tarih + "</span>";
    }

    li.innerHTML = "<input type='checkbox' onclick='tamamla(" + i + ")'" + (gorevler[i].yapildi ? " checked" : "") + "> <span ondblclick='duzenle(" + i + ")'>" + gorevler[i].text + "</span> <button class='silBtn' onclick='sil(" + i + ")'>Sil</button>" + tarihYazisi;

    liste.appendChild(li);
    gosterilenSayi++;
  }

  // liste bossa yazi gozuksun
  if (gosterilenSayi == 0) {
    document.getElementById("bosYazi").style.display = "block";
  } else {
    document.getElementById("bosYazi").style.display = "none";
  }

  // kac gorev oldugunu yaz
  var yapilanSayisi = 0;
  for (let j = 0; j < gorevler.length; j++) {
    if (gorevler[j].yapildi) {
      yapilanSayisi++;
    }
  }
  document.getElementById("sayac").innerHTML = gorevler.length + " gorev var, " + yapilanSayisi + " tanesi bitti";
}

// checkboxa basinca calisiyo
function tamamla(index) {
  if (gorevler[index].yapildi == false) {
    gorevler[index].yapildi = true;
  } else {
    gorevler[index].yapildi = false;
  }
  kaydet();
  listeyiGoster();
}

// cift tiklayinca gorevi duzenle
function duzenle(index) {
  var yeniYazi = prompt("gorevi duzenle:", gorevler[index].text);

  // iptale basarsa null donuyo
  if (yeniYazi == null) {
    return;
  }
  if (yeniYazi.trim() == "") {
    alert("gorev bos olamaz");
    return;
  }

  gorevler[index].text = yeniYazi.trim();
  kaydet();
  listeyiGoster();
}

// gorevi siler
function sil(index) {
  gorevler.splice(index, 1);
  kaydet();
  listeyiGoster();
}

// hepsini siler ama once soruyo
function hepsiniSil() {
  if (gorevler.length == 0) {
    alert("silinecek gorev yok");
    return;
  }
  if (confirm("tum gorevler silinsin mi?")) {
    gorevler = [];
    kaydet();
    listeyiGoster();
  }
}

// localstorage a kaydediyo yoksa sayfa yenileyince gidiyo
function kaydet() {
  localStorage.setItem("gorevler", JSON.stringify(gorevler));
}

// enter a basinca da eklesin
document.getElementById("input").addEventListener("keypress", function(e) {
  if (e.key == "Enter") {
    gorevEkle();
  }
});
