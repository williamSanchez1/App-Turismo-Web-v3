import { Component, OnInit } from '@angular/core';
import { ReporteService } from '../services/reporte.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { ReporteCalificaciones,ReportePopulares } from '../models/reportes';
import { ChartModule } from 'primeng/chart';
import { RouterModule } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { GraficosComponent } from './graficos/graficos.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-reporte',
  templateUrl: './reporte.component.html',
  styleUrls: ['./reporte.component.scss'],
  standalone: true,
  imports: [
    CommonModule,ChartModule,RouterModule,
    MatCardModule,MatIconModule,
    MatTableModule
  ]
})
export class ReporteComponent implements OnInit {

  reporteCalificaciones: ReporteCalificaciones[] = [];
  //reportePopulares: ReportePopulares[] = [];


  // Datos para gráficos
  chartDataCalificaciones: any;
  chartOptionsCalificaciones: any;

  displayedColumnsCalificaciones = ['lututitulo', 'promedio_calificaciones', 'total_calificaciones'];

  constructor(private reporteService: ReporteService,
    public dialog: MatDialog) {}

  ngOnInit(): void {
    this.cargarRerpotePromedioxCalificacion();
    //this.obtenerLugaresPopulares();
  }

  cargarRerpotePromedioxCalificacion(){
    this.reporteService.obtenerPromedioCalificaciones().subscribe({
      next: (data) => {
        this.reporteCalificaciones = data.reporte;
      },
      error: (err) => {
        console.error('Error al cargar reporte de calificaciones:', err);
      }
    });
  }
   getPromedio(value: string): number {
    return parseFloat(value);
  }

  abrirGrafico() {
    const chartDataCalificaciones = {
      labels: this.reporteCalificaciones.map(d => d.lututitulo),
      datasets: [{
        label: 'Promedio',
        backgroundColor: '#42A5F5',
        data: this.reporteCalificaciones.map(d => parseFloat(d.promedio_calificaciones).toFixed(2))
      }]
    };
    const chartOptionsCalificaciones = {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: 'Promedio de calificaciones por lugar'
        }
      }
    };
    this.dialog.open(GraficosComponent, {
      data: {
        chartData: chartDataCalificaciones,
        chartOptions: chartOptionsCalificaciones
      },
      width: '900px'
    });
  }





















}
