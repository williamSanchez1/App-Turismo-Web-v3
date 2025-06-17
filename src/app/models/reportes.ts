export interface ReporteCalificaciones {
  lutuid: number;
  lututitulo: string;
  promedio_calificaciones: string; // Puedes convertirlo a número si lo necesitas
  total_calificaciones: string;    // Lo mismo, puedes usar Number()
}
export interface ReportePopulares {
  lutuid: number;
  lututitulo: string;
  visitas: number;
}
