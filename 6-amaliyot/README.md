# AvtoTop — 6-amaliy ish (MySQL ma'lumotlar bazasi va deploy)

Talaba: Sodiqjon Abdullayev, guruh 943-24, variant 1.
Mavzu: **AvtoTop** — avtomobil e'lonlari sayti (narxlar namunaviy).

**Jonli sayt (GitHub Pages, faqat frontend):**
https://sodiqjonabdullayev795-dev.github.io/Webdasturlash/6-amaliyot/frontend/index.html
(GitHub Pages Node.js serverni ishga tushira olmaydi, shuning uchun jonli saytda katalog «Serverga ulanib bo'lmadi» xabarini ko'rsatadi. To'liq ishlashi uchun backend va baza kompyuterda ishlab turishi kerak.)

## Papkalar

- `database/` — `schema.sql` (jadvallar), `seed.sql` (ma'lumotlar), `queries.sql` (SQL so'rovlar)
- `backend/` — Express + mysql2 server (`server.js`, `db.js`, `.env.example`)
- `frontend/` — sayt

## Baza sxemasi

Ikki jadval, **1:N** aloqa: bitta kategoriyada ko'p avtomobil bo'lishi mumkin.

```
kategoriyalar (1) ────< avtomobillar (N)
```

**kategoriyalar:** `id` (PK, AUTO_INCREMENT), `nomi` VARCHAR(50) NOT NULL UNIQUE, `tavsif` VARCHAR(255)

**avtomobillar:** `id` (PK, AUTO_INCREMENT), `nomi` VARCHAR(100) NOT NULL, `kategoriya_id` INT NOT NULL (**FK → kategoriyalar.id**), `yil` SMALLINT, `dvigatel` VARCHAR(50), `narx` DECIMAL(12,2) NOT NULL, `mavjud` BOOLEAN, `hudud` VARCHAR(100), `rasm` VARCHAR(255), `teglar` VARCHAR(255), `tavsif` TEXT, `yaratilgan` DATETIME DEFAULT CURRENT_TIMESTAMP

Seed: kategoriyalar — 4 ta, avtomobillar — 16 ta.

## Bazani yaratish (XAMPP + phpMyAdmin)

1. XAMPP Control Panel'da **Apache** va **MySQL** ni Start qiling.
2. http://localhost/phpmyadmin ni oching.
3. **SQL** bo'limiga `database/schema.sql` mazmunini qo'yib, **Go** bosing (avtotop bazasi va jadvallar yaratiladi).
4. Xuddi shunday `database/seed.sql` ni ishga tushiring.
5. `database/queries.sql` dagi so'rovlarni birma-bir sinab ko'rish mumkin.

Terminaldan: `mysql -u root < database/schema.sql` va `mysql -u root < database/seed.sql`.

## Serverni ishga tushirish

```
cd backend
npm install
copy .env.example .env
node server.js
```

`.env` faylida MySQL parolingiz bo'lsa, `DB_PASSWORD=` ga yozing (XAMPP'da odatda bo'sh). Brauzerda: http://localhost:3000

`.env` GitHub'ga yuklanmaydi (`.gitignore`), `.env.example` yuklanadi.

## Endpointlar

| Metod | URL | Tavsif | Javob kodi |
|-------|-----|--------|------------|
| GET | `/api/avtomobillar` | Ro'yxat (JOIN bilan kategoriya nomi). `?q=` — LIKE bilan qidiruv | 200, 500 |
| GET | `/api/avtomobillar/:id` | Bitta avtomobil | 200, 404, 500 |
| POST | `/api/avtomobillar` | Yangi avtomobil qo'shish | 201, 400, 500 |
| PUT | `/api/avtomobillar/:id` | Yangilash | 200, 400, 404, 500 |
| DELETE | `/api/avtomobillar/:id` | O'chirish | 200, 404, 500 |
| GET | `/api/kategoriyalar` | Kategoriyalar ro'yxati | 200, 500 |

## Xavfsizlik

- Barcha so'rovlar parametrli (`?` belgisi) — SQL injection'dan himoya.
- Baza paroli `.env` da, kodda emas.
- Xatoda mijozga faqat «Server xatosi» (500) qaytadi, tafsilot server konsolida.

## Deploy (GitHub Pages)

Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`. Har `git push` dan keyin sayt avtomatik yangilanadi (CI/CD).
