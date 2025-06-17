import { Component, OnInit } from '@angular/core';
import { ReporteService } from '../../services/reporte.service';
import { ReportePopulares } from '../../models/reportes';
import { MatDialogRef, MAT_DIALOG_DATA,MatDialog } from '@angular/material/dialog';
import { ChartModule } from 'primeng/chart';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatCardModule } from '@angular/material/card';
import { GraficosComponent } from '../graficos/graficos.component';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-reportevisita',
  imports: [MatIconModule,MatTableModule,MatCardModule,ChartModule,FormsModule,CommonModule,MatFormFieldModule],
  templateUrl: './reportevisita.component.html',
  styleUrl: './reportevisita.component.scss'
})
export class ReportevisitaComponent {
    reportePopulares: ReportePopulares[] = [];

  displayedColumns = ['lututitulo', 'visitas'];
  dataSource: ReportePopulares[] = [];

  chartDataPopulares: any;
  chartOptionsPopulares: any;


  constructor(private reporteService: ReporteService,public dialog: MatDialog
 ) {}

  ngOnInit(): void {
    this.cargarReporteVisitas();
  }
  cargarReporteVisitas(){
    this.reporteService.getLugaresPopulares().subscribe({
      next: (data) => {
        this.dataSource = data.reporte;
      },
      error: (err) => {
        console.error('Error al cargar reporte:', err);
      }
    });
  }

  abrirGrafico() {
    const chartDataPopulares = {
      labels: this.dataSource.map(d => d.lututitulo),
      datasets: [{
        label: 'Visitas',
        backgroundColor: '#FFCA28',
        data: this.dataSource.map(d => d.visitas)
      }]
    };

    const chartOptionsPopulares = {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: 'Lugares Turísticos Populares'
        }
      }
    };

    this.dialog.open(GraficosComponent, {
      data: {
        chartData: chartDataPopulares,
        chartOptions: chartOptionsPopulares
      },
      width: '800px'
    });
  }

















  generarGraficsoPopulares(datos: ReportePopulares[]) {
    const labels = datos.map(d => d.lututitulo);
    const values = datos.map(d => d.visitas);

    this.chartDataPopulares = {
      labels: labels,
      datasets: [{
        label: 'Visitas',
        backgroundColor: '#FFCA28',
        data: values
      }]
    };

    this.chartOptionsPopulares = {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: 'Lugares Turísticos Populares'
        }
      }
    };
  }



}
