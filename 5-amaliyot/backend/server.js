// 5-amaliy ish. B qism: AvtoTop REST API (Node.js + Express)
// Ma'lumotlar data.json faylida saqlanadi, shuning uchun server qayta ishga tushsa ham yo'qolmaydi.
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const MALUMOT_FAYLI = path.join(__dirname, "data.json");
const KATEGORIYALAR = ["sedan", "krossover", "xetchbek"];

// cors() boshqa manzildan (masalan, Live Server) kelgan so'rovlarga ruxsat beradi
app.use(cors());
// express.json() so'rov tanasidagi JSON ni o'qib, req.body ga joylaydi
app.use(express.json());
// Frontend ham shu serverdan ochilsin: http://localhost:3000
app.use(express.static(path.join(__dirname, "..", "frontend")));

// ---------- data.json bilan ishlash ----------
function oqi() {
    return JSON.parse(fs.readFileSync(MALUMOT_FAYLI, "utf8"));
}

function yoz(royxat) {
    fs.writeFileSync(MALUMOT_FAYLI, JSON.stringify(royxat, null, 2));
}

// ---------- Tekshiruv ----------
// Kelgan ma'lumotni tekshiradi: xato matnini yoki bo'sh satrni (hammasi to'g'ri) qaytaradi
function tekshir(malumot) {
    if (typeof malumot.nomi !== "string" || malumot.nomi.trim() === "") {
        return "nomi majburiy";
    }
    if (!KATEGORIYALAR.includes(malumot.kategoriya)) {
        return "kategoriya sedan, krossover yoki xetchbek bo'lishi kerak";
    }
    if (!Number.isInteger(malumot.yil) || malumot.yil < 1990 || malumot.yil > 2030) {
        return "yil 1990 va 2030 oralig'idagi butun son bo'lishi kerak";
    }
    if (typeof malumot.narx !== "number" || !(malumot.narx > 0)) {
        return "narx musbat son bo'lishi kerak";
    }
    return "";
}

// Faqat kerakli maydonlardan toza obyekt yasaydi (ortiqcha maydonlar tashlab yuboriladi)
function obyektYasa(malumot, id) {
    return {
        id: id,
        nomi: malumot.nomi.trim(),
        kategoriya: malumot.kategoriya,
        yil: malumot.yil,
        dvigatel: String(malumot.dvigatel || "").trim() || "ko'rsatilmagan",
        narx: malumot.narx,
        mavjud: malumot.mavjud !== false,
        rasm: malumot.rasm || "rasmlar/yangi.svg",
        teglar: Array.isArray(malumot.teglar) ? malumot.teglar : [],
        hudud: String(malumot.hudud || "").trim() || "ko'rsatilmagan",
        tavsif: String(malumot.tavsif || "").trim()
    };
}

// ---------- 1) GET /api/avtomobillar — ro'yxat, ?q= bo'yicha qidiruv ----------
app.get("/api/avtomobillar", (req, res) => {
    const royxat = oqi();
    const q = String(req.query.q || "").trim().toLowerCase();
    if (q === "") {
        return res.json(royxat);
    }
    const topilganlar = royxat.filter((avto) => avto.nomi.toLowerCase().includes(q));
    res.json(topilganlar);
});

// ---------- 2) GET /api/avtomobillar/:id — bitta avtomobil ----------
app.get("/api/avtomobillar/:id", (req, res) => {
    const avto = oqi().find((element) => element.id === Number(req.params.id));
    if (!avto) {
        return res.status(404).json({ xato: "Topilmadi" });
    }
    res.json(avto);
});

// ---------- 3) POST /api/avtomobillar — yangi avtomobil qo'shish ----------
app.post("/api/avtomobillar", (req, res) => {
    const malumot = req.body || {};
    const xato = tekshir(malumot);
    if (xato !== "") {
        return res.status(400).json({ xato: xato });
    }
    const royxat = oqi();
    // yangi id: mavjud id lar ichidagi eng kattasidan 1 ta ko'p
    const yangiId = royxat.reduce((eng, avto) => Math.max(eng, avto.id), 0) + 1;
    const yangi = obyektYasa(malumot, yangiId);
    royxat.push(yangi);
    yoz(royxat);
    res.status(201).json(yangi);
});

// ---------- 4) PUT /api/avtomobillar/:id — avtomobilni yangilash ----------
app.put("/api/avtomobillar/:id", (req, res) => {
    const id = Number(req.params.id);
    const royxat = oqi();
    const indeks = royxat.findIndex((avto) => avto.id === id);
    if (indeks === -1) {
        return res.status(404).json({ xato: "Topilmadi" });
    }
    const malumot = req.body || {};
    const xato = tekshir(malumot);
    if (xato !== "") {
        return res.status(400).json({ xato: xato });
    }
    royxat[indeks] = obyektYasa(malumot, id);
    yoz(royxat);
    res.json(royxat[indeks]);
});

// ---------- 5) DELETE /api/avtomobillar/:id — avtomobilni o'chirish ----------
app.delete("/api/avtomobillar/:id", (req, res) => {
    const id = Number(req.params.id);
    const royxat = oqi();
    const indeks = royxat.findIndex((avto) => avto.id === id);
    if (indeks === -1) {
        return res.status(404).json({ xato: "Topilmadi" });
    }
    royxat.splice(indeks, 1);
    yoz(royxat);
    res.json({ xabar: "O'chirildi", id: id });
});

// ---------- Xatolarni ushlash ----------
// Noto'g'ri JSON kelsa 400, kutilmagan xato bo'lsa 500 qaytaradi
app.use((xato, req, res, next) => {
    if (xato.type === "entity.parse.failed") {
        return res.status(400).json({ xato: "JSON formati noto'g'ri" });
    }
    console.error(xato);
    res.status(500).json({ xato: "Server xatosi" });
});

app.listen(PORT, () => {
    console.log("Server ishga tushdi: http://localhost:" + PORT);
});
