// C qism. Interaktiv komponentlar: mobil menyu, sevimlilar, modal oyna, forma tekshiruvi

// Narxni "150 000 000 so'm" ko'rinishida chiqaradi
function narxniFormatla(son) {
    return son.toLocaleString("ru-RU") + " so'm";
}

// ---------- Mobil menyu (hamburger) ----------
const menyuTugmasi = document.querySelector("#menyu-tugma");
const menyuRoyxati = document.querySelector("#asosiy-menyu");

if (menyuTugmasi && menyuRoyxati) {
    menyuTugmasi.addEventListener("click", () => {
        const ochiqmi = menyuRoyxati.classList.toggle("ochiq");
        menyuTugmasi.setAttribute("aria-expanded", String(ochiqmi));
        menyuTugmasi.setAttribute("aria-label", ochiqmi ? "Menyuni yopish" : "Menyuni ochish");
    });
}

// ---------- Sevimlilar (localStorage da saqlanadi) ----------
const SEVIMLI_KALIT = "avtotop-sevimlilar";

// Saqlangan id lar massivini o'qiydi; xato bo'lsa bo'sh massiv qaytaradi
function sevimlilarniOqish() {
    try {
        const matn = localStorage.getItem(SEVIMLI_KALIT);
        const royxat = matn ? JSON.parse(matn) : [];
        return Array.isArray(royxat) ? royxat : [];
    } catch (xato) {
        return [];
    }
}

let sevimliIdlar = sevimlilarniOqish();

function sevimlilarRoyxati() {
    return sevimliIdlar;
}

// Sarlavhadagi hisoblagichni yangilaydi
function sevimlilarSoniniChiqar() {
    const belgi = document.querySelector("#sevimli-soni");
    if (belgi) {
        belgi.textContent = sevimliIdlar.length;
    }
}

// id sevimlilarda bo'lsa olib tashlaydi, bo'lmasa qo'shadi; yangi holatni (true/false) qaytaradi
function sevimliniAlmashtir(id) {
    if (sevimliIdlar.includes(id)) {
        sevimliIdlar = sevimliIdlar.filter((element) => element !== id);
    } else {
        sevimliIdlar = [...sevimliIdlar, id];
    }
    try {
        localStorage.setItem(SEVIMLI_KALIT, JSON.stringify(sevimliIdlar));
    } catch (xato) {
        // localStorage ishlamasa ham sahifa ishlashda davom etadi
    }
    sevimlilarSoniniChiqar();
    return sevimliIdlar.includes(id);
}

sevimlilarSoniniChiqar();

// ---------- Modal oyna ----------
const modal = document.querySelector("#modal");
let oldingiFokus = null;

// Tanlangan avtomobil ma'lumotlari bilan modalni ochadi (hammasi textContent orqali)
function modalOchish(avto) {
    if (!modal) {
        return;
    }
    const rasm = document.querySelector("#modal-rasm");
    rasm.src = avto.rasm;
    rasm.alt = avto.nomi + " avtomobilining tasviri";
    document.querySelector("#modal-sarlavha").textContent = avto.nomi;
    document.querySelector("#modal-tavsif").textContent = avto.tavsif;
    document.querySelector("#modal-narx").textContent = "Namunaviy narx: " + narxniFormatla(avto.narx);

    const malumotRoyxati = document.querySelector("#modal-malumot");
    malumotRoyxati.textContent = "";
    const satrlar = [
        ["Kategoriya", avto.kategoriya],
        ["Ishlab chiqarilgan yili", avto.yil],
        ["Dvigatel", avto.dvigatel],
        ["Hudud", avto.hudud],
        ["Holati", avto.mavjud ? "Mavjud" : "Sotilgan"],
        ["Teglar", avto.teglar.length > 0 ? avto.teglar.join(", ") : "—"]
    ];
    satrlar.forEach(([nom, qiymat]) => {
        const element = document.createElement("li");
        const qalin = document.createElement("strong");
        qalin.textContent = nom + ":";
        element.append(qalin, " " + qiymat);
        malumotRoyxati.append(element);
    });

    oldingiFokus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-ochiq");
    document.querySelector("#modal-yopish").focus();
}

function modalYopish() {
    modal.hidden = true;
    document.body.classList.remove("modal-ochiq");
    if (oldingiFokus) {
        oldingiFokus.focus();
    }
}

