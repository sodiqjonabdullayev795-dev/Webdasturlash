function sozlarSanogi(s) {
    const sozlar = s.toLowerCase().trim().split(/\s+/);
    const sanoq = new Map();
    for (const soz of sozlar) {
        if (soz === "") {
            continue;
        }
        const oldingiSon = sanoq.get(soz) || 0;
        sanoq.set(soz, oldingiSon + 1);
    }
    return Object.fromEntries(sanoq);
}

console.log(sozlarSanogi("olma nok Olma uzum nok olma"));
console.log(sozlarSanogi("Salom SALOM salom"));
console.log(sozlarSanogi("  bir   ikki  bir "));
console.log(sozlarSanogi("faqat"));
console.log(sozlarSanogi(""));