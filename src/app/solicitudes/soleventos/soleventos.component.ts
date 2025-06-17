import { Component } from '@angular/core';

import { } from '../../models/multimedia.model';
import { SolicitudService} from '../../services/solicitud.service';
import { EventoPendiente } from '../../models/Solicitud.model';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIf,NgFor, DatePipe } from '@angular/common';

//import
@Component({
  selector: 'app-soleventos',
  imports: [CommonModule,FormsModule,NgIf,NgFor, DatePipe ],
  templateUrl: './soleventos.component.html',
  styleUrl: './soleventos.component.scss'
})
export class SoleventosComponent {
eventos: EventoPendiente[] = [];
  isLoading = true;
  error = false;

  // Para rechazar evento
  rechazarMotivo: string = '';
  eventoARechazarId: number | null = null;

  constructor(private solicitudService: SolicitudService) {}

  ngOnInit(): void {
    this.cargarEventosPendientes();
  }

  async cargarEventosPendientes() {
    this.isLoading = true;
    this.error = false;

    try {
      const data = await this.solicitudService.getEventosPendientes().toPromise(); // ✅ Guarda la respuesta
      this.eventos = data || [];
    } catch (err) {
      console.error('Error al cargar eventos:', err);
      this.error = true;
    } finally {
      this.isLoading = false;
    }
  }

  async aprobar(evento: EventoPendiente) {
    if (!confirm(`¿Estás seguro de aprobar "${evento.eve_nombre}"?`)) return;

    try {
      await this.solicitudService.aprobarEvento(evento.eve_id).toPromise();
      alert('✅ Evento aprobado');
      this.cargarEventosPendientes(); // Recargar lista
    } catch (error: any) {
      alert('❌ No se pudo aprobar el evento.');
    }
  }

  mostrarInputRechazo(eventoId: number) {
    this.eventoARechazarId = eventoId;
    this.rechazarMotivo = '';
  }

  async enviarRechazo(evento: EventoPendiente) {
    if (!this.rechazarMotivo.trim()) {
      alert('El motivo es obligatorio');
      return;
    }

    try {
      await this.solicitudService.rechazarEvento(evento.eve_id, this.rechazarMotivo).toPromise();
      alert('❌ Evento rechazado');
      this.cargarEventosPendientes();
      this.eventoARechazarId = null;
      this.rechazarMotivo = '';
    } catch (error: any) {
      alert(`No se pudo rechazar el evento. ${error.message}`);
    }
  }
}
