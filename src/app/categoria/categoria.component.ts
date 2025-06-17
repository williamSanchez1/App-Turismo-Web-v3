import { Component, OnInit } from '@angular/core';
import { CategoriaService } from '../services/categoria.service';
import { Categoria } from '../models/categoria.model';
import { CategoriaModalComponent } from './categoria-modal/categoria-modal.component';

import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef,MatDialogModule } from '@angular/material/dialog';
@Component({
  selector: 'app-categoria',
  templateUrl: './categoria.component.html',
  styleUrls: ['./categoria.component.scss'],
  standalone: true,
  imports: [
    MatCardModule,MatDialogModule,FormsModule,CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule  ]
})
export class CategoriaComponent implements OnInit {
  categorias: Categoria[] = [];

  constructor(private categoriaService: CategoriaService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriaService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: (err) => {
        console.error('Error al cargar categorías', err);
      }
    });
  }

  abrirModalCrear() {
    const dialogRef = this.dialog.open(CategoriaModalComponent, {
      data: { modo: 'crear' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cargarCategorias(); // Refresca la lista
      }
    });
  }

  abrirModalEditar(categoria: Categoria) {
    const dialogRef = this.dialog.open(CategoriaModalComponent, {
      data: {
        modo: 'editar',
        categoria
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cargarCategorias(); // Refresca la lista
      }
    });
  }

  eliminarCategoria(categoria: Categoria) {
    if (confirm(`¿Estás seguro de desactivar "${categoria.catnombre}"?`)) {
      this.categoriaService.eliminarCategoria(categoria.catid).subscribe({
        next: () => {
          alert('✅ Categoría desactivada correctamente');
          this.cargarCategorias();
        },
        error: (err) => {
          alert('❌ Error al desactivar la categoría');
          console.error(err);
        }
      });
    }
  }
}
