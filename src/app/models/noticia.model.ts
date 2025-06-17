export interface Categoria {
  catid: number | null;
  catnombre: string | null;
}

export interface Multimedia {
  mul_id: number;
  mul_tipo: string;
  mul_url: string;
}


export interface NoticiaBase {
  noti_id?: number;
  noti_titulo: string;
  noti_descripcion: string;
  noti_fecha_inicio: string; // ISO date
  noti_fecha_fin: string;    // ISO date
  geo_direccion?: string;
  geolatitud?: number;
  geolongitud?: number;
  catids?: number[];
  categorias?: Categoria[];
  multimedia?: Multimedia[];

}
export interface NoticiaCrear {
  noti_id:number;
  noti_titulo: string;
  noti_descripcion: string;
  noti_fecha_inicio: string; // formato ISO: YYYY-MM-DD
  noti_fecha_fin: string;    // formato ISO: YYYY-MM-DD
  geo_direccion?: string;
  geolatitud?: number;
  geolongitud?: number;
  catids?: number[]; // Aquí solo enviamos los IDs de categorías
}
export interface Noticia {
  noti_id: number;
  noti_titulo: string;
  noti_descripcion: string;
  noti_fecha_publicacion: string; // ISO string (Date)
  noti_fecha_inicio: string; // ISO date string
  noti_fecha_fin: string;
  geoid:number;
  geo_direccion:string;
  geolatitud?: number;
  geolongitud?: number;
  categorias: Array<{ catid: number; catnombre: string }>;
  multimedia: Array<{ mul_id: number; mul_tipo: string; mul_url: string }>;
  estado_vigencia: 'vencida' | 'activa' | 'próxima_a_vencer' | 'inactiva';
}
