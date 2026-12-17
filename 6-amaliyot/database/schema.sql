-- AvtoTop: ma'lumotlar bazasi sxemasi (MySQL / MariaDB)
-- Aloqa: kategoriyalar (1) -> avtomobillar (N)

DROP DATABASE IF EXISTS avtotop;
CREATE DATABASE avtotop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE avtotop;

CREATE TABLE kategoriyalar (
    id    INT AUTO_INCREMENT PRIMARY KEY,
    nomi  VARCHAR(50)  NOT NULL UNIQUE,
    tavsif VARCHAR(255) NULL
);

CREATE TABLE avtomobillar (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    nomi          VARCHAR(100)  NOT NULL,
    kategoriya_id INT           NOT NULL,
    yil           SMALLINT      NOT NULL,
    dvigatel      VARCHAR(50)   NOT NULL DEFAULT 'ko''rsatilmagan',
    narx          DECIMAL(12,2) NOT NULL,
    mavjud        BOOLEAN       NOT NULL DEFAULT TRUE,
    hudud         VARCHAR(100)  NOT NULL DEFAULT 'ko''rsatilmagan',
    rasm          VARCHAR(255)  NOT NULL DEFAULT 'rasmlar/yangi.svg',
    teglar        VARCHAR(255)  NOT NULL DEFAULT '',
    tavsif        TEXT          NULL,
    yaratilgan    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_avtomobil_kategoriya
        FOREIGN KEY (kategoriya_id) REFERENCES kategoriyalar (id)
);
