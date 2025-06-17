import { Component, Inject,OnInit,AfterViewInit, ViewChild,ElementRef  } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NoticiasService } from '../../services/noticias.service';
import { Categoria } from '../../models/categoria.model';
import { CategoriaService } from '../../services/categoria.service';
import { NoticiaCrear } from '../../models/noticia.model';
import { FormsModule } from '@angular/forms';
import { NgIf,NgFor, DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { GoogleMapsModule, MapInfoWindow, MapMarker } from '@angular/google-maps';
import { NoticiaBase } from '../../models/noticia.model';
import { ReactiveFormsModule } from '@angular/forms';
import { OnDestroy } from '@angular/core';
import { environment2 } from '../../../environments/environment';


import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { NativeDateAdapter } from '@angular/material/core';
import { MatDatepicker } from '@angular/material/datepicker';
export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'YYYY-MM-DD',
  },
  display: {
    dateInput: 'YYYY-MM-DD',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};
@Component({
  selector: 'app-noticiasmodal',
  imports: [NgIf,NgFor,MatFormFieldModule,GoogleMapsModule,CommonModule,
    MatInputModule,ReactiveFormsModule,MatIconModule,
    FormsModule,MatDatepickerModule,
    MatButtonModule,
    MatDialogModule],
    providers: [
        { provide: DateAdapter, useClass: NativeDateAdapter, deps: [MAT_DATE_LOCALE] },
        { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
        { provide: MAT_DATE_LOCALE, useValue: 'es-ES' }, // opcional: cambiar idioma
        DatePipe
      ],
  templateUrl: './noticiasmodal.component.html',
  styleUrl: './noticiasmodal.component.scss',
  standalone: true
})
export class NoticiasmodalComponent implements OnInit,  AfterViewInit,OnDestroy {
  @ViewChild('map', { static: false }) mapElementRef!: ElementRef;
  @ViewChild('direccionInput', { static: false }) direccionInputRef!: ElementRef;
  @ViewChild('direccionInput') direccionInput!: ElementRef;
  @ViewChild('inicioPicker') inicioPicker!: MatDatepicker<Date>;
  @ViewChild('finPicker') finPicker!: MatDatepicker<Date>;

  categorias: Categoria[] = [];
  noticia: Partial<NoticiaBase> = {
    catids: [],
    geo_direccion: '',
    geolatitud: undefined,
    geolongitud: undefined
  };
  selectedFiles: File[] = [];
  imagePreviews: string[] = [];
  existingImages: string[] = []; // Almacenar imágenes actuales
  loading = false;
  mensajeExito = '';
  mensajeError = '';
  constructor(
    public dialogRef: MatDialogRef<NoticiasmodalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private categoriaService: CategoriaService,
    private noticiasService: NoticiasService,
    private datePipe: DatePipe
  ) {

    const noticiaData = data?.noticia || {};

    this.noticia = {
      catids: [],
      ...noticiaData,
      geolatitud: typeof noticiaData.geolatitud === 'string'
        ? parseFloat(noticiaData.geolatitud)
        : noticiaData.geolatitud,
      geolongitud: typeof noticiaData.geolongitud === 'string'
        ? parseFloat(noticiaData.geolongitud)
        : noticiaData.geolongitud,
      // 👇 Asegura que geo_direccion tenga valor incluso si es vacío
      geo_direccion: noticiaData.geo_direccion || ''
    };

    this.existingImages = (this.noticia.multimedia || [])
      .filter(media => media.mul_tipo === 'imagen')
      .map(media => `${environment2.apiUrl}${media.mul_url}`);
  }


  ngAfterViewInit(): void {
    this.inicializarAutocomplete();
    this.cargarGoogleMapsv3();



    const input = document.getElementById('geo_direccion') as HTMLInputElement;
    if (input) {
      input.addEventListener('input', () => {
        this.noticia.geo_direccion = input.value;
      });
    }
  }
  ngOnInit(): void {
    this.cargarCategorias();


  }

  onFechaInicioCambiada(fecha: Date | null): void {
    if (fecha) {
      this.noticia.noti_fecha_inicio = this.datePipe.transform(fecha, 'yyyy-MM-dd')!;
    }
  }

  onFechaFinCambiada(fecha: Date | null): void {
    if (fecha) {
      this.noticia.noti_fecha_fin = this.datePipe.transform(fecha, 'yyyy-MM-dd')!;
    }
  }

  get categoriasSeleccionadasNombres(): string {
    const nombres = this.categorias
      .filter(cat => this.noticia.catids?.includes(cat.catid))
      .map(cat => cat.catnombre);
    return nombres.length ? nombres.join(', ') : 'Ninguna categoría seleccionada';
  }

  onCategoriasChange() {
    console.log('IDs seleccionados:', this.noticia.catids);
  }

  ngOnDestroy() {
    this.imagePreviews = [];
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    this.selectedFiles = Array.from(input.files);
    this.imagePreviews = [];

    this.selectedFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreviews.push(reader.result as string);
      };
      reader.readAsDataURL(file);
    });
  }

  preview(index: number): string {
    return this.imagePreviews[index];
  }
  private inicializarAutocomplete() {
    const input = document.getElementById('geo_direccion') as HTMLInputElement;

    if (!input) {
      console.warn('Input #geo_direccion no encontrado');
      return;
    }

    if (!window.google || !window.google.maps || !window.google.maps.places) {
      console.warn('Google Maps no está disponible aún.');
      return;
    }

    // Inicializar Autocomplete
    const autocomplete = new google.maps.places.Autocomplete(input, {
      fields: ['place_id', 'geometry', 'formatted_address'],
      types: ['address'] // Solo permitimos direcciones completas
    });
    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      if (!place.geometry?.location) return;

      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      const direccion = place.formatted_address || '';

      this.noticia.geo_direccion = direccion;
      this.noticia.geolatitud = lat;
      this.noticia.geolongitud = lng;

      // Opcional: Actualiza el input
      input.value = direccion;

      // Guarda en dataset también (backup)
      input.dataset['lat'] = lat.toString();
      input.dataset['lng'] = lng.toString();

      if (lat && lng) {
        this.iniciarMapa(lat, lng);
      }
    });
  }
  iniciarMapa(lat?: number, lng?: number) {
    const mapElement = document.getElementById('map') as HTMLElement;
    if (!mapElement || !window.google || !window.google.maps) return;

    const center = lat && lng ? { lat, lng } : { lat: -0.123456, lng: -78.123456 };

    const map = new google.maps.Map(mapElement, {
      center,
      zoom: 14,
      mapTypeId: 'roadmap'
    });

    const marker = new google.maps.Marker({
      map,
      position: center,
      title: 'Ubicación seleccionada',
      draggable: true
    });

    // Si hay coordenadas, actualizar marcador
    if (lat && lng) {
      marker.setPosition(center);
      map.setCenter(center);
    }

    // Al mover el marcador, actualizamos los valores
    google.maps.event.addListener(marker, 'dragend', () => {
      const pos = marker.getPosition();
      if (pos) {
        this.noticia.geolatitud = pos.lat();
        this.noticia.geolongitud = pos.lng();
      }
    });
  }

  cargarGoogleMapsv3() {
    const mapElement = this.mapElementRef?.nativeElement;
    if (!(window as any).google || !(google.maps && google.maps.Map)) {
      console.warn('Google Maps no está disponible aún.');
      return;
    }

    let center = { lat: -0.3389, lng: -78.4477 }; // Valor por defecto



    const map = new google.maps.Map(mapElement, {
      center,
      zoom: 14,
      mapTypeId: google.maps.MapTypeId.ROADMAP,
    });

    const marker = new google.maps.Marker({
      map,
      position: center,
      title: 'Ubicación seleccionada',
      draggable: true
    });

    // Actualiza coordenadas si mueves el marcador
    google.maps.event.addListener(marker, 'dragend', () => {
      const pos = marker.getPosition();
      if (pos) {
        this.noticia.geolatitud = pos.lat();
        this.noticia.geolongitud = pos.lng();
      }
    });
  }
  guardar(form: NgForm): void {
    if (form.invalid) {
      this.mensajeError = 'Por favor complete todos los campos obligatorios.';
      return;
    }

    this.loading = true;

    const input = document.getElementById('geo_direccion') as HTMLInputElement;

    // 👇 Garantizar que las coordenadas no sean undefined
    const lat = this.noticia.geolatitud ??
                (input.dataset && input.dataset['lat'] ? parseFloat(input.dataset['lat']) : null);
    const lng = this.noticia.geolongitud ??
                (input.dataset && input.dataset['lng'] ? parseFloat(input.dataset['lng']) : null);

    const data: any = {
      noti_titulo: this.noticia.noti_titulo!,
      noti_descripcion: this.noticia.noti_descripcion!,
      noti_fecha_inicio: this.noticia.noti_fecha_inicio,
      noti_fecha_fin: this.noticia.noti_fecha_fin,
      geo_direccion: input?.value?.trim() || this.noticia.geo_direccion?.trim() || '',
      geolatitud: lat,
      geolongitud: lng,
      imagenesAEliminar: JSON.stringify(this.imagenesAEliminar)
    };
 // Solo incluir catids si hay categor铆as seleccionadas
 if (this.noticia.catids && Array.isArray(this.noticia.catids) && this.noticia.catids.length > 0) {
  data.catids = JSON.stringify(this.noticia.catids);
}

    // 👇 Muestra en consola lo que estás enviando
    console.group('Datos enviados al backend');
    console.log('geo_direccion:', data.geo_direccion);
    console.log('geolatitud:', data.geolatitud);
    console.log('geolongitud:', data.geolongitud);
    console.log('otros campos:', {
      noti_titulo: data.noti_titulo,
      noti_descripcion: data.noti_descripcion,
      noti_fecha_inicio: data.noti_fecha_inicio,
      noti_fecha_fin: data.noti_fecha_fin
    });
    console.groupEnd();

    const formData = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key) && data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    }

    this.selectedFiles.forEach(file => {
      formData.append('imagenes', file);
    });
      this.noticiasService.crearNoticia(formData).subscribe({
        next: (response) => {
          this.loading = false;
          this.mensajeExito = '✅ Noticia creada exitosamente.';
          setTimeout(() => {
            this.dialogRef.close(true);
          }, 2000);
        },
        error: (err) => {
          this.loading = false;
          this.mensajeError = '❌ Hubo un error al crear la noticia.';
          console.error('Error:', err);
        }
      });
    }



  cancelar() {
    this.dialogRef.close(false);
  }

  eliminarNoticia() {
    if (confirm('¿Estás seguro de eliminar esta noticia?')) {
      this.noticiasService.eliminarNoticia(this.noticia.noti_id!).subscribe({
        next: () => {
          alert('✅ Noticia eliminada');
          this.dialogRef.close(true);
        },
        error: (err) => {
          alert('❌ Error al eliminar la noticia');
          console.error(err);
        }
      });
    }
  }
  // Array temporal de imágenes a eliminar (usado al guardar)
imagenesAEliminar: string[] = [];

eliminarImagen(index: number) {
  const url = this.existingImages[index];

  if (!confirm('¿Estás seguro de eliminar esta imagen?')) return;

  // Si ya tenemos el ID de la imagen (mul_id), lo usamos
  const multimediaItem = this.noticia.multimedia?.find(m => `${environment2.apiUrl}${m.mul_url}` === url);

  if (!multimediaItem || !multimediaItem.mul_id) {
    this.existingImages.splice(index, 1);
    return;
  }

  // Llamar al backend para eliminarlo de la BD
  this.noticiasService.eliminarImagen(this.noticia.noti_id!, multimediaItem.mul_id).subscribe({
    next: () => {
      // Eliminar del array que muestra las imágenes
      this.existingImages.splice(index, 1);
      alert('✅ Imagen eliminada del servidor');
    },
    error: (err) => {
      console.error('❌ Error al eliminar imagen:', err);
      alert('No se pudo eliminar la imagen');
    }
  });
}

}
