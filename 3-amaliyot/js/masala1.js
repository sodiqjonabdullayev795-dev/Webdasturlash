function kabisaYili(yil) {
    const tortgaBolinadi = yil % 4 === 0;
    const yuzgaBolinadi = yil % 100 === 0;
    const tortYuzgaBolinadi = yil % 400 === 0;
    return (tortgaBolinadi && !yuzgaBolinadi) || tortYuzgaBolinadi;
}

console.log(kabisaYili(2024));
console.log(kabisaYili(1900));
console.log(kabisaYili(2000));
console.log(kabisaYili(2023));
console.log(kabisaYili(1));
