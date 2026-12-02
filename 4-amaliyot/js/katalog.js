// B qism. Katalog sahifasi: kartalarni JS orqali chiqarish, qidiruv, filtr va saralash
// Bu fayl data.js va ui.js dan keyin ulanadi (avtomobillar, narxniFormatla, modalOchish va h.k.)

const konteyner = document.querySelector("#katalog-royxati");
const qidiruvMaydoni = document.querySelector("#qidiruv");
const kategoriyaTanlovi = document.querySelector("#kategoriya");
const saralashTanlovi = document.querySelector("#saralash");
const faqatSevimliBelgisi = document.querySelector("#faqat-sevimli");
const tozalashTugmasi = document.querySelector("#tozalash");
const natijaSoni = document.querySelector("#natija-soni");
const boshXabar = document.querySelector("#bosh-xabar");

// ---------- Statistika (qiymatlar data.js da reduce/find bilan hisoblangan) ----------
document.querySelector("#stat-jami").textContent = jamiSoni;
document.querySelector("#stat-ortacha").textContent = narxniFormatla(ortachaNarx);
document.querySelector("#stat-qimmat").textContent = engQimmat.nomi;
document.querySelector("#jami-soni-natija").textContent = jamiSoni;

// ---------- Kategoriyalar tanlovini massivdan to'ldirish ----------
function birinchiHarfKatta(matn) {
    return matn.charAt(0).toUpperCase() + matn.slice(1);
}

// map kategoriyalarni ajratib oladi, Set takrorlarini olib tashlaydi
const kategoriyalar = [...new Set(avtomobillar.map((avto) => avto.kategoriya))];
kategoriyalar.forEach((kategoriya) => {
    const variant = document.createElement("option");
    variant.value = kategoriya;
    variant.textContent = birinchiHarfKatta(kategoriya);
    kategoriyaTanlovi.append(variant);
});

// ---------- Karta yaratish ----------
function sevimliTugmaniYangila(tugma, sevimlimi) {
    tugma.textContent = sevimlimi ? "♥ Sevimli" : "♡ Sevimlilarga";
    tugma.classList.toggle("faol", sevimlimi);
    tugma.setAttribute("aria-pressed", String(sevimlimi));
}

function kartaYarat(avto) {
    const karta = document.createElement("article");
    karta.className = "card car-card karta";
    karta.dataset.id = avto.id;

    const belgi = document.createElement("span");
    belgi.className = avto.mavjud ? "badge" : "badge badge-yoq";
    belgi.textContent = avto.mavjud ? "Mavjud" : "Sotilgan";

    const rasm = document.createElement("img");
    rasm.src = avto.rasm;
    rasm.alt = avto.nomi + " avtomobilining tasviri";
    rasm.width = 600;
    rasm.height = 340;
    rasm.loading = "lazy";

    const sarlavha = document.createElement("h3");
    sarlavha.textContent = avto.nomi;

    const malumot = document.createElement("p");
    malumot.textContent = birinchiHarfKatta(avto.kategoriya) + " · " + avto.yil + "-yil · " + avto.dvigatel;

    const hudud = document.createElement("p");
    hudud.textContent = "Hudud: " + avto.hudud;

    // map har bir tegdan span element yasaydi
    const teglarQatori = document.createElement("div");
    teglarQatori.className = "teglar";
    const teglar = avto.teglar.map((teg) => {
        const element = document.createElement("span");
        element.className = "teg";
        element.textContent = teg;
        return element;
    });
    teglarQatori.append(...teglar);

    const narx = document.createElement("p");
    narx.className = "price";
    narx.textContent = "Namunaviy narx: " + narxniFormatla(avto.narx);

    const tugmalar = document.createElement("div");
    tugmalar.className = "karta-tugmalar";

    const batafsilTugma = document.createElement("button");
    batafsilTugma.type = "button";
    batafsilTugma.className = "btn btn-dark";
    batafsilTugma.dataset.amal = "batafsil";
    batafsilTugma.textContent = "Batafsil";

    const sevimliTugma = document.createElement("button");
    sevimliTugma.type = "button";
    sevimliTugma.className = "btn btn-sevimli";
    sevimliTugma.dataset.amal = "sevimli";
    sevimliTugmaniYangila(sevimliTugma, sevimlilarRoyxati().includes(avto.id));

    tugmalar.append(batafsilTugma, sevimliTugma);
    karta.append(belgi, rasm, sarlavha, malumot, hudud, teglarQatori, narx, tugmalar);
    return karta;
}

