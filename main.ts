import { agregarTarea, listarTareas, editarTarea, borrarTarea, buscarTareas, cargarTareas } from "./taskManager";
import { Dificultad } from "./types";

function main() {
  cargarTareas();

  agregarTarea("Estudiar TS", "Repasar modularización", "01/10/2025", 100, Dificultad.MEDIO);
  agregarTarea("Hacer ejercicio", "", "05/10/2025", 0, Dificultad.FACIL);

  console.log("Todas las tareas:", listarTareas());

  editarTarea(1, { estado: 3 }); // Marcar como TERMINADA
  console.log("Después de editar:", listarTareas());

  borrarTarea(2);
  console.log("Después de borrar:", listarTareas());

  console.log("Buscar 'TS':", buscarTareas("TS"));
}

main();
