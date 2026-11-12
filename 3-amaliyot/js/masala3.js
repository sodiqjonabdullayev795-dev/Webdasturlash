function nollarniOxiriga(arr) {
    const natija = [];
    let nollarSoni = 0;
    for (const element of arr) {
        if (element === 0) {
            nollarSoni++;
        } else {
            natija.push(element);
        }
    }
    for (let i = 0; i < nollarSoni; i++) {
        natija.push(0);
    }
    return natija;
}

console.log(nollarniOxiriga([0, 1, 0, 3, 12]));
console.log(nollarniOxiriga([5, 0]));
console.log(nollarniOxiriga([0, 0, 0]));
console.log(nollarniOxiriga([-2, 0, 7, 0, -1]));
console.log(nollarniOxiriga([]));
const aslMassiv = [0, 4, 0];
nollarniOxiriga(aslMassiv);
console.log(aslMassiv);