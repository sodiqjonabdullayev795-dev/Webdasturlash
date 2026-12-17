-- AvtoTop: namunaviy ma'lumotlar (narxlar namunaviy)
USE avtotop;

INSERT INTO kategoriyalar (nomi, tavsif) VALUES
    ('sedan', 'Yopiq yukxonali, kundalik foydalanish uchun avtomobillar'),
    ('krossover', 'Yuqori o''tkazuvchanlikka ega, oilaviy avtomobillar'),
    ('xetchbek', 'Ixcham, shahar ichida qulay avtomobillar'),
    ('minivan', 'Ko''p o''rinli oilaviy avtomobillar');

INSERT INTO avtomobillar
    (nomi, kategoriya_id, yil, dvigatel, narx, mavjud, hudud, rasm, teglar, tavsif) VALUES
    ('Chevrolet Spark', 3, 2021, '1.2 litr', 98000000, 1, 'Urganch shahri', 'rasmlar/spark.jpg', 'tejamkor, shahar', 'Shahar ichida qatnash uchun ixcham va yoqilg''i sarfi kam avtomobil.'),
    ('Chevrolet Nexia 3', 1, 2019, '1.5 litr', 105000000, 1, 'Xorazm viloyati', 'rasmlar/nexia.jpg', 'ishonchli, tejamkor', 'Ehtiyot qismlari oson topiladigan va ta''miri arzon mashhur sedan.'),
    ('Chevrolet Gentra', 1, 2020, '1.5 litr', 125000000, 1, 'Urganch shahri', 'rasmlar/lacetti.jpg', 'avtomat, oilaviy', 'Keng salonli, oilaviy safarlar uchun qulay sedan.'),
    ('Chevrolet Cobalt', 1, 2022, '1.5 litr', 150000000, 1, 'Urganch shahri', 'rasmlar/cobalt.jpg', 'avtomat, mashhur', 'Katta yukxona va qulay boshqaruvga ega zamonaviy sedan.'),
    ('Chevrolet Onix', 1, 2023, '1.2 litr', 175000000, 1, 'Xiva shahri', 'rasmlar/cobalt.jpg', 'yangi, avtomat', 'Zamonaviy dizayn va yangi texnologiyalarga ega yangi avlod sedani.'),
    ('Chevrolet Monza', 1, 2022, '1.5 litr turbo', 205000000, 0, 'Urganch shahri', 'rasmlar/malibu.jpg', 'turbo, avtomat', 'Turbo dvigatelli, quvvatli va qulay sedan. E''lon hozircha sotilgan.'),
    ('Chevrolet Malibu 2', 1, 2021, '1.5 litr turbo', 245000000, 1, 'Urganch shahri', 'rasmlar/malibu.jpg', 'premium, turbo', 'Keng va yengil boshqariladigan biznes-darajadagi sedan.'),
    ('Chevrolet Tracker', 2, 2023, '1.2 litr turbo', 230000000, 1, 'Urganch shahri', 'rasmlar/trailblazer.jpg', 'yangi, turbo, avtomat', 'Shahar va yo''lda bir xil qulay yangi krossover.'),
    ('Chevrolet Captiva 5', 2, 2021, '1.5 litr turbo', 215000000, 1, 'Xorazm viloyati', 'rasmlar/tahoe.jpg', 'oilaviy, keng salon', 'Besh o''rindiqli keng salonli oilaviy krossover.'),
    ('Chevrolet Equinox', 2, 2022, '1.5 litr turbo', 290000000, 0, 'Urganch shahri', 'rasmlar/equinox.jpg', 'premium, avtomat', 'Yuqori jihozli, qulay krossover. E''lon hozircha sotilgan.'),
    ('Chevrolet Lacetti', 1, 2012, '1.6 litr', 78000000, 1, 'Xorazm viloyati', 'rasmlar/lacetti.jpg', 'arzon, mexanika', 'Byudjeti cheklanganlar uchun arzon va sinalgan sedan.'),
    ('Chevrolet Nexia 2', 1, 2015, '1.5 litr', 70000000, 1, 'Xiva shahri', 'rasmlar/nexia.jpg', 'arzon, tejamkor', 'Oddiy tuzilishli, yoqilg''i sarfi kam va ta''miri oson avtomobil.'),
    ('Chevrolet Nexia 1', 1, 2010, '1.5 litr', 55000000, 1, 'Xiva shahri', 'rasmlar/nexia.jpg', 'arzon, ishonchli', 'Arzon va ehtiyot qismlari oson topiladigan klassik sedan.'),
    ('Chevrolet Orlando', 2, 2014, '1.8 litr', 135000000, 1, 'Urganch shahri', 'rasmlar/tahoe.jpg', 'oilaviy, keng salon', 'Katta oila uchun keng salonli va qulay avtomobil.'),
    ('Chevrolet Spark 2', 3, 2018, '1.0 litr', 72000000, 0, 'Xorazm viloyati', 'rasmlar/spark.jpg', 'tejamkor, shahar', 'Kichik va tejamkor shahar avtomobili.'),
    ('Chevrolet Cobalt 2', 1, 2019, '1.5 litr', 118000000, 1, 'Urganch shahri', 'rasmlar/cobalt.jpg', 'avtomat, mashhur', 'Avtomat uzatmali, kundalik foydalanish uchun qulay sedan.');
