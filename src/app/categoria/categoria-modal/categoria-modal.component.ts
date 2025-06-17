import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Categoria } from '../../models/categoria.model';
import { CategoriaService } from '../../services/categoria.service';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

import { MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
@Component({
  selector: 'app-categoria-modal',
  templateUrl: './categoria-modal.component.html',
  styleUrls: ['./categoria-modal.component.scss'],
  standalone: true,
  imports: [
    MatFormFieldModule,MatDialogModule,MatSelectModule,
    MatInputModule,CommonModule,
    FormsModule,
    MatButtonModule
  ]
})
export class CategoriaModalComponent {
  modo: 'crear' | 'editar' = 'crear';
  categoria: Partial<Categoria> = {
    cat_tipo: 'principal',
    catid_padre: null
  };
  categoriasPrincipales: Categoria[] = [];

  constructor(
    public dialogRef: MatDialogRef<CategoriaModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private categoriaService: CategoriaService
  ) {
    this.modo = data.modo;
    this.categoria = data.categoria || {};

    // Cargar categorías principales para el select
    this.categoriaService.getCategoriasPrincipales().subscribe({
      next: (data) => {
        this.categoriasPrincipales = data;
      },
      error: (err) => {
        console.error('Error al cargar categorías principales:', err);
      }
    });
  }
onTipoCambio(event: any) {
  this.categoria.cat_tipo = event.value;
  if (event.value === 'principal') {
    this.categoria.catid_padre = null; // Reiniciar si es principal
  }
}
  guardar() {
  if (!this.categoria.catnombre) return;

  // Validación manual de campos
  const payload: any = {
    catnombre: this.categoria.catnombre,
    catestado: this.categoria.catestado ?? true,
    cat_tipo: this.categoria.cat_tipo ?? 'principal'
  };

  // Solo agrega catid_padre si es derivada
  if (payload.cat_tipo === 'derivada' && this.categoria.catid_padre) {
    payload.catid_padre = this.categoria.catid_padre;
  } else {
    delete payload.catid_padre; // Asegúrate de no mandarlo si es principal
  }

  if (this.modo === 'crear') {
    this.categoriaService.crearCategoria(payload).subscribe({
      next: () => {
        alert('✅ Categoría creada');
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error al crear categoría:', err);
        alert(`❌ Error: ${err.message}`);
      }
    });
  } else {
    this.categoriaService.actualizarCategoria(this.categoria.catid!, payload).subscribe({
      next: () => {
        alert('✅ Categoría actualizada');
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error al actualizar:', err);
        alert(`❌ Error: ${err.message}`);
      }
    });
  }
}
}
