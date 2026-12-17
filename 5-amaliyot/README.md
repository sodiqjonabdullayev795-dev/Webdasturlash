# AvtoTop — 5-amaliy ish (Tashqi API va Node.js + Express backend)

Talaba: Sodiqjon Abdullayev, guruh 943-24, variant 1.
Loyiha mavzusi: **AvtoTop** — avtomobil e'lonlari sayti (Chevrolet modellari, Urganch/Xorazm, narxlar namunaviy).

## Tarkibi

- `frontend/` — sayt (index, katalog, ob-havo, aloqa), `js/katalog.js` backend bilan, `js/tashqi-api.js` Open-Meteo bilan ishlaydi.
- `backend/` — Node.js + Express server, ma'lumotlar `data.json` faylida saqlanadi.

## Ishga tushirish

Node.js (LTS) o'rnatilgan bo'lishi kerak.

```
cd backend
npm install
node server.js
```

Keyin brauzerda oching: http://localhost:3000

Server to'xtatilsa, katalog sahifasida «Serverga ulanib bo'lmadi» xabari chiqadi (sahifa qotib qolmaydi).

## Tashqi API

`api-sahifa.html` sahifasi Open-Meteo (kalit talab qilmaydi) dan shahar bo'yicha joriy ob-havoni oladi: harorat, holat, namlik, shamol tezligi.

## REST API — resurs: avtomobillar

| Metod | URL | Tavsif | Javob kodi |
|-------|-----|--------|------------|
| GET | `/api/avtomobillar` | Barcha avtomobillar ro'yxati. `?q=cob` — nomi bo'yicha qidirish | 200 |
| GET | `/api/avtomobillar/:id` | Bitta avtomobil | 200, 404 |
| POST | `/api/avtomobillar` | Yangi avtomobil qo'shish | 201, 400 |
| PUT | `/api/avtomobillar/:id` | Avtomobilni yangilash | 200, 400, 404 |
| DELETE | `/api/avtomobillar/:id` | Avtomobilni o'chirish | 200, 404 |

Tekshiruv qoidalari (POST/PUT): `nomi` majburiy; `kategoriya` — sedan / krossover / xetchbek; `yil` — 1990–2030 oralig'ida butun son; `narx` — musbat son. Noto'g'ri ma'lumotda `400` va `{"xato": "..."}` qaytadi.

### Sinash namunalari (PowerShell)

```
curl.exe http://localhost:3000/api/avtomobillar
curl.exe "http://localhost:3000/api/avtomobillar?q=cob"
curl.exe -X POST http://localhost:3000/api/avtomobillar -H "Content-Type: application/json" -d "{\"nomi\":\"Chevrolet Test\",\"kategoriya\":\"sedan\",\"yil\":2023,\"narx\":120000000}"
curl.exe -X DELETE http://localhost:3000/api/avtomobillar/13
```

(Thunder Client yoki Postman orqali ham sinash mumkin.)

## Eslatma

`node_modules/` va `.env` `.gitignore` ga kiritilgan.
