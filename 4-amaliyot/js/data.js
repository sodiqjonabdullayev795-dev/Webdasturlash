// A qism. UzAuto Motors avtomobillari massivi (11 ta obyekt) va statistika
const avtomobillar = [
    {
        id: 1,
        nomi: "Chevrolet Tahoe",
        kategoriya: "yo'ltanlamas",
        yil: 2024,
        dvigatel: "5.3 litr V8",
        narx: 1109000000,
        mavjud: true,
        rasm: "rasmlar/tahoe.jpg",
        teglar: ["premium", "avtomat", "4x4"],
        hudud: "Urganch shahri",
        tavsif: "UzAuto Motors flagman to'liq o'lchamli yo'ltanlamas avtomobili."
    },
    {
        id: 2,
        nomi: "Chevrolet Trailblazer",
        kategoriya: "yo'ltanlamas",
        yil: 2023,
        dvigatel: "3.6 litr V6",
        narx: 420000000,
        mavjud: true,
        rasm: "rasmlar/trailblazer.jpg",
        teglar: ["kuchli", "avtomat", "oilaviy"],
        hudud: "Urganch shahri",
        tavsif: "Kuchli ramali yo'ltanlamas, 7 o'rindiqli keng salon va V6 dvigatel."
    },
    {
        id: 3,
        nomi: "Chevrolet Traverse",
        kategoriya: "krossover",
        yil: 2024,
        dvigatel: "3.6 litr V6",
        narx: 734000000,
        mavjud: true,
        rasm: "rasmlar/traverse.jpg",
        teglar: ["premium", "oilaviy", "avtomat"],
        hudud: "Xorazm viloyati",
        tavsif: "Oila va uzoq safarlar uchun mo'ljallangan zamonaviy keng krossover."
    },
    {
        id: 4,
        nomi: "Chevrolet Equinox",
        kategoriya: "krossover",
        yil: 2024,
        dvigatel: "2.0 litr turbo",
        narx: 441000000,
        mavjud: true,
        rasm: "rasmlar/equinox.jpg",
        teglar: ["turbo", "avtomat", "yangi"],
        hudud: "Urganch shahri",
        tavsif: "2.0L Turbo dvigatel va to'liq g'ildirakli uzatma bilan jihozlangan krossover."
    },
    {
        id: 5,
        nomi: "Chevrolet Lacetti",
        kategoriya: "sedan",
        yil: 2024,
        dvigatel: "1.5 litr",
        narx: 169000000,
        mavjud: true,
        rasm: "rasmlar/lacetti.jpg",
        teglar: ["mashhur", "avtomat", "oilaviy"],
        hudud: "Urganch shahri",
        tavsif: "O'zbekistondagi eng mashhur va ishonchli C-klass sedani."
    },
    {
        id: 6,
        nomi: "Chevrolet Malibu",
        kategoriya: "sedan",
        yil: 2024,
        dvigatel: "2.0 litr turbo",
        narx: 419000000,
        mavjud: true,
        rasm: "rasmlar/malibu.jpg",
        teglar: ["premium", "turbo", "avtomat"],
        hudud: "Urganch shahri",
        tavsif: "2.0L Turbo dvigatelli va yuqori qulaylikka ega biznes-klass sedani."
    },
    {
        id: 7,
        nomi: "Chevrolet Cobalt",
        kategoriya: "sedan",
        yil: 2024,
        dvigatel: "1.5 litr",
        narx: 146000000,
        mavjud: true,
        rasm: "rasmlar/cobalt.jpg",
        teglar: ["tejamkor", "ishonchli", "avtomat"],
        hudud: "Xiva shahri",
        tavsif: "Tejamkor dvigatel, keng yukxona va kundalik foydalanish uchun qulay sedan."
    },
    {
        id: 8,
        nomi: "Chevrolet Nexia",
        kategoriya: "sedan",
        yil: 2023,
        dvigatel: "1.5 litr",
        narx: 125000000,
        mavjud: true,
        rasm: "rasmlar/nexia.jpg",
        teglar: ["tejamkor", "shahar"],
        hudud: "Xorazm viloyati",
        tavsif: "Shahar sharoiti uchun ixcham, tejamkor va hamyonbop B-klass sedani."
    },
    {
        id: 9,
        nomi: "Chevrolet Spark",
        kategoriya: "xetchbek",
        yil: 2023,
        dvigatel: "1.25 litr",
        narx: 108000000,
        mavjud: false,
        rasm: "rasmlar/spark.jpg",
        teglar: ["tejamkor", "shahar", "avtomat"],
        hudud: "Urganch shahri",
        tavsif: "Tirband shahar ko'chalari uchun qulay ixcham xetchbek. Hozircha sotilgan."
    },
    {
        id: 10,
        nomi: "Chevrolet Damas",
        kategoriya: "mikroven",
        yil: 2024,
        dvigatel: "0.8 litr",
        narx: 97000000,
        mavjud: true,
        rasm: "rasmlar/damas.jpg",
        teglar: ["tijorat", "tejamkor", "mexanika"],
        hudud: "Xorazm viloyati",
        tavsif: "Yo'lovchi tashish va kichik biznes uchun 7 o'rindiqli mikroven."
    },
    {
        id: 11,
        nomi: "Chevrolet Labo",
        kategoriya: "tijorat",
        yil: 2024,
        dvigatel: "0.8 litr",
        narx: 96000000,
        mavjud: true,
        rasm: "rasmlar/labo.jpg",
        teglar: ["yuk", "tijorat", "mexanika"],
        hudud: "Urganch shahri",
        tavsif: "550 kg gacha yuk tashish quvvatiga ega tejamkor kichik yuk mashinasi."
    }
];

// Statistika: reduce va find yordamida hisoblanadi
const jamiSoni = avtomobillar.reduce((son) => son + 1, 0);
const narxlarYigindisi = avtomobillar.reduce((yigindi, avto) => yigindi + avto.narx, 0);
const ortachaNarx = Math.round(narxlarYigindisi / jamiSoni);
const engYuqoriNarx = avtomobillar.reduce((eng, avto) => (avto.narx > eng ? avto.narx : eng), 0);
const engQimmat = avtomobillar.find((avto) => avto.narx === engYuqoriNarx);
