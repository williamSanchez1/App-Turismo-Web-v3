import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, Inject, ChangeDetectorRef } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { Noticia } from '../../models/noticia.model';
import { Categoria } from '../../models/categoria.model';
import { NoticiasService } from '../../services/noticias.service';
import { CategoriaService } from '../../services/categoria.service';
import { environment2 } from '../../../environments/environment';
import { NoticiaBase } from '../../models/noticia.model';
import { Multimedia } from '../../models/multimedia.model';
import { MatDialogModule } from '@angular/material/dialog';
import { NgIf,NgFor, DatePipe } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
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
  selector: 'app-noticiamodale',
  imports: [
    MatFormFieldModule,MatDatepickerModule,MatNativeDateModule,
  MatInputModule,MatIconModule,
  MatSelectModule,
  FormsModule,
  MatDialogModule,
  NgIf,NgFor,CommonModule],
  templateUrl: './noticiamodale.component.html',
  styleUrl: './noticiamodale.component.scss',
  providers: [
    { provide: DateAdapter, useClass: NativeDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
    { provide: MAT_DATE_LOCALE, useValue: 'es-ES' }, // opcional: cambiar idioma
    DatePipe
  ]
})
export class NoticiamodaleComponent implements OnInit, AfterViewInit{
  @ViewChild('direccionInput', { static: true }) direccionInput!: ElementRef;
  @ViewChild('map', { static: false }) mapElementRef!: ElementRef;
  @ViewChild('inicioPicker') inicioPicker!: MatDatepicker<Date>;
  @ViewChild('finPicker') finPicker!: MatDatepicker<Date>;
  noticia: Partial<NoticiaBase> = {
    geo_direccion: '',
    geolatitud: undefined,
    geolongitud: undefined,
    catids: [],
    categorias: [],
    multimedia: []
  };

  categorias: Categoria[] = [];
  existingImages: string[] = [];
  imagePreviews: string[] = [];
  imagenesAEliminar: string[] = [];

  loading = false;
  mensajeExito = '';
  mensajeError = '';

