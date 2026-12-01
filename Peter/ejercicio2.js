let Usuario = "Peter";
let contraseña = 955332;
let rol = "editor"

const userValido = "Peter";
const passValida = 955332;

console.log("El Usuario es " + Usuario + " y su clave es " + contraseña);

if (Usuario === userValido && contraseña === passValida) {

    console.log("Credenciales correctas. Verificando rol...");

    if (rol === "admin") {
        console.log(" Bienvenido Administrador.");
        console.log(" Permisos: Tienes acceso total. Puedes crear, editar, eliminar y ver el contenido.");

    } else if (rol === "editor") {
        console.log(" Bienvenido Editor.");
        console.log(" Permisos: Puedes crear, editar y ver el contenido (No puedes eliminar).");

    } else if (rol === "visitante") {
        console.log("Bienvenido Visitante.");
        console.log(" Permisos: Solo tienes permiso para ver el contenido.");

    } else {

        console.log(" Error: El rol ingresado no es válido. Acceso denegado.");
    }

} else {

    console.log(" Error: Usuario o contraseña incorrectos. Acceso denegado.");
}