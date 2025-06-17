// models/solicitud.model.ts

export interface Solicitud {
  solid: number;
  geoid: number | null;
  userid: number | null;
  catid: number;
  lututitulo: string;
  lutudescripcion: string;
  lutu_fecha: string;
  lutuhorainicio: string | null;
  lutuhorafin: string | null;
  sol_estado: string;
  sol_observacion: string | null;
  sol_fecha_creacion: string;
  geolatitud?: number | null;
  geolongitud?: number | null;
}

export interface CalificacionPendiente {
  calid: number;
  userid: number;
  usuario: string;
  lutuid: number;
  lugar: string;
  calipuntaje: number;
  calicomentario: string;
  califecha: string;
}
export interface EventoPendiente {
  eve_id: number;
  eve_nombre: string;
  eve_descripcion: string;
  eve_fechainicio: string; // ISO Date
  eve_fechafin: string;
  eve_hora_inicio: string; // "HH:mm"
  eve_hora_fin: string;
  eve_estado:string;
  userid: number;
  lutuid: number;
  lututitulo:string;
  usuario: string;
  lugar_turistico: string;
}
// models/multimedia.model.ts

export interface MultimediaPendiente {
  mul_id: number;
  lugar_nombre: string;
  mul_tipo: 'imagen' | 'video';
  mul_url: string;
  fecha_creacion: string;
}

export interface AprobarRechazarRequest {
  accion: 'aprobar' | 'rechazar';
  razon?: string;
}
