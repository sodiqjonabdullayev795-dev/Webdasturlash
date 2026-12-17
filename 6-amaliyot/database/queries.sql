USE avtotop;

-- 1. WHERE + ORDER BY + LIMIT: sotuvdagi eng arzon 5 ta avtomobil
SELECT nomi, yil, narx FROM avtomobillar WHERE mavjud = TRUE ORDER BY narx ASC LIMIT 5;

-- 2. WHERE (ikki shart): 2021-yildan keyingi va 150 mln so'mgacha bo'lgan avtomobillar
SELECT nomi, yil, narx FROM avtomobillar WHERE yil >= 2021 AND narx <= 150000000 ORDER BY yil DESC;

-- 3. LIKE: nomida "Nexia" so'zi bor avtomobillar
SELECT id, nomi, yil FROM avtomobillar WHERE nomi LIKE '%Nexia%';

-- 4. LIKE: Urganch hududidagi e'lonlar
SELECT nomi, hudud FROM avtomobillar WHERE hudud LIKE 'Urganch%';

-- 5. COUNT: jami avtomobillar soni
SELECT COUNT(*) AS jami FROM avtomobillar;

-- 6. AVG, MAX, MIN, SUM: narx statistikasi
SELECT AVG(narx) AS ortacha, MAX(narx) AS eng_qimmat, MIN(narx) AS eng_arzon, SUM(narx) AS umumiy FROM avtomobillar;

-- 7. COUNT + GROUP BY + HAVING: har bir yil bo'yicha soni (bittadan ko'p bo'lganlari)
SELECT yil, COUNT(*) AS soni FROM avtomobillar GROUP BY yil HAVING COUNT(*) > 1 ORDER BY yil;

-- 8. INNER JOIN: avtomobillar kategoriya nomi bilan
SELECT a.id, a.nomi, k.nomi AS kategoriya, a.narx
FROM avtomobillar a INNER JOIN kategoriyalar k ON a.kategoriya_id = k.id
ORDER BY a.id;

-- 9. LEFT JOIN + GROUP BY: har bir kategoriyadagi avtomobillar soni (bo'sh kategoriya ham chiqadi)
SELECT k.nomi AS kategoriya, COUNT(a.id) AS soni, AVG(a.narx) AS ortacha_narx
FROM kategoriyalar k LEFT JOIN avtomobillar a ON a.kategoriya_id = k.id
GROUP BY k.id, k.nomi ORDER BY soni DESC;

-- 10. Qism so'rov: o'rtacha narxdan qimmat avtomobillar
SELECT nomi, narx FROM avtomobillar WHERE narx > (SELECT AVG(narx) FROM avtomobillar) ORDER BY narx DESC;

-- 11. UPDATE (WHERE bilan): Spark 2 ni sotuvga chiqarish va narxini tushirish
UPDATE avtomobillar SET mavjud = TRUE, narx = 70000000 WHERE nomi = 'Chevrolet Spark 2';

-- 12. DELETE (WHERE bilan): 2012-yildan eski va sotilgan e'lonlarni o'chirish
DELETE FROM avtomobillar WHERE yil < 2012 AND mavjud = FALSE;
