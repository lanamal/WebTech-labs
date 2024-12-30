$(document).ready(function() {
    $('#submitBtn').click(function() {
        //Prikupljanje podataka iz forme
        const ime = $('#ime').val();
        const prezime = $('#prezime').val();
        const adresa = $('#adresa').val();
        const brojTelefona = $('#broj_telefona').val();

        //Validacija da li su svi podaci uneseni
        if (ime && prezime && adresa && brojTelefona) {
            const podaci = {
                ime: ime,
                prezime: prezime,
                adresa: adresa,
                broj_telefona: brojTelefona
            };

            //Slanje POST zahtjeva putem AJAX-a
            $.ajax({
                url: '/unos',  //POST na rutu /unos
                type: 'POST',
                contentType: 'application/json',
                data: JSON.stringify(podaci),
                success: function(response) {
                    //Ispisivanje svih unosa u tabelu
                    let tabelaHTML = '<table border="1"><thead><tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj Telefona</th></tr></thead><tbody>';
                    response.forEach(function(zapis) {
                        tabelaHTML += `<tr><td>${zapis.ime}</td><td>${zapis.prezime}</td><td>${zapis.adresa}</td><td>${zapis.broj_telefona}</td></tr>`;
                    });
                    tabelaHTML += '</tbody></table>';
                    $('#tabela').html(tabelaHTML);
                },
                error: function() {
                    alert("Došlo je do greške prilikom slanja podataka.");
                }
            });
        } else {
            alert("Molimo vas da popunite sva polja.");
        }
    });
});
