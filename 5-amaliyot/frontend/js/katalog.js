// 5-amaliy ish. C qism: katalog endi ma'lumotlarni o'z REST API'idan (backend) oladi
// Bu fayl ui.js dan keyin ulanadi (narxniFormatla, modalOchish, sevimlilar funksiyalari shu yerda).

const API_MANZIL = "http://localhost:3000/api/avtomobillar";

// Serverdan kelgan ro'yxat shu o'zgaruvchida turadi (data.js endi yo'q)
let avtomobillar = [];

const konteyner = document.querySelector("#katalog-royxati");
const qidiruvMaydoni = document.querySelector("#qidiruv");
const kategoriyaTanlovi = document.querySelector("#kategoriya");
const saralashTanlovi = document.querySelector("#saralash");
const faqatSevimliBelgisi = document.querySelector("#faqat-sevimli");
const tozalashTugmasi = document.querySelector("#tozalash");
const natijaSoni = document.querySelector("#natija-soni");
const jamiSoniBelgisi = document.querySelector("#jami-soni-natija");
const boshXabar = document.querySelector("#bosh-xabar");
const yuklanishHolati = document.querySelector("#yuklanish-holati");
const serverXatosiBelgisi = document.querySelector("#server-xato");

const yangiForma = document.querySelector("#yangi-forma");
const formaXabari = document.querySelector("#forma-xabari");

// ---------- Yordamchi funksiyalar ----------
function birinchiHarfKatta(matn) {
    return matn.charAt(0).toUpperCase() + matn.slice(1);
}

// fetch tarmoq xatosi bilan tugasa (server o'chiq), TypeError tashlaydi
function xatoMatni(xato) {
    if (xato instanceof TypeError) {
        return "Serverga ulanib bo'lmadi. backend papkasida «node server.js» buyrug'ini ishga tushiring.";
    }
    return "Xatolik: " + xato.message;
}

// ---------- Statistika (reduce va find bilan) ----------
function statistikaniChiqar() {
    const jami = avtomobillar.reduce((son) => son + 1, 0);
    const yigindi = avtomobillar.reduce((summa, avto) => summa + avto.narx, 0);
    const ortacha = jami === 0 ? 0 : Math.round(yigindi / jami);
    const eng = avtomobillar.reduce((maks, avto) => (avto.narx > maks ? avto.narx : maks), 0);
    const engQimmat = avtomobillar.find((avto) => avto.narx === eng);

    document.querySelector("#stat-jami").textContent = jami;
    document.querySelector("#stat-ortacha").textContent = narxniFormatla(ortacha);
    document.querySelector("#stat-qimmat").textContent = engQimmat ? engQimmat.nomi : "—";
    jamiSoniBelgisi.textContent = jami;
}

// ---------- Kategoriyalar tanlovini ro'yxatdan to'ldirish ----------
function kategoriyalarniToldir() {
    const tanlangan = kategoriyaTanlovi.value;
    kategoriyaTanlovi.textContent = "";

    const hammasi = document.createElement("option");
    hammasi.value = "hammasi";
    hammasi.textContent = "Hammasi";
    kategoriyaTanlovi.append(hammasi);

    // map kategoriyalarni ajratib oladi, Set takrorlarini olib tashlaydi
    const kategoriyalar = [...new Set(avtomobillar.map((avto) => avto.kategoriya))];
    kategoriyalar.forEach((kategoriya) => {
        const variant = document.createElement("option");
        variant.value = kategoriya;
        variant.textContent = birinchiHarfKatta(kategoriya);
        kategoriyaTanlovi.append(variant);
    });

    // Oldin tanlangan kategoriya hali bor bo'lsa, uni qaytarib qo'yamiz
    kategoriyaTanlovi.value = kategoriyalar.includes(tanlangan) ? tanlangan : "hammasi";
}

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

    const ochirishTugma = document.createElement("button");
    ochirishTugma.type = "button";
    ochirishTugma.className = "btn btn-ochirish";
    ochirishTugma.dataset.amal = "ochirish";
    ochirishTugma.textContent = "O'chirish";

    tugmalar.append(batafsilTugma, sevimliTugma, ochirishTugma);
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
    // server xatosi ko'rsatilayotgan bo'lsa, «Hech narsa topilmadi» chiqmasin
    boshXabar.hidden = royxat.length !== 0 || !serverXatosiBelgisi.hidden;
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

