const assert = require("node:assert");
const Editor = require("../src/Editor");

const editor = new Editor();
const mascota = "Luna";

const atencionA = { fecha: "01/06", motivo: "A", veterinario: "Dra. Ríos", costo: 50000 };
const atencionB = { fecha: "02/06", motivo: "B", veterinario: "Dr. Gómez", costo: 60000 };
const atencionC = { fecha: "03/06", motivo: "C", veterinario: "Dra. Ríos", costo: 70000 };

function resumenPila(pila) {
  return pila.elementos.map((acc) => `${acc.tipo}(${acc.atencion.motivo})`);
}

function motivosHistorial() {
  const h = editor.registro.obtenerHistorial(mascota);
  return h ? h.aArreglo().map((x) => x.motivo) : [];
}

function logPaso(num, descripcion) {
  console.log(
    `Paso ${num} [${descripcion}]: Historial=${JSON.stringify(motivosHistorial())} | Deshacer=${JSON.stringify(resumenPila(editor.pilaDeshacer))} | Rehacer=${JSON.stringify(resumenPila(editor.pilaRehacer))}`
  );
}

// 1. agregar A
editor.agregar(mascota, atencionA);
logPaso(1, "agregar A");
assert.deepStrictEqual(motivosHistorial(), ["A"]);

// 2. agregar B
editor.agregar(mascota, atencionB);
logPaso(2, "agregar B");
assert.deepStrictEqual(motivosHistorial(), ["A", "B"]);

// 3. eliminar A
editor.eliminar(mascota, (item) => item.motivo === "A");
logPaso(3, "eliminar A");
assert.deepStrictEqual(motivosHistorial(), ["B"]);

// 4. deshacer (revierte eliminar A -> vuelve A)
editor.deshacer();
logPaso(4, "deshacer");
assert.deepStrictEqual(motivosHistorial(), ["B", "A"]);

// 5. deshacer (revierte agregar B -> quita B)
editor.deshacer();
logPaso(5, "deshacer");
assert.deepStrictEqual(motivosHistorial(), ["A"]);

// 6. rehacer (reaplica agregar B)
editor.rehacer();
logPaso(6, "rehacer");
assert.deepStrictEqual(motivosHistorial(), ["A", "B"]);

// 7. agregar C (vacía pila de rehacer)
editor.agregar(mascota, atencionC);
logPaso(7, "agregar C");
assert.deepStrictEqual(motivosHistorial(), ["A", "B", "C"]);
assert.strictEqual(editor.pilaRehacer.estaVacia(), true);

// 8. rehacer (no debe hacer nada porque rehacer está vacía)
const hizoRehacer = editor.rehacer();
logPaso(8, "rehacer (sin efecto)");
assert.strictEqual(hizoRehacer, false);
assert.deepStrictEqual(motivosHistorial(), ["A", "B", "C"]);

console.log("Secuencia completa del MiniReto 7 verificada con éxito.");