export enum Estado {
  PENDIENTE = 1,
  EN_CURSO,
  TERMINADA,
  CANCELADA,
}

export enum Dificultad {
  FACIL = 1,
  MEDIO,
  DIFICIL,
}

export type Tarea = {
  id: number;
  titulo: string;
  descripcion: string;
  estado: Estado;
  dificultad: Dificultad;
  fechaCreacion: string;
  fechaVencimiento: string;
  fechaEdicion: string;
  costo: number;
};
