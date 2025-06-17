export interface Categoria {
  catid: number;
  catnombre: string;
  catestado: boolean;
  cat_tipo: 'principal' | 'derivada';
  catid_padre: number | null;
}
