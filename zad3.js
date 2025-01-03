function convertForToWhile(cCode) {
    // RegEx za pronalaženje for petlji
    const forLoopRegex = /for\s*\(\s*(.+?)\s*;\s*(.+?)\s*;\s*(.+?)\s*\)\s*\{([\s\S]*?)\}/g;

    // Zamjena for petlji s odgovarajućim while petljama
    const convertedCode = cCode.replace(forLoopRegex, (match, initialization, condition, increment, body) => {
        return `${initialization};\nwhile (${condition}) {\n${body.trim()}\n${increment};\n}`;
    });

    return convertedCode;
}

// Ulazni C kod
const cCode = `
#include <stdio.h>
int main() {
    int i, x;
    scanf("%d", &x);
    for (i = 1; i <= 10; i++) {
        printf("%d %d\\n", i, pow(x, i));
    }
    return 0;
}`;

// Konvertovani kod
const convertedCCode = convertForToWhile(cCode);

// Ispis rezultata
console.log("Originalni kod:\n", cCode);
console.log("\nKonvertovani kod:\n", convertedCCode);
