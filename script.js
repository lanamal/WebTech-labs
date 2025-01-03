function removeHTMLTags() {
    //Dohvati uneseni tekst iz TEXTAREA polja
    let input = document.getElementById('inputText').value;

    //Ukloni HTML tagove koristeći RegEx
    let textOnly = input.replace(/<[^>]*>/g, '');

    //Zamijeni HTML entitete s njihovim vizuelnim reprezentacijama
    textOnly = textOnly
        .replace(/&amp;/g, '&')  //Zamjena &amp; s &
        .replace(/&nbsp;/g, ' ') //Zamjena &nbsp; s razmakom
        .replace(/&quot;/g, '"'); //Zamjena &quot; s navodnikom

    //Prikaz rezultata u pre elementu
    document.getElementById('outputText').textContent = textOnly;
}