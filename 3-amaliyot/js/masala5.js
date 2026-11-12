function engUzunOsish(arr) {
    if (arr.length === 0) {
        return 0;
    }
    let engUzun = 1;
    let joriyUzunlik = 1;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > arr[i - 1]) {
            joriyUzunlik++;
        } else {
            joriyUzunlik = 1;
        }
        if (joriyUzunlik > engUzun) {
            engUzun = joriyUzunlik;
        }
    }
    return engUzun;
}

console.log(engUzunOsish([1, 2, 3, 1, 2, 3, 4, 5, 2]));
console.log(engUzunOsish([5, 4, 3]));
console.log(engUzunOsish([1, 1, 1, 1]));
console.log(engUzunOsish([-3, -1, 0, 4]));
console.log(engUzunOsish([9]));
console.log(engUzunOsish([]));