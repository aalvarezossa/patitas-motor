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