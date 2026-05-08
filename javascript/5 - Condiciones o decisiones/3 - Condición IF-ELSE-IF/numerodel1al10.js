let numUsuario = prompt("Ingrese numero del 1 al 10");

console.log(numUsuario + " Es: " + typeof numUsuario);

console.log(parseInt(numUsuario));

if (parseInt(numUsuario) <= 10) {
  // Sentencia true
  console.log("Genial!!");
} else {
  // Sentencia false
  console.log("Super mal!!");
}