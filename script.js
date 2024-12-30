document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tabs a');
    const contentDiv = document.getElementById('content');
  
    //Funkcija za učitavanje sadržaja
    function loadPage(page) {
      fetch(page)
        .then(response => response.text())
        .then(data => {
          contentDiv.innerHTML = data;
        })
        .catch(error => {
          contentDiv.innerHTML = 'Greška pri učitavanju sadržaja.';
          console.error('Greška:', error);
        });
    }
  
    //Dodavanje događaja za sve tabove
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
  
        //Ukloni klasu "active" sa svih tabova
        tabs.forEach(t => t.classList.remove('active'));
        //Dodaj klasu "active" trenutnom tabu
        tab.classList.add('active');
  
        //Učitaj odgovarajuću stranicu
        const page = tab.getAttribute('data-page');
        loadPage(page);
      });
    });
  });  