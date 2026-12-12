// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz (Frontend)", "arka-uc": "Arka uç (Backend)", veri: "Veri (Data)", sistem: "Sistem (Systems)" };
let ilanlar = [];

// Başvuracaklarım listesi: ilan id'lerinden oluşan dizi (örnek: [2, 7]).
function listeyiOku() {
    try {
        const veri = JSON.parse(localStorage.getItem("basvuracaklarim"));
        return Array.isArray(veri) ? veri : [];
    } catch {
        return [];
    }
}

let basvuracaklarim = listeyiOku();

function listeyiKaydet() {
    localStorage.setItem("basvuracaklarim", JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
    $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function dugmeYazisi(id) {
    return basvuracaklarim.includes(id) ? "Listemden çıkar" : "Listeme ekle";
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
    $("#durum").dataset.durum = tur;
    $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
    const li = document.createElement("li");
    li.className = "kart";
    li.dataset.id = ilan.id;

    const baslik = document.createElement("h3");
    baslik.textContent = ilan.pozisyon;

    const firma = document.createElement("p");
    firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

    const bilgi = document.createElement("p");
    bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
        `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

    const aciklama = document.createElement("p");
    aciklama.textContent = ilan.aciklama;

    const dugme = document.createElement("button");
    dugme.className = "basvur";
    dugme.textContent = dugmeYazisi(ilan.id);

    li.append(baslik, firma, bilgi, aciklama, dugme);
    return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
    $("#ilanlar").replaceChildren(...liste.map(kart));
    if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
    else durum("veri", `${liste.length} ilan`);
}

async function baslat() {
    durum("yukleniyor", "İlanlar yükleniyor…");
    try {
        const yanit = await fetch(ADRES);

        if (!yanit.ok) throw new Error("Sunucu yanıtı: " + yanit.status);

        ilanlar = await yanit.json();

        filtrele();
    } catch (hata) {
        durum("hata", "İlanlar yüklenemedi: " + hata.message);
    }
}
// Seçili alana ve yazılan metne göre ilanları süzer, sonucu çizer.
function filtrele() {
    const alan = $("#alan").value;
    const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

    const sonuc = ilanlar.filter((ilan) => {
        const alanUyuyor = alan === "" || ilan.alan === alan;
        const metinUyuyor =
            ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
            ilan.firma.toLocaleLowerCase("tr").includes(aranan);
        return alanUyuyor && metinUyuyor;
    });

    ciz(sonuc);
}
$("#alan").addEventListener("change", filtrele);
$("#arama").addEventListener("input", filtrele);

// Tek dinleyici: tıklanan düğmenin hangi karta ait olduğunu bulur.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  dugme.textContent = dugmeYazisi(id);
  sayaciGuncelle();
});

sayaciGuncelle();

baslat();