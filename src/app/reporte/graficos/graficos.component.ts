import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ChartModule } from 'primeng/chart';
import { MatDialogModule } from '@angular/material/dialog';
@Component({
  selector: 'app-graficos',
  imports: [ChartModule,MatDialogModule],
  templateUrl: './graficos.component.html',
  styleUrl: './graficos.component.scss'
})
export class GraficosComponent {
  chartData: any;
  chartOptions: any;

  constructor(
    public dialogRef: MatDialogRef<GraficosComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.chartData = data.chartData;
    this.chartOptions = data.chartOptions;
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
