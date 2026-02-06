import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LugarTuristico } from '../models/lugarturistico.model';
import { LugarTuristicoService } from '../services/lugarTuristico.service';
import { IonContent } from "@ionic/angular/standalone";

@Component({
  selector: 'app-adminlugarturistico',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule // Necesario si usas [(ngModel)] o formularios
  ],
  templateUrl: './adminlugarturistico.component.html',
  styleUrls: ['./adminlugarturistico.component.scss']
})
export class AdminlugarturisticoComponent implements OnInit {
  lugares: LugarTuristico[] = [];
  loading = true;

  constructor(private lugarService: LugarTuristicoService) {}

  ngOnInit() {
    this.cargarLugares();
  }

  cargarLugares() {
    this.lugarService.getLugaresTuristicos().subscribe({
      next: (data) => {
        this.lugares = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar lugares:', err);
        this.loading = false;
        alert('Error al cargar los lugares turísticos.');
      }
    });
  }

  // Método que ya tenías, pero mejorado
  onCalificar(lutuid: number, event: any): void {
  const valor = event.target.value;

  if (valor === '') {
    // 🗑️ Eliminar calificación
    this.lugarService.eliminarCalificacion(lutuid).subscribe({
      next: () => {
        const lugar = this.lugares.find(l => l.lutuid === lutuid);
        if (lugar) {
          lugar.calificacion_admin = null;
        }
      },
      error: (err: any) => { // 👈 tipado explícito
        console.error('Error al eliminar calificación:', err);
        alert('No se pudo eliminar la calificación. Inténtalo de nuevo.');
      }
    });
  } else {
    // ✏️ Asignar nueva calificación
    const calificacion = +valor;
    this.lugarService.asignarCalificacionAdmin(lutuid, calificacion).subscribe({
      next: () => {
        const lugar = this.lugares.find(l => l.lutuid === lutuid);
        if (lugar) {
          lugar.calificacion_admin = calificacion;
        }
      },
      error: (err: any) => { // 👈 tipado explícito
        console.error('Error al asignar calificación:', err);
        alert('No se pudo asignar la calificación. Inténtalo de nuevo.');
      }
    });
  }
}
  renderStars(rating: number): string {
  const fullStars = '★'.repeat(Math.floor(rating));
  const emptyStars = '☆'.repeat(5 - Math.floor(rating));
  return fullStars + emptyStars;
}

}
