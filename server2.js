const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware za parsiranje JSON i URL-enkodiranih podataka
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Povezivanje na MySQL bazu podataka
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Unesi korisničko ime za MySQL (obično 'root')
    password: '', // Unesi lozinku za MySQL (ako postoji)
    database: 'lab9' // Naziv baze podataka
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err.message);
    } else {
        console.log('Connected to MySQL database.');
    }
});

// Ruta za prikaz forme
app.get('/form', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Dodaj u Imenik</title>
            <script>
                function submitForm(event) {
                    event.preventDefault();
                    const formData = new FormData(document.getElementById('imenikForm'));
                    fetch('/add', {
                        method: 'POST',
                        body: JSON.stringify(Object.fromEntries(formData)),
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    .then(response => response.text())
                    .then(data => {
                        alert(data);
                        document.getElementById('imenikForm').reset();
                    })
                    .catch(err => console.error('Error:', err));
                }
            </script>
        </head>
        <body>
            <h1>Dodaj u Imenik</h1>
            <form id="imenikForm" onsubmit="submitForm(event)">
                <label for="ime">Ime:</label>
                <input type="text" id="ime" name="ime" required><br><br>
                <label for="prezime">Prezime:</label>
                <input type="text" id="prezime" name="prezime" required><br><br>
                <label for="adresa">Adresa:</label>
                <input type="text" id="adresa" name="adresa" required><br><br>
                <label for="broj_telefona">Broj Telefona:</label>
                <input type="text" id="broj_telefona" name="broj_telefona" required><br><br>
                <button type="submit">Dodaj</button>
            </form>
        </body>
        </html>
    `);
});

// Ruta za unos podataka u bazu
app.post('/add', (req, res) => {
    const { ime, prezime, adresa, broj_telefona } = req.body;
    const query = 'INSERT INTO imenik (ime, prezime, adresa, broj_telefona) VALUES (?, ?, ?, ?)';

    db.query(query, [ime, prezime, adresa, broj_telefona], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err.message);
            res.status(500).send('Greška prilikom unosa podataka.');
        } else {
            res.send('Podaci su uspešno dodani u imenik.');
        }
    });
});

// Pokretanje servera
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
