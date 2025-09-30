import fs from "fs";
import { Tarea, Estado, Dificultad } from "./types";

const ARCHIVO_TAREAS = "tareas.json";
let tareas: Tarea[] = [];

// --- Funciones auxiliares ---
export function cargarTareas(): void {
  if (fs.existsSync(ARCHIVO_TAREAS)) {
    const datos = fs.readFileSync(ARCHIVO_TAREAS, "utf8");
    tareas = JSON.parse(datos);
  }
}

export function guardarTareas(): void {
  fs.writeFileSync(ARCHIVO_TAREAS, JSON.stringify(tareas, null, 2));
}

export function agregarTarea(
  titulo: string,
  descripcion: string,
  fechaVencimiento: string,
  costo: number,
  dificultad: Dificultad
): void {
  const fechaActual = new Date().toLocaleString("es-AR");
  const id = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 1;

  const nueva: Tarea = {
    id,
    titulo,
    descripcion,
    estado: Estado.PENDIENTE,
    dificultad,
    fechaCreacion: fechaActual,
    fechaVencimiento,
    fechaEdicion: fechaActual,
    costo,
  };

  tareas.push(nueva);
  guardarTareas();
}

export function editarTarea(id: number, cambios: Partial<Tarea>): void {
  const i = tareas.findIndex(t => t.id === id);
  if (i === -1) return;

  tareas[i] = { ...tareas[i], ...cambios, fechaEdicion: new Date().toLocaleString("es-AR") };
  guardarTareas();
}

export function borrarTarea(id: number): void {
  tareas = tareas.filter(t => t.id !== id);
  guardarTareas();
}

export function listarTareas(): Tarea[] {
  return tareas;
}

export function buscarTareas(palabra: string): Tarea[] {
  return tareas.filter(t => t.titulo.toLowerCase().includes(palabra.toLowerCase()));
}
