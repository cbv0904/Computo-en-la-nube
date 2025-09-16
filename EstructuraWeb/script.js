/* Imprime lista de nombres
   Crea un programa en JavaScript que cumpla con lo siguiente:
   1. Define una lista de objeto llamado grupo.
      Este objeto debe tener una lista de 10 nombres separados por nombre y apellido.
   2. Crea una función llamada imprimirNombres.
      Esta función debe recorrer la lista de nombres
      y mostrarlos en la consola uno a uno.
   3. Llama a la función imprimirNombres para mostrar todos los nombres.
*/

const grupo = [
  { nombre: "Eduardo", apellido: "Martinez" },
  { nombre: "Heber", apellido: "Zurita" },
  { nombre: "Jesus", apellido: "Rojas" },
  { nombre: "Pedro", apellido: "Osuna" },
  { nombre: "Joaquin", apellido: "Tiznado" },
  { nombre: "Carlos", apellido: "Barbosa" },
  { nombre: "Juan", apellido: "Solis" },
  { nombre: "Daniela", apellido: "Gutierrez" },
  { nombre: "Rosa", apellido: "Ramírez" },
  { nombre: "Yamileth", apellido: "Torres" }
];

function imprimirNombres() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  grupo.forEach(persona => {
    console.log(`${persona.nombre} ${persona.apellido}`);
    const li = document.createElement("li");
    li.textContent = `${persona.nombre} ${persona.apellido}`;
    lista.appendChild(li);
  });
}
