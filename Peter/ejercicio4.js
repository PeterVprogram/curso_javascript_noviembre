
let nombre = "Laptop Gamer";
let precio = 3500;
let categoria = "tecnologia";

console.log(`--- Analizando producto: ${nombre} ---`);
console.log(`Precio base: S/ ${precio} | Categoría: ${categoria.toUpperCase()}\n`);

let impuesto = 0;
let clasificacion = "";
let precioFinal = 0;


if (categoria === "tecnologia") {


    if (precio >= 2000) {
        impuesto = 0.18;
        clasificacion = "Lujo";
    } else {
        impuesto = 0.10;
        clasificacion = "Básico";
    }

} else if (categoria === "alimentos") {


    if (precio >= 100) {
        impuesto = 0.05;
        clasificacion = "Premium";
    } else {
        impuesto = 0;
        clasificacion = "Básico";
    }

} else if (categoria === "ropa") {


    if (precio >= 500) {
        impuesto = 0.15;
        clasificacion = "Lujo";
    } else {
        impuesto = 0.08;
        clasificacion = "Estándar";
    }

} else {

    console.log(" Error: Categoría no válida.");
}


if (impuesto > 0 || clasificacion !== "") {
    precioFinal = precio + (precio * impuesto);

    console.log(` Producto registrado:`);
    console.log(`- Clasificación: ${clasificacion}`);
    console.log(`- Impuesto aplicado: ${impuesto * 100}%`);
    console.log(`- Precio Final a pagar: S/ ${precioFinal.toFixed(2)}`);
}