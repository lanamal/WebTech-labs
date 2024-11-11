function calculateVolume() {
    //Preuzimanje vrijednosti
    const radius = document.getElementById('radius').value;
    
    //Provjera validnosti
    if (radius && radius > 0) {
        const volume = (4/3) * Math.PI * Math.pow(radius, 3);
        //Prikaz zapremine
        document.getElementById('volume').value = volume.toFixed(2);
    } else {
        //Ako nije validno, zapremina ostaje defaultna
        document.getElementById('volume').value = "0.0000";
    }
}