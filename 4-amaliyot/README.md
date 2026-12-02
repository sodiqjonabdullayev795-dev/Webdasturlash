# 4-amaliy ish — Semestr loyihasini JavaScript bilan jonlantirish

**Talaba:** Abdullayev Sodiqjon
**Guruh:** 943-24

## Loyiha mavzusi

**AvtoTop** — avtomobil e'lonlari sayti. 2-amaliy ishdagi sayt JavaScript yordamida jonlantirildi: avtomobillar katalogi massivdan chiqariladi, qidiruv, filtr va saralash ishlaydi, kartalar modal oynada ochiladi, forma tekshiriladi. Narxlar va e'lonlar namunaviy.

## Sahifalar

| Fayl | Vazifasi |
|------|----------|
| `index.html` | Bosh sahifa |
| `katalog.html` | Ma'lumotlar JS orqali chiqadigan sahifa (statistika, qidiruv, filtr, saralash, modal) |
| `aloqa.html` | Tekshiriladigan ariza formasi |
| `css/style.css` | Barcha uslublar |
| `js/data.js` | Avtomobillar massivi (12 ta obyekt) va statistika |
| `js/katalog.js` | Kartalarni chiqarish, qidiruv, filtr, saralash |
| `js/ui.js` | Modal, forma tekshiruvi, mobil menyu, sevimlilar |
| `rasmlar/` | 12 ta avtomobil rasmi (SVG, jami 38 KB) |

## Qo'shilgan imkoniyatlar

**A qism — ma'lumotlar**
- `data.js` da 12 ta obyektdan iborat `avtomobillar` massivi. Har bir obyektda 11 ta xususiyat: `id`, `nomi`, `kategoriya`, `yil`, `dvigatel`, `narx`, `mavjud` (true/false), `rasm`, `teglar` (massiv), `hudud`, `tavsif`.
- Statistika bloki: jami e'lonlar soni, o'rtacha narx, eng qimmat avtomobil nomi.

**B qism — DOM**
- Kartalar HTML'da yozilmagan, `createElement` orqali massivdan yaratiladi.
- Qidiruv (`input` hodisasi, katta-kichik harf farqlanmaydi), kategoriya filtri (`change`), saralash (narx o'sish/kamayish, alifbo tartibi), «Faqat sevimlilar» filtri. Hammasi birgalikda ishlaydi.
- Natija topilmasa «Hech narsa topilmadi» xabari chiqadi, ko'rsatilayotgan elementlar soni yangilanib turadi.
- Matnlar `textContent` orqali chiqariladi, `innerHTML` ishlatilmagan.

**C qism — interaktiv komponentlar**
- Modal oyna: «Batafsil» tugmasi bilan ochiladi; × tugmasi, fon ustiga bosish va Escape bilan yopiladi.
- Event delegation: karta tugmalari uchun tinglovchi bitta ota konteynerga (`#katalog-royxati`) qo'yilgan.
- Forma tekshiruvi (`aloqa.html`): `preventDefault()`, har bir maydon ostida xato matni (bo'sh maydon, email formati, telefon `+998XXXXXXXXX`, matn uzunligi). To'g'ri bo'lsa muvaffaqiyat xabari chiqadi va forma tozalanadi.
- Tanlov komponentlari: mobil menyu (hamburger) va «Sevimlilar» (hisoblagich bilan, `localStorage` da saqlanadi).

## Ishlatilgan massiv metodlari

| Metod | Qayerda |
|-------|---------|
| `map` | `js/katalog.js` — kategoriyalarni ajratish (25-qator), teglardan `span` yasash (68-qator) |
| `filter` | `js/katalog.js` — `yangila()` ichida qidiruv va filtr (131-qator); `js/ui.js` — sevimlidan olib tashlash (51-qator) |
| `reduce` | `js/data.js` — jami soni, narxlar yig'indisi, eng yuqori narx (164, 166, 169-qatorlar) |
| `sort` | `js/katalog.js` — `saralash()` funksiyasi (115, 117, 119-qatorlar) |
| `find` | `js/data.js` — eng qimmat avtomobil (170-qator); `js/katalog.js` — modal uchun id bo'yicha topish (166-qator) |

## Ishga tushirish

`katalog.html` yoki `index.html` ni brauzerda oching, natijalar sahifada ko'rinadi. Konsolda (F12 → Console) xato yo'q.
