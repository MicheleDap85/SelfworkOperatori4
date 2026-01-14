let totGatti = 44;
let perFila = 6;

let fileComplete = Math.floor(totGatti / perFila);
let gattiMancanti = totGatti - (fileComplete * perFila);
let gattiPerNuovaFila = perFila - gattiMancanti;

console.log("Ci sono " + fileComplete + " file di gatti e ne mancano " + gattiPerNuovaFila + " per una nuova fila, con un avanzo di " + gattiMancanti);