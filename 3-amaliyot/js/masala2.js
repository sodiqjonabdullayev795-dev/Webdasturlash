function sozlarSoni(s) {
    const tozaSatr = s.trim();
    if (tozaSatr === "") {
        return 0;
    }
    const sozlar = tozaSatr.split(/\s+/);
    return sozlar.length;
}

console.log(sozlarSoni(" Salom veb dunyo "));
console.log(sozlarSoni(""));
console.log(sozlarSoni("bir    ikki   uch  to'rt"));
console.log(sozlarSoni("JavaScript"));
console.log(sozlarSoni("     "));