const Brojac = (function () {
    let brojac = 0;

    return {
        dodaj: function () {
            return ++brojac;
        },
        resetuj: function () {
            brojac = 0;
        },
        trenutnaVrijednost: function () {
            return brojac;
        }
    };
})();

/* Testiranje modula
console.log(Brojac.dodaj()); // Ispisuje: 1
console.log(Brojac.dodaj()); // Ispisuje: 2
console.log(Brojac.trenutnaVrijednost()); // Ispisuje: 2
Brojac.resetuj();
console.log(Brojac.trenutnaVrijednost()); // Ispisuje: 0
console.log(Brojac.dodaj()); // Ispisuje: 1 */

//radi provjerila u console-i