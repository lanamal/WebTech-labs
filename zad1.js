function jednom(callback) {
    let rezultat;
    let pozvano = false;
    
    return function(parametar) {
        //Ako funkcija nije pozvana ranije, pozovi callback i sačuvaj rezultat
        if (!pozvano) {
            rezultat = callback(parametar);
            pozvano = true;
        }
        //Vrati sačuvani rezultat za sve naredne pozive
        return rezultat;
    };
}

function dodajDva(broj) {
    return broj + 2;
}

/* Testiranje
console.log(dodajDva(1)); // treba vratiti 3
console.log(dodajDva(2)); // treba vratiti 4
console.log(dodajDva(10)); // treba vratiti 12

const jednomFunkcija = jednom(dodajDva);

console.log(jednomFunkcija(4));    // treba ispisati 6
console.log(jednomFunkcija(10));   // treba ispisati 6
console.log(jednomFunkcija(9001)); // treba ispisati 6 */

//radi provjerila u console-i