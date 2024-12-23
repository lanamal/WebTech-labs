// Funkcija za dodavanje novog zadatka
document.getElementById('task-form').addEventListener('submit', function(event) {
    event.preventDefault();
  
    const id = document.getElementById('id').value;
    const naziv = document.getElementById('naziv').value;
    const opis = document.getElementById('opis').value;
  
    const newTask = { id, naziv, opis };
  
    fetch('/zadatak', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTask),
    })
    .then(response => response.json())
    .then(data => {
      alert(data.status);
      fetchTasks(); // Osvežava listu zadataka
    })
    .catch(error => {
      alert('Greška prilikom dodavanja zadatka');
      console.error(error);
    });
  });
  
  // Funkcija za učitavanje svih zadataka
  function fetchTasks() {
    fetch('/zadaci')
      .then(response => response.json())
      .then(data => {
        const taskList = document.getElementById('task-list');
        taskList.innerHTML = ''; // Čisti prethodnu listu
        data.forEach(task => {
          const li = document.createElement('li');
          li.textContent = `ID: ${task.id}, Naziv: ${task.naziv}, Opis: ${task.opis}`;
          taskList.appendChild(li);
        });
      })
      .catch(error => {
        console.error('Greška prilikom učitavanja zadataka', error);
      });
  }
  
  // Učitava zadatke pri učitavanju stranice
  fetchTasks();
  