if (modal) {
    // 1) × tugmasi
    document.querySelector("#modal-yopish").addEventListener("click", modalYopish);
    // 2) fon ustiga bosish (oynaning o'ziga emas)
    modal.addEventListener("click", (hodisa) => {
        if (hodisa.target === modal) {
            modalYopish();
        }
    });
    // 3) Escape tugmasi
    document.addEventListener("keydown", (hodisa) => {
        if (hodisa.key === "Escape" && !modal.hidden) {
            modalYopish();
        }
    });
}

// ---------- Forma tekshiruvi (aloqa.html) ----------
const aloqaForma = document.querySelector("#aloqa-forma");

// Har bir maydon uchun alohida tekshiruv: xato matnini yoki bo'sh satrni qaytaradi
const tekshiruvlar = {
    ism(maydon) {
        const qiymat = maydon.value.trim();
        if (qiymat === "") {
            return "Ism-familiyangizni kiriting.";
        }
        if (qiymat.length < 3) {
            return "Ism-familiya kamida 3 ta belgidan iborat bo'lsin.";
        }
        return "";
    },
    email(maydon) {
        const qiymat = maydon.value.trim();
        if (qiymat === "") {
            return "Elektron pochtani kiriting.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(qiymat)) {
            return "Elektron pochta formati noto'g'ri. Masalan: vali@example.com";
        }
        return "";
    },
    telefon(maydon) {
        const qiymat = maydon.value.trim();
        if (qiymat === "") {
            return "Telefon raqamini kiriting.";
        }
        if (!/^\+998[0-9]{9}$/.test(qiymat)) {
            return "Raqam +998 bilan boshlanib, 9 ta raqam bilan davom etsin. Masalan: +998901234567";
        }
        return "";
    },
    model(maydon) {
        return maydon.value === "" ? "Qiziqqan avtomobilni tanlang." : "";
    },
    izoh(maydon) {
        const uzunlik = maydon.value.trim().length;
        if (uzunlik === 0) {
            return "Izohni yozing.";
        }
        if (uzunlik < 10) {
            return "Izoh kamida 10 ta belgidan iborat bo'lsin.";
        }
        if (uzunlik > 500) {
            return "Izoh 500 ta belgidan oshmasin.";
        }
        return "";
    },
    rozilik(maydon) {
        return maydon.checked ? "" : "Davom etish uchun rozilik belgisini qo'ying.";
    }
};

// Bitta maydonni tekshiradi, xato matnini maydon ostida ko'rsatadi; to'g'ri bo'lsa true qaytaradi
function maydonniTekshir(maydon) {
    const xabar = tekshiruvlar[maydon.id](maydon);
    document.querySelector("#" + maydon.id + "-xato").textContent = xabar;
    maydon.classList.toggle("xato-maydon", xabar !== "");
    maydon.setAttribute("aria-invalid", String(xabar !== ""));
    return xabar === "";
}

if (aloqaForma) {
    const maydonlar = aloqaForma.querySelectorAll("[data-tekshir]");
    const muvaffaqiyatXabari = document.querySelector("#muvaffaqiyat");

    aloqaForma.addEventListener("submit", (hodisa) => {
        hodisa.preventDefault();
        muvaffaqiyatXabari.hidden = true;

        let hammasiTogri = true;
        let birinchiXato = null;
        maydonlar.forEach((maydon) => {
            if (!maydonniTekshir(maydon)) {
                hammasiTogri = false;
                if (birinchiXato === null) {
                    birinchiXato = maydon;
                }
            }
        });

        if (!hammasiTogri) {
            birinchiXato.focus();
            return;
        }

        muvaffaqiyatXabari.textContent = "Arizangiz qabul qilindi. Tez orada siz bilan bog'lanamiz.";
        muvaffaqiyatXabari.hidden = false;
        aloqaForma.reset();
    });

    // Xato ko'rsatilgan maydon to'g'rilanayotganda xabar o'zi yangilanib turadi
    const jonliTekshiruv = (hodisa) => {
        if (hodisa.target.matches("[data-tekshir]") && hodisa.target.classList.contains("xato-maydon")) {
            maydonniTekshir(hodisa.target);
        }
    };
    aloqaForma.addEventListener("input", jonliTekshiruv);
    aloqaForma.addEventListener("change", jonliTekshiruv);
}