// ---------- GET: ro'yxatni serverdan o'qish ----------
async function royxatniYukla() {
    yuklanishHolati.textContent = "Yuklanmoqda...";
    yuklanishHolati.hidden = false;
    try {
        const javob = await fetch(API_MANZIL);
        if (!javob.ok) {
            throw new Error("Server " + javob.status + " kodli javob qaytardi");
        }
        avtomobillar = await javob.json();
        serverXatosiBelgisi.hidden = true;
    } catch (xato) {
        // Server o'chiq yoki xato qaytardi: sahifa «qotib» qolmaydi, tushunarli xabar chiqadi
        avtomobillar = [];
        serverXatosiBelgisi.textContent = xatoMatni(xato);
        serverXatosiBelgisi.hidden = false;
    } finally {
        yuklanishHolati.hidden = true;
    }
    kategoriyalarniToldir();
    statistikaniChiqar();
    yangila();
}

// ---------- POST: yangi avtomobil qo'shish ----------
function formaXabariniKorsat(matn, xatomi) {
    formaXabari.textContent = matn;
    formaXabari.className = xatomi ? "forma-xabari xato-blok" : "forma-xabari muvaffaqiyat";
    formaXabari.hidden = matn === "";
}

yangiForma.addEventListener("submit", async (hodisa) => {
    hodisa.preventDefault();
    formaXabariniKorsat("", false);

    const malumot = {
        nomi: document.querySelector("#yangi-nomi").value.trim(),
        kategoriya: document.querySelector("#yangi-kategoriya").value,
        yil: Number(document.querySelector("#yangi-yil").value),
        dvigatel: document.querySelector("#yangi-dvigatel").value.trim(),
        narx: Number(document.querySelector("#yangi-narx").value),
        hudud: document.querySelector("#yangi-hudud").value.trim(),
        mavjud: document.querySelector("#yangi-mavjud").checked
    };

    try {
        const javob = await fetch(API_MANZIL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(malumot)
        });
        const natija = await javob.json();
        if (!javob.ok) {
            // 400 xatoda server yuborgan xabarni foydalanuvchiga ko'rsatamiz
            formaXabariniKorsat("Xato: " + natija.xato, true);
            return;
        }
        formaXabariniKorsat("«" + natija.nomi + "» qo'shildi.", false);
        yangiForma.reset();
        await royxatniYukla();
    } catch (xato) {
        formaXabariniKorsat(xatoMatni(xato), true);
    }
});

// ---------- Filtr hodisalari ----------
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
konteyner.addEventListener("click", async (hodisa) => {
    // closest bosilgan joydan yuqoriga qarab eng yaqin tugmani topadi
    const tugma = hodisa.target.closest("button[data-amal]");
    if (!tugma) {
        return;
    }
    const karta = tugma.closest(".karta");
    const id = Number(karta.dataset.id);
    const avto = avtomobillar.find((element) => element.id === id);

    if (tugma.dataset.amal === "batafsil") {
        modalOchish(avto);
    } else if (tugma.dataset.amal === "sevimli") {
        const sevimlimi = sevimliniAlmashtir(id);
        sevimliTugmaniYangila(tugma, sevimlimi);
        if (faqatSevimliBelgisi.checked) {
            yangila();
        }
    } else if (tugma.dataset.amal === "ochirish") {
        // DELETE: tasdiqlashdan keyin serverga so'rov yuboriladi
        if (!confirm("«" + avto.nomi + "» ni o'chirmoqchimisiz?")) {
            return;
        }
        try {
            const javob = await fetch(API_MANZIL + "/" + id, { method: "DELETE" });
            if (!javob.ok) {
                const natija = await javob.json();
                throw new Error(natija.xato || "Server " + javob.status + " kodli javob qaytardi");
            }
            if (sevimlilarRoyxati().includes(id)) {
                sevimliniAlmashtir(id);
            }
            await royxatniYukla();
        } catch (xato) {
            serverXatosiBelgisi.textContent = xatoMatni(xato);
            serverXatosiBelgisi.hidden = false;
        }
    }
});

// Sahifa ochilganda ro'yxatni serverdan yuklaymiz
royxatniYukla();

