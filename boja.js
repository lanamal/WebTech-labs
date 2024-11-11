function promijeniBoju() {
    // Preuzimanje teksta iz polja za unos
    const tekst = document.getElementById("inputTekst").value;
    
    // Prikazivanje teksta u paragrafu
    const paragraf = document.getElementById("tekst");
    paragraf.textContent = tekst;
    
    // Promjena boje pozadine u crvenu
    paragraf.style.backgroundColor = "red";
}