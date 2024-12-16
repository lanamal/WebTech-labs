document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    fetch('/login', {
        method: 'POST',
        body: new URLSearchParams(formData),
    })
    .then(response => response.text())  //Uzimamo odgovor u tekstualnom formatu
    .then(data => {
        let success = false;
        let username = '';
        let datetime = '';
        let role = '';

        //Ako je odgovor JSON (ako su poslati parametri kao query), obraditi ga
        if (data.startsWith("{")) {  //Ako je odgovor JSON, obraditi ga kao JSON
            const jsonData = JSON.parse(data);
            success = jsonData.success;
            username = jsonData.username;
            datetime = jsonData.datetime;
            role = jsonData.role;
        } else {  //Ako je odgovor XML, obraditi ga kao XML
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(data, "text/xml");

            success = xmlDoc.getElementsByTagName("success")[0].textContent === 'true';
            username = xmlDoc.getElementsByTagName("username")[0].textContent;
            datetime = xmlDoc.getElementsByTagName("datetime")[0].textContent;
            role = xmlDoc.getElementsByTagName("role")[0]?.textContent;
        }

        //Formatiranje datuma
        datetime = formatDateTime(datetime);

        const responseDiv = document.getElementById("responseDiv");
        responseDiv.style.display = "block";

        //Ukloni sve prethodne klase (error ili success)
        responseDiv.classList.remove('success', 'error');

        //Dodaj odgovarajuću klasu na osnovu uspjeha
        responseDiv.classList.add(success ? 'success' : 'error');
        
        responseDiv.innerHTML = `
            <h2>Login ${success ? 'Successful' : 'Failed'}</h2>
            <p>Username: ${username}</p>
            <p>Time: ${datetime}</p>
            ${success ? `<p>Role: ${role}</p>` : ''}
        `;
    })
    .catch(error => {
        console.error('Error:', error);
    });
});

//Funkcija za formatiranje datuma
function formatDateTime(datetime) {
    const date = new Date(datetime);
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    };
    return date.toLocaleString('en-US', options);
}