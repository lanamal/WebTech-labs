const express = require('express');
const mysql = require('mysql2');

const app = express();
const PORT = 3000;

// Povezivanje na MySQL bazu podataka
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Unesi korisničko ime za MySQL (obično 'root')
    password: '', // Unesi lozinku za MySQL (ako postoji)
    database: 'lab9' // Naziv baze podataka
});

// Povezivanje na bazu
db.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err.message);
    } else {
        console.log('Connected to MySQL database.');
    }
});

// Ruta za imenik
app.get('/imenik', (req, res) => {
    const query = 'SELECT * FROM imenik';

    db.query(query, (err, rows) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Error fetching data from the database.');
        } else {
            // Kreiranje HTML tabele
            let html = `
                <html>
                <head>
                    <title>Imenik</title>
                    <style>
                        table {
                            width: 50%;
                            border-collapse: collapse;
                            margin: 20px auto;
                        }
                        th, td {
                            border: 1px solid black;
                            padding: 8px;
                            text-align: left;
                        }
                        th {
                            background-color: #f2f2f2;
                        }
                    </style>
                </head>
                <body>
                    <h1 style="text-align: center;">Imenik</h1>
                    <table>
                        <thead>
                            <tr>
                                <th>Ime</th>
                                <th>Prezime</th>
                                <th>Adresa</th>
                                <th>Broj Telefona</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

            rows.forEach(row => {
                html += `
                    <tr>
                        <td>${row.ime}</td>
                        <td>${row.prezime}</td>
                        <td>${row.adresa}</td>
                        <td>${row.broj_telefona}</td>
                    </tr>
                `;
            });

            html += `
                        </tbody>
                    </table>
                </body>
                </html>
            `;

            res.send(html);
        }
    });
});

// Pokretanje servera
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
