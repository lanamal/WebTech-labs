const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

//Serve static files (JavaScript, CSS, etc.)
app.use(express.static(path.join(__dirname, 'public')));

//GET ruta koja vraća HTML formu
app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'ajaxForma.html'));  //Vraća ajaxForma.html
});

//POST ruta koja dodaje podatke u imenik.txt i vraća sve unose kao JSON
app.post('/unos', function(req, res) {
    const tijelo = req.body;
    const novaLinija = "\n" + tijelo['ime'] + "," + tijelo['prezime'] + "," + tijelo['adresa'] + "," + tijelo['broj_telefona'];

    //Dodajemo liniju u imenik.txt
    fs.appendFile('imenik.txt', novaLinija, function(err) {
        if (err) throw err;

        //Nakon dodavanja podataka, učitaj sve zapise iz imenika
        fs.readFile('imenik.txt', 'utf8', function(err, data) {
            if (err) throw err;
            const zapisi = data.split('\n').map(line => {
                const parts = line.split(',');
                return {
                    ime: parts[0],
                    prezime: parts[1],
                    adresa: parts[2],
                    broj_telefona: parts[3]
                };
            });

            //Filtriramo prazne linije i šaljemo unose kao JSON odgovor
            const validniZapisi = zapisi.filter(zapis => zapis.ime && zapis.prezime && zapis.adresa && zapis.broj_telefona);
            res.json(validniZapisi); //Vraćamo JSON sa svim unosima
        });
    });
});

app.listen(8085, () => {
    console.log("Server pokrenut na portu 8085");
});
