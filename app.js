const express = require('express');
const fs = require('fs');
const csvParser = require('csv-parser');
const app = express();
const path = require('path');
const port = 3000;

// Middleware za parsiranje JSON tela zahteva
app.use(express.json());

// Middleware za serviranje statičkih fajlova (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Provera i kreiranje zadaci.csv ako ne postoji
const checkAndCreateFile = () => {
  if (!fs.existsSync('zadaci.csv')) {
    fs.writeFileSync('zadaci.csv', 'id,naziv,opis\n'); // Kreira praznu CSV datoteku sa header-ima
  }
};

// Osnovna ruta koja odgovara na GET zahtev
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'zad2.html'));
});

// Ruta za dobijanje svih zadataka
app.get('/zadaci', (req, res) => {
  checkAndCreateFile(); // Osigurava da datoteka postoji
  const tasks = [];
  fs.createReadStream('zadaci.csv')
    .pipe(csvParser())
    .on('data', (row) => {
      tasks.push(row);
    })
    .on('end', () => {
      res.json(tasks);
    });
});

// Ruta za dodavanje novog zadatka
app.post('/zadatak', (req, res) => {
  checkAndCreateFile(); // Osigurava da datoteka postoji
  const { id, naziv, opis } = req.body;

  // Provera da li već postoji zadatak sa istim id-om
  const tasks = [];
  fs.createReadStream('zadaci.csv')
    .pipe(csvParser())
    .on('data', (row) => {
      tasks.push(row);
    })
    .on('end', () => {
      const taskExists = tasks.some(task => task.id === id.toString());

      if (taskExists) {
        return res.json({ status: "Id vec postoji!" });
      }

      // Dodavanje novog zadatka u CSV datoteku
      const newTask = `${id},${naziv},${opis}\n`;
      fs.appendFile('zadaci.csv', newTask, (err) => {
        if (err) {
          return res.status(500).json({ status: "Greška prilikom dodavanja zadatka" });
        }
        res.json({ status: "Zadatak je uspjesno dodan!" });
      });
    });
});

// Ruta za ažuriranje zadatka
app.put('/zadatak/:id', (req, res) => {
    checkAndCreateFile(); // Osigurava da datoteka postoji
    const taskId = req.params.id; // Uzima id iz URL-a
    const { naziv, opis } = req.body; // Uzima naziv i opis iz tela zahteva
    
    const tasks = [];
    let taskFound = false; // Ova promenljiva proverava da li je zadatak pronađen
    
    // Čitanje CSV datoteke
    fs.createReadStream('zadaci.csv')
      .pipe(csvParser())
      .on('data', (row) => {
        tasks.push(row); // Dodaje svaki zadatak u niz
      })
      .on('end', () => {
        // Provera da li postoji zadatak sa istim ID-om
        const taskIndex = tasks.findIndex(task => task.id === taskId);
  
        if (taskIndex === -1) {
          // Ako zadatak nije pronađen
          return res.json({ status: "Id ne postoji!" });
        }
  
        // Ažuriranje zadatka
        tasks[taskIndex].naziv = naziv;
        tasks[taskIndex].opis = opis;
        taskFound = true;
        
        // Prepisivanje CSV datoteke sa ažuriranim zadatkom
        const updatedTasks = tasks.map(task => `${task.id},${task.naziv},${task.opis}`).join('\n');
        fs.writeFile('zadaci.csv', 'id,naziv,opis\n' + updatedTasks, (err) => {
          if (err) {
            return res.status(500).json({ status: "Greška prilikom ažuriranja zadatka" });
          }
          res.json({ status: "Zadatak je uspjesno azuriran!" });
        });
      });
});  

app.listen(port, () => {
  console.log(`Server pokrenut na http://localhost:${port}`);
});
