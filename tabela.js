function kreirajTablicuMnozenja() {
    let tabela = '<table>';

    //Prva petlja kreira redove
    for (let i = 0; i <= 10; i++) {
        //Dodavanje klase u zavisnosti od parnosti reda
        let klasaReda = i % 2 === 0 ? 'parni-red' : 'neparni-red';
        tabela += `<tr class="${klasaReda}">`;

        //Druga petlja kreira ćelije u redu
        for (let j = 0; j <= 10; j++) {
            if (i === 0 && j === 0) {
                //Postavljanje "X"
                tabela += '<th>X</th>';
            } else if (i === 0) {
                tabela += `<th>${j}</th>`;
            } else if (j === 0) {
                tabela += `<th>${i}</th>`;
            } else {
                tabela += `<td>${i * j}</td>`;
            }
        }

        tabela += '</tr>';
    }

    tabela += '</table>';

    //Ubacivanje generisane tablice u HTML
    document.getElementById("tabela-mnozenja").innerHTML = tabela;
}

//Poziv funkcije za kreiranje tablice množenja
kreirajTablicuMnozenja();
