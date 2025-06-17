import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SolicitudService } from '../../services/solicitud.service';
import { NgFor,NgIf, DatePipe ,NgOptimizedImage} from '@angular/common';
import { environment2 } from '../../../environments/environment';
import { FormsModule } from '@angular/forms'; // ✅ Importamos FormsModule

import { MultimediaPendiente,AprobarRechazarRequest } from '../../models/multimedia.model';


@Component({
  selector: 'app-solmultimedia',
  imports: [NgIf,NgFor,CommonModule,FormsModule],
  templateUrl: './solmultimedia.component.html',
  styleUrl: './solmultimedia.component.scss',

})
export class SolmultimediaComponent implements OnInit{
 multimedias: MultimediaPendiente[] = [];
  todasLasMultimedias: MultimediaPendiente[] = [];

  loading = true;
  error = '';
  paginaActual = 1;
  itemsPorPagina = 15;

  rechazarMotivoMap: Map<number, string> = new Map();

  constructor(private adminService: SolicitudService) {}

  ngOnInit(): void {
    this.cargarMultimedias();
  }

  cargarMultimedias(): void {
    this.loading = true;
    this.adminService.getMultimediaPendientes().subscribe({
      next: (data) => {
        this.todasLasMultimedias = data;
        this._totalPaginas = Math.ceil(data.length / this.itemsPorPagina);
        this.actualizarMultimediasPaginadas();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar multimedia:', err);
        this.error = 'Error al cargar multimedia.';
        this.loading = false;
      }
    });
  }

  private _totalPaginas = 1;

  get totalPaginas(): number {
    return this._totalPaginas;
  }

  actualizarMultimediasPaginadas(): void {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    const fin = inicio + this.itemsPorPagina;
    this.multimedias = this.todasLasMultimedias.slice(inicio, fin);
  }

  cambiarPagina(nuevaPagina: number): void {
    if (nuevaPagina < 1 || nuevaPagina > this.totalPaginas) return;
    this.paginaActual = nuevaPagina;
    this.actualizarMultimediasPaginadas();
  }

  mostrarInputRechazo(mul_id: number): void {
    if (this.rechazarMotivoMap.has(mul_id)) {
      this.rechazarMotivoMap.delete(mul_id);
    } else {
      this.rechazarMotivoMap.set(mul_id, '');
    }
  }

  async confirmarRechazo(mul_id: number): Promise<void> {
    const motivo = this.rechazarMotivoMap.get(mul_id)?.trim() || '';
    if (!motivo) {
      alert('El motivo del rechazo es obligatorio.');
      return;
    }

    try {
      console.log("motivo",motivo)
      await this.adminService.rechazarMultimedia(mul_id, motivo).toPromise();
      alert('❌ Multimedia rechazada correctamente.');
      this.rechazarMotivoMap.delete(mul_id);
      this.cargarMultimedias();
    } catch (error: any) {
      console.error('Error al rechazar multimedia:', error.message);
      alert('No se pudo rechazar la multimedia.');
    }
  }
  // Este método actualiza el motivo en el mapa cuando se escribe en el input
  onMotivoRechazoChange(mul_id: number, nuevoMotivo: string): void {
    this.rechazarMotivoMap.set(mul_id, nuevoMotivo);
  }
  async confirmarAprobacion(mul_id: number): Promise<void> {
    if (!confirm('¿Estás seguro de aprobar esta multimedia?')) return;

    try {
      await this.adminService.aprobarMultimedia(mul_id).toPromise();
      alert('✅ Multimedia aprobada');
      this.cargarMultimedias();
    } catch (error: any) {
      console.error('Error al aprobar multimedia:', error.message);
      alert('No se pudo aprobar la multimedia.');
    }
  }

  getFormattedDate(dateString: string): string {
    const date = new Date(dateString);
    return `${date.getFullYear()}/${this.pad(date.getMonth() + 1)}/${this.pad(date.getDate())}`;
  }

  getFormattedTime(dateString: string): string {
    const date = new Date(dateString);
    return `${this.pad(date.getHours())}:${this.pad(date.getMinutes())}:${this.pad(date.getSeconds())}`;
  }

  private pad(n: number): string {
    return n < 10 ? '0' + n : n.toString();
  }

  getMediaUrl(relativePath: string): string {
    if (!relativePath) return '';
    const cleanPath = relativePath.replace(/^.*[\\\/]/, '');
    return `${environment2.apiUrl}/uploads/${cleanPath}`;
  }

  abrirEnNuevaVentana(url: string, tipo: 'imagen' | 'video') {
    let content = '';

    if (tipo === 'imagen') {
      content = `
        <div class="container">
          <img src="${url}" style="max-width:90vw; max-height:80vh;" />
        </div>
      `;
    } else {
      content = `
        <div class="container">
          <video controls autoplay style="max-width:90vw; max-height:80vh;">
            <source src="${url}" type="video/mp4">
            Tu navegador no soporta el elemento video.
          </video>
        </div>
      `;
    }

    const ventana = window.open('', '_blank');
    if (ventana) {
      ventana.document.write(`
        <html>
          <head>
            <title>Vista Previa</title>
            <style>
              html, body {
                margin: 0;
                padding: 0;
                height: 100%;
                background-color: #000;
                display: flex;
                justify-content: center;
                align-items: center;
              }
              .container {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 100%;
                height: 100%;
              }
              img, video {
                object-fit: contain;
              }
            </style>
          </head>
          <body>${content}</body>
        </html>
      `);
      ventana.document.close();
    }
  }
}
