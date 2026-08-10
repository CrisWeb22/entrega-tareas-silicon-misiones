// ===== PARTE A: array de valores simples =====
console.log("--- PARTE A ---");

let categorias = ["rojo", "azul", "verde", "amarillo"];

// Pendiente: mostrar el array completo y su cantidad de elementos
console.log(categorias);
console.log("Cantidad de categorias: ", categorias.length);
// Pendiente: mostrar el primer elemento y el último (a partir de .length)
console.log("Primera categoria: ", categorias[0]);
console.log("Última categoria:", categorias[categorias.length - 1]);
// Pendiente: incorporar un elemento con .push()
categorias.push("violeta");
console.log("Cantidad de categorias: ", categorias.length);
// Pendiente: eliminar el último con .pop() y guardar el valor devuelto
let categoriaEliminada = categorias.pop();
console.log("Categoria eliminada:", categoriaEliminada);

// ===== PARTE B: objeto =====
console.log("--- PARTE B ---");

let usuario = {
  nombre: "Antonio",
  edad: 22,
  ciudad: "Posadas",
  temaFavorito: "colores"
};

// Pendiente: construir y mostrar una frase con las propiedades del objeto
console.log("Nombre: " + usuario.nombre + " - Edad: " + usuario.edad + " - Ciudad: " + usuario.ciudad + " - Tema favorito: " + usuario.temaFavorito);
// Pendiente: modificar una propiedad existente
usuario.edad = 25;
console.log("Edad actualizada: ", usuario.edad);
// Pendiente: incorporar una propiedad nueva
usuario.profesion = "Artista plastico";
console.log(usuario);

// ===== PARTE C: array de objetos =====
console.log("--- PARTE C ---");

let catalogo = [
  { titulo: "", categoria: "", puntaje: 0, visto: false }
  // Completar hasta alcanzar un mínimo de cuatro elementos
];

// Pendiente: acceso por índice
// Pendiente: línea descriptiva del segundo elemento
// Pendiente: modificar un puntaje
// Pendiente: incorporar un quinto elemento con .push()

// ===== PARTE D: destructuring =====
console.log("--- PARTE D ---");

// Pendiente: destructuring de objeto sobre catalogo[0]
// Pendiente: destructuring de objeto sobre usuario
// Pendiente: destructuring de array para primero y segundo
