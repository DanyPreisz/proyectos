let opcionUser = prompt(`
Elija una opción:
1: Libros
2: Películas
3: Juegos
`);

switch (opcionUser) {
  case "1":
    console.log("Principito");
    break;
  case "2":
    console.log("Matrix");
    break;
  case "3":
    console.log("NFS");
    break;
  default:
    console.log("Opción no válida");
    break;
}