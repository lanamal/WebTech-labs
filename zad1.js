const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// GET zahtev za /unos koji vraća HTML formu
app.get('/unos', function(req, res) {
    res.sendFile(__dirname + '/forma.html');  // Vraća formu.html
});

// POST zahtev koji dodaje podatke u imenik
app.post('/', function(req, res) {
    let tijelo = req.body;
    let novaLinija = "\n" + tijelo['ime'] + "," + tijelo['prezime'] + "," + tijelo['adresa'] + "," + tijelo['broj_telefona'];

    // Dodajemo liniju u imenik.txt
    fs.appendFile('imenik.txt', novaLinija, function(err) {
        if (err) throw err;

        // Nakon dodavanja podataka, učitaj sve zapise iz imenika i prikaži tabelu
        fs.readFile('imenik.txt', 'utf8', function(err, data) {
            if (err) throw err;
            const zapisi = data.split('\n').map(line => line.split(','));

            // Kreiramo HTML tabelu sa svim zapisima
            let tabela = '<table border="1"><thead><tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj Telefona</th></tr></thead><tbody>';
            zapisi.forEach(zapis => {
                if (zapis.length === 4) {
                    tabela += `<tr><td>${zapis[0]}</td><td>${zapis[1]}</td><td>${zapis[2]}</td><td>${zapis[3]}</td></tr>`;
                }
            });
            tabela += '</tbody></table>';
            
            // Vraćamo tabelu korisniku
            res.send(tabela);
        });
    });
});

app.listen(8085, () => {
    console.log("Server pokrenut na portu 8085");
});