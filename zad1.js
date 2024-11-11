function toggleNode(id) {
    var node = document.getElementById(id);
    var toggle = document.getElementById("toggle-" + id); //Izbor specifičnog dugmeta

    //Reagovanje u različitim situacijama
    if (node.style.display === "none" || node.style.display === "") {
        node.style.display = "block";  //Prikaži dijete
        toggle.textContent = "-";      //Promijeni + u -
    } else {
        node.style.display = "none";   //Sakrij dijete
        toggle.textContent = "+";      //Promijeni - u +
    }
}