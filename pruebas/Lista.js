const assert = require('assert');
const ListaEnlazada = require('../src/ListaEnlazada');

// Caso 1: Agregar al final en lista vacía
const lista1 = new ListaEnlazada();
lista1.agregarAlFinal('A');
assert.strictEqual(lista1.cabeza.dato, 'A');
assert.strictEqual(lista1.cola.dato, 'A');
assert.strictEqual(lista1.cabeza, lista1.cola);
assert.strictEqual(lista1.obtenerTamanio(), 1);

// Caso 2: Agregar al final en lista con un nodo
lista1.agregarAlFinal('B');
assert.strictEqual(lista1.cabeza.dato, 'A');
assert.strictEqual(lista1.cola.dato, 'B');
assert.strictEqual(lista1.obtenerTamanio(), 2);

// Caso 3: Agregar al final en lista con varios nodos
lista1.agregarAlFinal('C');
assert.strictEqual(lista1.cabeza.dato, 'A');
assert.strictEqual(lista1.cola.dato, 'C');
assert.strictEqual(lista1.obtenerTamanio(), 3);
assert.deepStrictEqual(lista1.aArreglo(), ['A', 'B', 'C']);

// Caso 4: Agregar al inicio en lista vacía
const lista2 = new ListaEnlazada();
lista2.agregarAlInicio('X');
assert.strictEqual(lista2.cabeza.dato, 'X');
assert.strictEqual(lista2.cola.dato, 'X');
assert.strictEqual(lista2.cabeza, lista2.cola);
assert.strictEqual(lista2.obtenerTamanio(), 1);

// Caso 5: Agregar al inicio en lista con un nodo
lista2.agregarAlInicio('Y');
assert.strictEqual(lista2.cabeza.dato, 'Y');
assert.strictEqual(lista2.cola.dato, 'X');
assert.strictEqual(lista2.obtenerTamanio(), 2);

// Caso 6: Agregar al inicio en lista con varios nodos
lista2.agregarAlInicio('Z');
assert.strictEqual(lista2.cabeza.dato, 'Z');
assert.strictEqual(lista2.cola.dato, 'X');
assert.strictEqual(lista2.obtenerTamanio(), 3);
assert.deepStrictEqual(lista2.aArreglo(), ['Z', 'Y', 'X']);

console.log('Todas las pruebas del MiniReto 2 pasaron correctamente.');

// --- Pruebas MiniReto 3: Casos borde ---

// 1. Eliminar en una lista vacía
const listaVacia = new ListaEnlazada();
assert.strictEqual(listaVacia.eliminar((x) => x === 1), null);
assert.strictEqual(listaVacia.cabeza, null);
assert.strictEqual(listaVacia.cola, null);
assert.strictEqual(listaVacia.obtenerTamanio(), 0);

// 2. Eliminar el único nodo
const listaUnica = new ListaEnlazada();
listaUnica.agregarAlFinal('UNICO');
assert.strictEqual(listaUnica.eliminar((x) => x === 'UNICO'), 'UNICO');
assert.strictEqual(listaUnica.cabeza, null);
assert.strictEqual(listaUnica.cola, null);
assert.strictEqual(listaUnica.obtenerTamanio(), 0);

// 3. Eliminar la cabeza
const listaBordes = new ListaEnlazada();
listaBordes.agregarAlFinal('N1');
listaBordes.agregarAlFinal('N2');
listaBordes.agregarAlFinal('N3');
listaBordes.agregarAlFinal('N4');

assert.strictEqual(listaBordes.eliminar((x) => x === 'N1'), 'N1');
assert.strictEqual(listaBordes.cabeza.dato, 'N2');
assert.strictEqual(listaBordes.cola.dato, 'N4');
assert.strictEqual(listaBordes.obtenerTamanio(), 3);

// 4. Eliminar la cola
assert.strictEqual(listaBordes.eliminar((x) => x === 'N4'), 'N4');
assert.strictEqual(listaBordes.cabeza.dato, 'N2');
assert.strictEqual(listaBordes.cola.dato, 'N3');
assert.strictEqual(listaBordes.cola.siguiente, null);
assert.strictEqual(listaBordes.obtenerTamanio(), 2);

// 5. Eliminar algo que no existe
assert.strictEqual(listaBordes.eliminar((x) => x === 'INEXISTENTE'), null);
assert.strictEqual(listaBordes.cabeza.dato, 'N2');
assert.strictEqual(listaBordes.cola.dato, 'N3');
assert.strictEqual(listaBordes.obtenerTamanio(), 2);

// 6. Insertar después de la cola
assert.strictEqual(listaBordes.insertarDespuesDe((x) => x === 'N3', 'N5'), true);
assert.strictEqual(listaBordes.cabeza.dato, 'N2');
assert.strictEqual(listaBordes.cola.dato, 'N5');
assert.strictEqual(listaBordes.cola.siguiente, null);
assert.strictEqual(listaBordes.obtenerTamanio(), 3);
assert.deepStrictEqual(listaBordes.aArreglo(), ['N2', 'N3', 'N5']);

console.log('Todas las pruebas de casos borde del MiniReto 3 pasaron correctamente.');