// ---------- Ro'yxatni sahifaga chiqarish ----------
function chiqar(royxat) {
    konteyner.textContent = "";
    royxat.forEach((avto) => {
        konteyner.append(kartaYarat(avto));
    });
    natijaSoni.textContent = royxat.length;
    boshXabar.hidden = royxat.length !== 0;
}

// ---------- Saralash ----------
// Asl massivni o'zgartirmaslik uchun nusxa olinadi, sort esa nusxani tartiblaydi
function saralash(royxat, usul) {
    const nusxa = [...royxat];
    if (usul === "narx-osish") {
        nusxa.sort((a, b) => a.narx - b.narx);
    } else if (usul === "narx-kamayish") {
        nusxa.sort((a, b) => b.narx - a.narx);
    } else if (usul === "nom") {
        nusxa.sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
    }
    return nusxa;
}

// ---------- Qidiruv + filtr + saralash birgalikda ----------
function yangila() {
    const qidiruvMatni = qidiruvMaydoni.value.trim().toLowerCase();
    const tanlanganKategoriya = kategoriyaTanlovi.value;
    const sevimlilar = sevimlilarRoyxati();

    // filter shartlarga mos avtomobillardan yangi massiv yasaydi
    const filtrlangan = avtomobillar.filter((avto) => {
        const nomiMos = avto.nomi.toLowerCase().includes(qidiruvMatni);
        const kategoriyaMos = tanlanganKategoriya === "hammasi" || avto.kategoriya === tanlanganKategoriya;
        const sevimliMos = !faqatSevimliBelgisi.checked || sevimlilar.includes(avto.id);
        return nomiMos && kategoriyaMos && sevimliMos;
    });

    chiqar(saralash(filtrlangan, saralashTanlovi.value));
}

qidiruvMaydoni.addEventListener("input", yangila);
kategoriyaTanlovi.addEventListener("change", yangila);
saralashTanlovi.addEventListener("change", yangila);
faqatSevimliBelgisi.addEventListener("change", yangila);

tozalashTugmasi.addEventListener("click", () => {
    qidiruvMaydoni.value = "";
    kategoriyaTanlovi.value = "hammasi";
    saralashTanlovi.value = "standart";
    faqatSevimliBelgisi.checked = false;
    yangila();
});

// ---------- Event delegation: tinglovchi bitta ota konteynerda ----------
konteyner.addEventListener("click", (hodisa) => {
    // closest bosilgan joydan yuqoriga qarab eng yaqin tugmani topadi
    const tugma = hodisa.target.closest("button[data-amal]");
    if (!tugma) {
        return;
    }
    const karta = tugma.closest(".karta");
    const id = Number(karta.dataset.id);

    if (tugma.dataset.amal === "batafsil") {
        // find id bo'yicha bitta avtomobilni topadi
        const avto = avtomobillar.find((element) => element.id === id);
        modalOchish(avto);
    } else if (tugma.dataset.amal === "sevimli") {
        const sevimlimi = sevimliniAlmashtir(id);
        sevimliTugmaniYangila(tugma, sevimlimi);
        if (faqatSevimliBelgisi.checked) {
            yangila();
        }
    }
});

// Sahifa ochilganda birinchi marta chiqarish
yangila();
