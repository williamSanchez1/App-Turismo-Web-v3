export interface Multimedia {
  mul_id: number;
  mul_tipo: string;
  mul_url: string;
}
export interface MultimediaPendiente {
  mul_id: number;
  lutuid: number;
  mul_tipo: string;
  mul_url: string;
  estado_revision: string;
  lugar_nombre:string;
  fecha_creacion:string;
}
export interface AprobarRechazarRequest {
  accion: 'aprobar' | 'rechazar';
  razon?: string;
}
