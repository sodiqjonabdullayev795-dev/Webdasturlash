// A qism. Avtomobillar massivi (12 ta obyekt) va statistika
// Narxlar namunaviy, haqiqiy bozor narxi emas.
const avtomobillar = [
    {
        id: 1,
        nomi: "Chevrolet Spark",
        kategoriya: "xetchbek",
        yil: 2021,
        dvigatel: "1.2 litr",
        narx: 98000000,
        mavjud: true,
        rasm: "rasmlar/spark.svg",
        teglar: ["tejamkor", "shahar"],
        hudud: "Urganch shahri",
        tavsif: "Shahar ichida qatnash uchun ixcham va yoqilg'i sarfi kam avtomobil."
    },
    {
        id: 2,
        nomi: "Chevrolet Nexia 3",
        kategoriya: "sedan",
        yil: 2019,
        dvigatel: "1.5 litr",
        narx: 105000000,
        mavjud: true,
        rasm: "rasmlar/nexia3.svg",
        teglar: ["ishonchli", "tejamkor"],
        hudud: "Xorazm viloyati",
        tavsif: "Ehtiyot qismlari oson topiladigan va ta'miri arzon mashhur sedan."
    },
    {
        id: 3,
        nomi: "Chevrolet Gentra",
        kategoriya: "sedan",
        yil: 2020,
        dvigatel: "1.5 litr",
        narx: 125000000,
        mavjud: true,
        rasm: "rasmlar/gentra.svg",
        teglar: ["avtomat", "oilaviy"],
        hudud: "Urganch shahri",
        tavsif: "Keng salonli, oilaviy safarlar uchun qulay sedan."
    },
    {
        id: 4,
        nomi: "Chevrolet Cobalt",
        kategoriya: "sedan",
        yil: 2022,
        dvigatel: "1.5 litr",
        narx: 150000000,
        mavjud: true,
        rasm: "rasmlar/cobalt.svg",
        teglar: ["avtomat", "mashhur"],
        hudud: "Urganch shahri",
        tavsif: "Katta yukxona va qulay boshqaruvga ega zamonaviy sedan."
    },
    {
        id: 5,
        nomi: "Chevrolet Onix",
        kategoriya: "sedan",
        yil: 2023,
        dvigatel: "1.2 litr",
        narx: 175000000,
        mavjud: true,
        rasm: "rasmlar/onix.svg",
        teglar: ["yangi", "avtomat"],
        hudud: "Xiva shahri",
        tavsif: "Zamonaviy dizayn va yangi texnologiyalarga ega yangi avlod sedani."
    },
    {
        id: 6,
        nomi: "Chevrolet Monza",
        kategoriya: "sedan",
        yil: 2022,
        dvigatel: "1.5 litr turbo",
        narx: 205000000,
        mavjud: false,
        rasm: "rasmlar/monza.svg",
        teglar: ["turbo", "avtomat"],
        hudud: "Urganch shahri",
        tavsif: "Turbo dvigatelli, quvvatli va qulay sedan. E'lon hozircha sotilgan."
    },
    {
        id: 7,
        nomi: "Chevrolet Malibu 2",
        kategoriya: "sedan",
        yil: 2021,
        dvigatel: "1.5 litr turbo",
        narx: 245000000,
        mavjud: true,
        rasm: "rasmlar/malibu2.svg",
        teglar: ["premium", "turbo"],
        hudud: "Urganch shahri",
        tavsif: "Keng va yengil boshqariladigan biznes-darajadagi sedan."
    },
    {
        id: 8,
        nomi: "Chevrolet Tracker",
        kategoriya: "krossover",
        yil: 2023,
        dvigatel: "1.2 litr turbo",
        narx: 230000000,
        mavjud: true,
        rasm: "rasmlar/tracker.svg",
        teglar: ["yangi", "turbo", "avtomat"],
        hudud: "Urganch shahri",
        tavsif: "Shahar va yo'lda bir xil qulay yangi krossover."
    },
    {
        id: 9,
        nomi: "Chevrolet Captiva 5",
        kategoriya: "krossover",
        yil: 2021,
        dvigatel: "1.5 litr turbo",
        narx: 215000000,
        mavjud: true,
        rasm: "rasmlar/captiva5.svg",
        teglar: ["oilaviy", "keng salon"],
        hudud: "Xorazm viloyati",
        tavsif: "Besh o'rindiqli keng salonli oilaviy krossover."
    },
    {
        id: 10,
        nomi: "Chevrolet Equinox",
        kategoriya: "krossover",
        yil: 2022,
        dvigatel: "1.5 litr turbo",
        narx: 290000000,
        mavjud: false,
        rasm: "rasmlar/equinox.svg",
        teglar: ["premium", "avtomat"],
        hudud: "Urganch shahri",
        tavsif: "Yuqori jihozli, qulay krossover. E'lon hozircha sotilgan."
    },
    {
        id: 11,
        nomi: "Chevrolet Lacetti",
        kategoriya: "sedan",
        yil: 2012,
        dvigatel: "1.6 litr",
        narx: 78000000,
        mavjud: true,
        rasm: "rasmlar/lacetti.svg",
        teglar: ["arzon", "mexanika"],
        hudud: "Xorazm viloyati",
        tavsif: "Byudjeti cheklanganlar uchun arzon va sinalgan sedan."
    },
    {
        id: 12,
        nomi: "Chevrolet Nexia 2",
        kategoriya: "sedan",
        yil: 2015,
        dvigatel: "1.5 litr",
        narx: 70000000,
        mavjud: true,
        rasm: "rasmlar/nexia2.svg",
        teglar: ["arzon", "tejamkor"],
        hudud: "Xiva shahri",
        tavsif: "Oddiy tuzilishli, yoqilg'i sarfi kam va ta'miri oson avtomobil."
    }
];

// Statistika: reduce va find yordamida hisoblanadi
// jami elementlar soni: har bir element uchun hisoblagichni 1 taga oshiramiz
const jamiSoni = avtomobillar.reduce((son) => son + 1, 0);
// narxlar yig'indisi, so'ng o'rtacha narx
const narxlarYigindisi = avtomobillar.reduce((yigindi, avto) => yigindi + avto.narx, 0);
const ortachaNarx = Math.round(narxlarYigindisi / jamiSoni);
// eng yuqori narxni reduce topadi, shu narxdagi avtomobilni find topadi
const engYuqoriNarx = avtomobillar.reduce((eng, avto) => (avto.narx > eng ? avto.narx : eng), 0);
const engQimmat = avtomobillar.find((avto) => avto.narx === engYuqoriNarx);
