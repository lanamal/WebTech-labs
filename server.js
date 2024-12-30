const express = require('express');
const app = express();
const port = 3000;

//Služi statičke datoteke iz trenutnog direktorija
app.use(express.static(__dirname));

app.listen(port, () => {
  console.log(`Server pokrenut na http://localhost:${port}`);
});