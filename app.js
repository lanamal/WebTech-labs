const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const fs = require('fs');
const csvParser = require('csv-parser');

const app = express();
const port = 5000;

//Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

//GET ruta za prikazivanje HTML forme za prijavu
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/zad1.html');
});

//Funkcija za generisanje hash-a lozinke
function generateHash(password) {
    let hash = '';
    for (let i = 0; i < password.length; i++) {
        //Pretvori svaki karakter u njegov ASCII kod, izračunaj ostatak pri djeljenju sa 16
        //Zbir tog rezultata sa 55
        let charCode = password.charCodeAt(i);
        let hashedChar = (charCode % 16) + 55;

        //Pretvori karakter u heksadecimalni format
        hash += String.fromCharCode(hashedChar);
    }
    return hash;
}

//Učitavanje korisnika iz CSV-a
function loadUsers() {
    return new Promise((resolve, reject) => {
        const users = [];
        fs.createReadStream('users.csv') //Koristimo users.csv
            .pipe(csvParser({ separator: ',' }))  //Parsiranje CSV-a sa separatorom ',' za vrijednosti
            .on('data', (data) => {
                const user = {};
                //Splitujemo svaki ključ-vrijednost par u odgovarajući objekat
                Object.keys(data).forEach((key) => {
                    const [field, value] = key.split(':').map(item => item.trim());
                    user[field] = value || data[key]; //Ako nema vrijednosti, uzimamo iz data
                });
                users.push(user); //Dodajemo korisnika u niz
            })
            .on('end', () => resolve(users))  //Završetak učitavanja podataka
            .on('error', reject); //Ako dođe do greške pri učitavanju
    });
}

//Post route za prijavu
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const users = await loadUsers();

    //console.log("Uneseni username: ", username);
    //console.log("Unesena lozinka: ", password);

    //Hashiraj unesenu lozinku
    const hashedPassword = generateHash(password);
    //console.log("Hashirana lozinka: ", hashedPassword);

    console.log("Users loaded:", users);
    console.log("Generated Hash:", hashedPassword);

    //Pronalazak korisnika u CSV-u
    const user = users.find(user => user.username === username && user.password === hashedPassword);

    const currentDate = new Date().toISOString();
    let response = {
        success: false,
        datetime: currentDate,
        username: username
    };

    if (user) {
        //Prijava je uspješna
        response.success = true;
        response.username = user.name + ' ' + user.surname;
        response.role = user.role;
    }

    //Provjera dodatnih parametara u URL-u (val1, val2, itd.)
    const additionalParams = req.query;

    let jsonResponse = {};
    if (response.success) {
        //Ako je prijava uspješna, vraćamo odgovarajuće informacije u JSON-u na osnovu dodatnih parametara
        jsonResponse = {
            success: response.success,
            datetime: response.datetime,
            username: response.username
        };

        //Ako je val1 poslato, dodaj ime
        if (additionalParams.val1 === 'name') {
            jsonResponse.name = user.name;
        }
        //Ako je val2 poslato, dodaj prezime
        if (additionalParams.val2 === 'surname') {
            jsonResponse.surname = user.surname;
        }
        //Ako je val3 poslato, dodaj ulogu
        if (additionalParams.val3 === 'role') {
            jsonResponse.role = user.role;
        }
    } else {
        jsonResponse.success = response.success;
    }

    //Ako su poslati dodatni parametri, vraćamo JSON odgovor
    if (Object.keys(additionalParams).length > 0) {
        res.json(jsonResponse);
        return;  //Zaustavi dalje izvršavanje i nemoj slati XML odgovor
    }

    //Vraćanje odgovora u XML formatu
    let xmlResponse = `
    <response>
        <success>${response.success}</success>
        <datetime>${response.datetime}</datetime>
        <username>${response.username}</username>
        ${response.success ? `<role>${response.role}</role>` : ''}
    </response>
    `;

    res.header("Content-Type", "application/xml");
    res.send(xmlResponse);
});

//Pokretanje servera
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});