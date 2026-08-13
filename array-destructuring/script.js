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
  { 
    titulo: "Rojo carmesí", 
    categoria: "Calido", 
    puntaje: 9, 
    visto: true
  },
  { 
    titulo: "Azul cobalto", 
    categoria: "Frío", 
    puntaje: 8, 
    visto: false
  },
  { 
    titulo: "Verde esmeralda", 
    categoria: "Frío", 
    puntaje: 7, 
    visto: true
  },
  { 
    titulo: "Amarillo mostaza", 
    categoria: "Calido", 
    puntaje: 6, 
    visto: false
  }
];

// Pendiente: acceso por índice
console.log("Primer título: ", catalogo[0].titulo);
console.log("Puntaje del tercer elemento: ", catalogo[2].puntaje);

// Pendiente: línea descriptiva del segundo elemento
let estado = catalogo[1].visto ? "visto" : "pendiente";
console.log(`${catalogo[1].titulo} - ${catalogo[1].categoria} - ${catalogo[1].puntaje}/10 - ${estado}`);

// Pendiente: modificar un puntaje
catalogo[3].puntaje = 5;
console.log("Puntaje actualizado:", catalogo[3].puntaje);

// Pendiente: incorporar un quinto elemento con .push()
catalogo.push({
  titulo: "Morado púrpura", 
    categoria: "Fr'io", 
    puntaje: 10, 
    visto: true
});
console.log("Cantidad total de elementos del catálogo: ", catalogo.length);

// ===== PARTE D: destructuring =====
console.log("--- PARTE D ---");

// Pendiente: destructuring de objeto sobre catalogo[0]
let {titulo, categoria, puntaje, visto} = catalogo[0];
let observada = visto ? "visto" : "pendiente";
console.log(`${titulo} - ${categoria} - ${puntaje}/10 - ${observada}`);

// Pendiente: destructuring de objeto sobre usuario
let {nombre, ciudad} = usuario;
console.log(`Nombre: ${nombre} - Ciudad: ${ciudad}`);

// Pendiente: destructuring de array para primero y segundo
let [primero, segundo] = catalogo;
console.log("Primero:", primero.titulo);
console.log("Segundo:", segundo.titulo);

// ===== PARTE E: complementaria (opcional) =====
console.log("--- PARTE E ---");

// Tarea 18:
let { titulo: tituloDestacado } = catalogo[2];
console.log("Título destacado:", tituloDestacado);

// Tarea 19:
let { profesion = "sin datos" } = usuario;
console.log("Profesión:", profesion);

// Tarea 20:
let a = 10;
let b = 20;
console.log("Antes del intercambio - a:", a, "b:", b);
[a, b] = [b, a];
console.log("Después del intercambio - a:", a, "b:", b);