  constructor(
    public dialogRef: MatDialogRef<NoticiamodaleComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private noticiasService: NoticiasService,
    private categoriaService: CategoriaService,
    private datePipe: DatePipe,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarPrevisualizaciones()
    if (this.data?.noticia) {
      this.noticia = { ...this.data.noticia };
      console.log('Noticia recibida en modal:', this.noticia);
    }

    // 👇 Cargar todas las categorías del backend
    this.categoriaService.getCategorias().subscribe({
      next: (categorias) => {
        this.categorias = categorias;

        // Si la noticia ya tiene categorías, actualiza los catids seleccionados
        if (this.data?.noticia && this.data.noticia.categorias && Array.isArray(this.data.noticia.categorias)) {
          this.noticia.catids = this.data.noticia.categorias.map((c: Categoria) => c.catid);        } else if (this.data?.noticia && this.data.noticia.catids) {
          this.noticia.catids = [...this.data.noticia.catids];
        }
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
      }
    });

    // Formatear fechas
    if (this.noticia.noti_fecha_inicio) {
      const fechaInicio = new Date(this.noticia.noti_fecha_inicio);
      this.noticia.noti_fecha_inicio = this.datePipe.transform(fechaInicio, 'yyyy-MM-dd')!;
    }

    if (this.noticia.noti_fecha_fin) {
      const fechaFin = new Date(this.noticia.noti_fecha_fin);
      this.noticia.noti_fecha_fin = this.datePipe.transform(fechaFin, 'yyyy-MM-dd')!;
    }



    // Cargar imágenes existentes
    this.existingImages = (this.noticia.multimedia || [])
      .filter(media => media.mul_tipo === 'imagen')
      .map(media => `${environment2.apiUrl}${media.mul_url}`);

    // Si no hay catids, inicializar como array vacío
    if (!this.noticia.catids) {
      this.noticia.catids = [];
    }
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



  ngAfterViewInit(): void {
    setTimeout(() => {
    this.inicializarAutocomplete(); // Google Places
    this.cargarGoogleMapsv3();
    // 👇 Verificar que el input exista y tenga valor
    const input = this.direccionInput?.nativeElement as HTMLInputElement | null;

    if (input && this.noticia.geo_direccion) {
      input.value = this.noticia.geo_direccion;
      console.log('Dirección asignada:', input.value);
    } else {
      console.warn('No se encontró el input o no hay dirección guardada');
      return; // 👈 Tu mensaje personalizado "No se encontró el input..."
    }

    // 👇 Inicializar mapa solo si hay coordenadas
    if (this.noticia.geolatitud && this.noticia.geolongitud) {
      console.log('Iniciando mapa con coordenadas:', {
        lat: this.noticia.geolatitud,
        lng: this.noticia.geolongitud
      });

      this.iniciarMapa(this.noticia.geolatitud, this.noticia.geolongitud);
  }

  // Escuchar cambios manuales en el campo de dirección
  if (input) {
    input.addEventListener('input', () => {
      this.noticia.geo_direccion = input.value;
      console.log('Dirección actualizada manualmente:', input.value);
    });

  }
  },0);
}

cargarGoogleMapsv3() {
  if (this.mapElementRef && this.mapElementRef.nativeElement) {
    const mapElement = this.mapElementRef.nativeElement as HTMLElement;

    const center = { lat: this.noticia.geolatitud!, lng: this.noticia.geolongitud! };

    const map = new google.maps.Map(mapElement, {
      center,
      zoom: 14,
      mapTypeId: google.maps.MapTypeId.ROADMAP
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
}
  get categoriasSeleccionadasNombres(): string {
    if (!this.categorias.length || !this.noticia.catids?.length) return 'Ninguna categoría seleccionada';

    const nombres = this.categorias
      .filter(c => this.noticia.catids?.includes(c.catid))
      .map(c => c.catnombre);

    return nombres.join(', ');
  }
  // Método para inicializar el mapa con marcador arrastrable
  iniciarMapa(lat: number, lng: number): void {
    const mapElement = document.getElementById('map') as HTMLElement;
    if (!mapElement || !window.google || !google.maps) return;

    const center = { lat, lng };

    const map = new google.maps.Map(mapElement, {
      center,
      zoom: 14,
      mapTypeId: google.maps.MapTypeId.ROADMAP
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
        console.log('Marcador movido a nuevas coordenadas:', {
          lat: pos.lat(),
          lng: pos.lng()
        });
      }
    });
  }
  // Manejo de selección de nuevas imágenes

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const files = Array.from(input.files);

      // Limpiar previsualizaciones anteriores si es necesario
      this.imagePreviews = [];

      // Generar previsualizaciones
      files.forEach(file => {
        const reader = new FileReader();
        this.cdr.detectChanges();
        reader.readAsDataURL(file);
      });
    }
  }


  inicializarAutocomplete() {
    const input = this.direccionInput?.nativeElement as HTMLInputElement;

    if (!input || !window.google || !google.maps || !google.maps.places) {
      console.warn('Google Maps API no cargada o input no encontrado');
      return;
    }

    const autocomplete = new google.maps.places.Autocomplete(input, {
      types: ['address'],
      fields: ['place_id', 'geometry', 'formatted_address']
    });

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();

      if (!place.geometry?.location) {
        console.warn('No se encontró ubicación desde el lugar seleccionado');
        return;
      }

      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      const direccion = place.formatted_address || '';

      this.noticia.geo_direccion = direccion;
      this.noticia.geolatitud = lat;
      this.noticia.geolongitud = lng;

      this.iniciarMapa(lat, lng);
    });
  }
  // Guardar cambios
  guardar(form: NgForm): void {
    if (form.invalid) {
      this.mensajeError = 'Por favor complete todos los campos obligatorios.';
      return;
    }

    this.loading = true;

    const input = this.direccionInput?.nativeElement as HTMLInputElement | null;

    // Garantizar que los valores sean correctos
    const lat = this.noticia.geolatitud ?? null;
    const lng = this.noticia.geolongitud ?? null;

    const data: any = {
      noti_titulo: this.noticia.noti_titulo!,
      noti_descripcion: this.noticia.noti_descripcion!,
      noti_fecha_inicio: this.noticia.noti_fecha_inicio,
      noti_fecha_fin: this.noticia.noti_fecha_fin,
      geo_direccion: input?.value || this.noticia.geo_direccion || '',
      geolatitud: lat,
      geolongitud: lng,
      catids: JSON.stringify(this.noticia.catids || []),
      imagenesAEliminar: JSON.stringify(this.imagenesAEliminar)
    };

    const formData = new FormData();

    // Agregar datos normales
    for (const key in data) {
      if (data.hasOwnProperty(key) && data[key] !== null && data[key] !== '') {
        formData.append(key, data[key]);
      }
    }

    // Agregar nuevas imágenes
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files.length > 0) {
      Array.from(fileInput.files).forEach(file => {
        formData.append('imagenes', file);
      });
    }

    // Llamar al servicio de actualización
    this.noticiasService.updateNoticia(this.noticia.noti_id!, formData).subscribe({
      next: () => {
        this.loading = false;
        this.mensajeExito = '✅ Noticia actualizada exitosamente.';
        setTimeout(() => {
          this.dialogRef.close(true);
        }, 1500);
      },
      error: (err) => {
        this.loading = false;
        this.mensajeError = '❌ Error al actualizar la noticia.';
        console.error(err);
      }
    });
  }

  cancelar(): void {
    this.dialogRef.close();
  }
  imagenesPreview: string[] = [];
  cargarPrevisualizaciones() {
    this.imagenesPreview = [];

    // Agrega imágenes existentes desde la API (URLs absolutas)
    this.imagenesPreview = this.existingImages.slice(); // Copia las existentes

    // Agrega previsualizaciones de nuevas imágenes si hay input
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    if (fileInput && fileInput.files) {
      Array.from(fileInput.files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.imagenesPreview.push(e.target.result);
        };
        reader.readAsDataURL(file);
      });
    }
  }

  eliminarImagen(index: number): void {
    const imagen = this.noticia.multimedia?.filter(m => m.mul_tipo === 'imagen')[index];

    if (!imagen || !imagen.mul_id || !this.noticia.noti_id) {
      console.error('No se puede eliminar la imagen. Faltan datos.');
      return;
    }

    if (!confirm('¿Estás seguro de eliminar esta imagen?')) return;

    this.noticiasService.eliminarImagen(this.noticia.noti_id, imagen.mul_id).subscribe({
      next: () => {
        // Elimina de la vista local
        this.existingImages.splice(index, 1);
        if (this.noticia.multimedia) {
          this.noticia.multimedia = this.noticia.multimedia.filter((m, i) => i !== index);
        }
        this.mensajeExito = '✅ Imagen eliminada exitosamente.';
      },
      error: (err) => {
        this.mensajeError = '❌ Error al eliminar la imagen.';
        console.error(err);
      }
    });
  }


}
