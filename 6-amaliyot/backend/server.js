// 6-amaliy ish: AvtoTop REST API, ma'lumotlar MySQL bazasida
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

// JOIN: kategoriya nomi bilan birga olish uchun umumiy so'rov qismi
const TANLASH = `SELECT a.id, a.nomi, k.nomi AS kategoriya, a.yil, a.dvigatel, a.narx,
                        a.mavjud, a.rasm, a.teglar, a.hudud, a.tavsif
                 FROM avtomobillar a
                 INNER JOIN kategoriyalar k ON a.kategoriya_id = k.id`;

// DB qatorini frontend kutadigan ko'rinishga o'tkazadi
function qatorniTayyorla(q) {
    return {
        id: q.id,
        nomi: q.nomi,
        kategoriya: q.kategoriya,
        yil: q.yil,
        dvigatel: q.dvigatel,
        narx: Number(q.narx),
        mavjud: Boolean(q.mavjud),
        rasm: q.rasm,
        teglar: q.teglar ? q.teglar.split(",").map((t) => t.trim()).filter(Boolean) : [],
        hudud: q.hudud,
        tavsif: q.tavsif || ""
    };
}

// Tekshiruv: xato matni yoki "" qaytaradi
function tekshir(m) {
    if (typeof m.nomi !== "string" || m.nomi.trim() === "") return "nomi majburiy";
    if (typeof m.kategoriya !== "string" || m.kategoriya.trim() === "") return "kategoriya majburiy";
    if (!Number.isInteger(m.yil) || m.yil < 1990 || m.yil > 2030) {
        return "yil 1990 va 2030 oralig'idagi butun son bo'lishi kerak";
    }
    if (typeof m.narx !== "number" || !Number.isFinite(m.narx) || m.narx <= 0) {
        return "narx musbat son bo'lishi kerak";
    }
    return "";
}

// Kategoriya nomi bo'yicha id topadi (parametrli so'rov)
async function kategoriyaIdsi(nomi) {
    const [qatorlar] = await pool.query("SELECT id FROM kategoriyalar WHERE nomi = ?", [nomi]);
    return qatorlar.length > 0 ? qatorlar[0].id : null;
}

// Barcha so'rovlar uchun xatoni bir joyda qayta ishlash:
// mijozga umumiy xabar, texnik tafsilot faqat server konsoliga
function serverXatosi(res, xato) {
    console.error("Server xatosi:", xato);
    res.status(500).json({ xato: "Server xatosi" });
}

// GET /api/kategoriyalar
app.get("/api/kategoriyalar", async (req, res) => {
    try {
        const [qatorlar] = await pool.query("SELECT id, nomi, tavsif FROM kategoriyalar ORDER BY id");
        res.json(qatorlar);
    } catch (xato) {
        serverXatosi(res, xato);
    }
});

// GET /api/avtomobillar  (?q= bo'lsa LIKE bilan qidiradi)
app.get("/api/avtomobillar", async (req, res) => {
    try {
        const q = String(req.query.q || "").trim();
        let qatorlar;
        if (q !== "") {
            [qatorlar] = await pool.query(`${TANLASH} WHERE a.nomi LIKE ? ORDER BY a.id`, [`%${q}%`]);
        } else {
            [qatorlar] = await pool.query(`${TANLASH} ORDER BY a.id`);
        }
        res.json(qatorlar.map(qatorniTayyorla));
    } catch (xato) {
        serverXatosi(res, xato);
    }
});

// GET /api/avtomobillar/:id
app.get("/api/avtomobillar/:id", async (req, res) => {
    try {
        const [qatorlar] = await pool.query(`${TANLASH} WHERE a.id = ?`, [req.params.id]);
        if (qatorlar.length === 0) return res.status(404).json({ xato: "Topilmadi" });
        res.json(qatorniTayyorla(qatorlar[0]));
    } catch (xato) {
        serverXatosi(res, xato);
    }
});

// POST /api/avtomobillar
app.post("/api/avtomobillar", async (req, res) => {
    try {
        const m = req.body || {};
        const xato = tekshir(m);
        if (xato) return res.status(400).json({ xato });
        const kategoriyaId = await kategoriyaIdsi(m.kategoriya);
        if (kategoriyaId === null) return res.status(400).json({ xato: "bunday kategoriya yo'q" });

        const [natija] = await pool.query(
            `INSERT INTO avtomobillar (nomi, kategoriya_id, yil, dvigatel, narx, mavjud, hudud, rasm, teglar, tavsif)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                m.nomi.trim(), kategoriyaId, m.yil,
                m.dvigatel || "ko'rsatilmagan", m.narx, m.mavjud !== false,
                m.hudud || "ko'rsatilmagan", m.rasm || "rasmlar/yangi.svg",
                Array.isArray(m.teglar) ? m.teglar.join(", ") : "", m.tavsif || ""
            ]
        );
        const [qatorlar] = await pool.query(`${TANLASH} WHERE a.id = ?`, [natija.insertId]);
        res.status(201).json(qatorniTayyorla(qatorlar[0]));
    } catch (xato) {
        serverXatosi(res, xato);
    }
});

// PUT /api/avtomobillar/:id
app.put("/api/avtomobillar/:id", async (req, res) => {
    try {
        const m = req.body || {};
        const xato = tekshir(m);
        if (xato) return res.status(400).json({ xato });
        const kategoriyaId = await kategoriyaIdsi(m.kategoriya);
        if (kategoriyaId === null) return res.status(400).json({ xato: "bunday kategoriya yo'q" });

        const [natija] = await pool.query(
            `UPDATE avtomobillar
             SET nomi = ?, kategoriya_id = ?, yil = ?, dvigatel = ?, narx = ?, mavjud = ?, hudud = ?, tavsif = ?
             WHERE id = ?`,
            [
                m.nomi.trim(), kategoriyaId, m.yil, m.dvigatel || "ko'rsatilmagan", m.narx,
                m.mavjud !== false, m.hudud || "ko'rsatilmagan", m.tavsif || "", req.params.id
            ]
        );
        if (natija.affectedRows === 0) return res.status(404).json({ xato: "Topilmadi" });
        const [qatorlar] = await pool.query(`${TANLASH} WHERE a.id = ?`, [req.params.id]);
        res.json(qatorniTayyorla(qatorlar[0]));
    } catch (xato) {
        serverXatosi(res, xato);
    }
});

// DELETE /api/avtomobillar/:id
app.delete("/api/avtomobillar/:id", async (req, res) => {
    try {
        const [natija] = await pool.query("DELETE FROM avtomobillar WHERE id = ?", [req.params.id]);
        if (natija.affectedRows === 0) return res.status(404).json({ xato: "Topilmadi" });
        res.json({ xabar: "O'chirildi", id: Number(req.params.id) });
    } catch (xato) {
        serverXatosi(res, xato);
    }
});

// Noto'g'ri JSON kelganda
app.use((xato, req, res, next) => {
    if (xato.type === "entity.parse.failed") {
        return res.status(400).json({ xato: "JSON formati noto'g'ri" });
    }
    console.error("Server xatosi:", xato);
    res.status(500).json({ xato: "Server xatosi" });
});

app.listen(PORT, () => {
    console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});
