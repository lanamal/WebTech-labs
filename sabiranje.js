function sabiranje() {
    let a = document.getElementById("sabirak1").value;
    let b = document.getElementById("sabirak2").value;
    let c = parseInt(a) + parseInt(b); //ovdje umjesto c=a+b pišemo parseFloat() jer trebamo int a ne string
    document.getElementById("zbir").value = c;
}