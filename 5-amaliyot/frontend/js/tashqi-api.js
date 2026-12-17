// 5-amaliy ish. A qism: tashqi API (Open-Meteo, kalitsiz ochiq API) bilan ishlash
// async/await va fetch yordamida shahar bo'yicha joriy ob-havo olinadi.

const GEOKODLASH_MANZIL = "https://geocoding-api.open-meteo.com/v1/search";
const OBHAVO_MANZIL = "https://api.open-meteo.com/v1/forecast";

const obHavoForma = document.querySelector("#obhavo-forma");
const shaharMaydoni = document.querySelector("#shahar");
const qidirishTugmasi = document.querySelector("#qidirish-tugma");
const holatBelgisi = document.querySelector("#holat");
const natijaJoyi = document.querySelector("#natija");

// Ob-havo kodini (WMO) o'zbekcha matnga aylantiradi
function obHavoMatni(kod) {
    if (kod === 0) {
        return "Ochiq osmon";
    }
    if (kod <= 3) {
        return "Qisman bulutli";
    }
    if (kod === 45 || kod === 48) {
        return "Tuman";
    }
    if (kod >= 51 && kod <= 57) {
        return "Mayda yomg'ir";
    }
    if (kod >= 61 && kod <= 67) {
        return "Yomg'ir";
    }
    if ((kod >= 71 && kod <= 77) || kod === 85 || kod === 86) {
        return "Qor";
    }
    if (kod >= 80 && kod <= 82) {
        return "Jala";
    }
    if (kod >= 95) {
        return "Momaqaldiroq";
    }
    return "Noma'lum (kod " + kod + ")";
}

// Haydovchi uchun qisqa maslahat (loyiha mavzusiga mos)
function maslahatBer(harorat, kod) {
    if (kod >= 95) {
        return "Momaqaldiroq kutilmoqda: iloji bo'lsa yo'lga chiqmang.";
    }
    if ((kod >= 71 && kod <= 77) || harorat <= 0) {
        return "Yo'l sirpanchiq bo'lishi mumkin: sekin haydang va masofani saqlang.";
    }
    if ((kod >= 51 && kod <= 67) || (kod >= 80 && kod <= 82)) {
        return "Yomg'irda tormoz yo'li uzayadi: masofani ko'proq saqlang.";
    }
    if (kod === 45 || kod === 48) {
        return "Tuman: past nurli faralarni yoqing.";
    }
    if (harorat >= 35) {
        return "Jazirama: shinalar bosimi va sovutish suyuqligini tekshiring.";
    }
    return "Ob-havo haydash uchun qulay.";
}

// Natijani karta ko'rinishida chiqaradi (hammasi textContent orqali)
function natijaniChiqar(joy, hozirgi) {
    natijaJoyi.textContent = "";

    const karta = document.createElement("article");
    karta.className = "card obhavo-karta";

    const sarlavha = document.createElement("h3");
    const qismlar = [joy.name, joy.admin1, joy.country].filter((qism) => qism);
    sarlavha.textContent = qismlar.join(", ");

    const maydonlar = [
        ["Harorat", hozirgi.temperature_2m + " °C"],
        ["Holat", obHavoMatni(hozirgi.weather_code)],
        ["Namlik", hozirgi.relative_humidity_2m + " %"],
        ["Shamol tezligi", hozirgi.wind_speed_10m + " km/soat"]
    ];
    const royxat = document.createElement("ul");
    maydonlar.forEach(([nom, qiymat]) => {
        const element = document.createElement("li");
        const qalin = document.createElement("strong");
        qalin.textContent = nom + ":";
        element.append(qalin, " " + qiymat);
        royxat.append(element);
    });

    const maslahat = document.createElement("p");
    maslahat.className = "maslahat";
    maslahat.textContent = "Haydovchiga maslahat: " + maslahatBer(hozirgi.temperature_2m, hozirgi.weather_code);

    karta.append(sarlavha, royxat, maslahat);
    natijaJoyi.append(karta);
}

// Asosiy funksiya: 1) shahar koordinatalarini topadi, 2) shu joyning ob-havosini oladi
async function obHavoniOl(shahar) {
    holatBelgisi.textContent = "Yuklanmoqda...";
    qidirishTugmasi.disabled = true;
    natijaJoyi.textContent = "";

    try {
        const geoJavob = await fetch(
            GEOKODLASH_MANZIL + "?name=" + encodeURIComponent(shahar) + "&count=1&language=en&format=json"
        );
        // fetch 404 yoki 500 da xato tashlamaydi, shuning uchun response.ok tekshiriladi
        if (!geoJavob.ok) {
            throw new Error("Shahar qidirishda xatolik (kod " + geoJavob.status + ")");
        }
        const geoMalumot = await geoJavob.json();
        if (!geoMalumot.results || geoMalumot.results.length === 0) {
            throw new Error("«" + shahar + "» nomli joy topilmadi");
        }
        const joy = geoMalumot.results[0];

        const obHavoJavob = await fetch(
            OBHAVO_MANZIL +
                "?latitude=" + joy.latitude +
                "&longitude=" + joy.longitude +
                "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto"
        );
        if (!obHavoJavob.ok) {
            throw new Error("Ob-havo olishda xatolik (kod " + obHavoJavob.status + ")");
        }
        const obHavoMalumot = await obHavoJavob.json();

        natijaniChiqar(joy, obHavoMalumot.current);
        holatBelgisi.textContent = "";
    } catch (xato) {
        // TypeError: internet yo'q yoki tarmoq xatosi; boshqa xatolar o'z matni bilan chiqadi
        if (xato instanceof TypeError) {
            holatBelgisi.textContent = "Xatolik: internetga ulanib bo'lmadi. Ulanishni tekshirib, qayta urining.";
        } else {
            holatBelgisi.textContent = "Xatolik: " + xato.message;
        }
    } finally {
        qidirishTugmasi.disabled = false;
    }
}

obHavoForma.addEventListener("submit", (hodisa) => {
    hodisa.preventDefault();
    const shahar = shaharMaydoni.value.trim();
    if (shahar === "") {
        holatBelgisi.textContent = "Shahar nomini kiriting.";
        return;
    }
    obHavoniOl(shahar);
});

