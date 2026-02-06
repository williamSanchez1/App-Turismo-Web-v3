
export interface Categoria {
  catid: number;
  catnombre: string;
}

export interface Multimedia {
  mul_id: number;
  mul_tipo: string;
  mul_url: string;
  mul_estado: boolean;
}

export interface LugarTuristico {
  lutuid: number;
  lututitulo: string;
  lutudescripcion: string;
  geo_direccion: string;
  categorias: Categoria[];
  multimedia: Multimedia[];
  calificacion_admin?: number | null;
}
