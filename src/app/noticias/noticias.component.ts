import { Component, OnInit } from '@angular/core';
import { NoticiasService } from '../services/noticias.service';
import { Noticia } from '../models/noticia.model';
import { NgFor, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { NoticiasmodalComponent } from './noticiasmodal/noticiasmodal.component';
import { MatDialog } from '@angular/material/dialog';
import { CategoriaService } from '../services/categoria.service';
import { Categoria } from '../models/categoria.model';
import { environment2 } from '../../environments/environment';
import { MatPaginatorModule } from '@angular/material/paginator';
import { NoticiamodaleComponent } from './noticiamodale/noticiamodale.component';
@Component({
  selector: 'app-noticias',
  imports: [MatPaginatorModule,MatIconModule,NgFor,FormsModule,DatePipe,CommonModule],
  templateUrl: './noticias.component.html',
  styleUrl: './noticias.component.scss'
})
export class NoticiasComponent implements OnInit {
  noticias: Noticia[] = [];
  categorias: Categoria[] = [];
// Paginación
  pageSize = 20;
  currentPage = 0;
  constructor(private categoriaService: CategoriaService,
    private noticiasService: NoticiasService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarNoticias();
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
  cargarNoticias() {
    this.noticiasService.getNoticiasVigentes().subscribe({
      next: (data) => {
        this.noticias = data;
      },
      error: (err) => {
        console.error('Error al cargar noticias', err);
      }
    });
  }
  // Getter para calcular las noticias de la página actual
get paginatedNoticias() {
  const start = this.currentPage * this.pageSize;
  const end = start + this.pageSize;
  return this.noticias.slice(start, end);
}

// Verifica si hay más páginas
get hasNextPage() {
  return (this.currentPage + 1) * this.pageSize < this.noticias.length;
}

get hasPrevPage() {
  return this.currentPage > 0;
}
nextPage() {
  if (this.hasNextPage) {
    this.currentPage++;
  }
}

prevPage() {
  if (this.hasPrevPage) {
    this.currentPage--;
  }
}
  getFullImageUrl(relativePath: string): string {
    return `${environment2.apiUrl}${relativePath}`;
  }
  abrirModalCrear() {
    const dialogRef = this.dialog.open(NoticiasmodalComponent, {
      width: '600px'
      // No pasamos data porque el modal carga sus propias categorías
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cargarNoticias();
      }
    });
  }

  editar(noticia: Noticia) {
    const dialogRef = this.dialog.open(NoticiamodaleComponent, {
      width: '600px',
      data: {
        noticia: { ...noticia }, // Copiar noticia
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cargarNoticias(); // Recargar noticias
      }
    });
  }
  Desactivar(noticia: Noticia) {
    if (confirm(`¿Estás seguro de desactivar "${noticia.noti_titulo}"?`)) {
      this.noticiasService.eliminarNoticia(noticia.noti_id).subscribe({
        next: () => {
          alert('✅ Noticia desactivada');
          this.cargarNoticias();
        },
        error: (err) => {
          alert('❌ Error al desactivar noticia');
          console.error(err);
        }
      });
    }
  }
  mostrarMapa(noticia: Noticia) {
    console.log('🧾 ID de la noticia a eliminar definitivamente:', noticia.noti_id); // <--- Añade esto

    if (!noticia.geolatitud || !noticia.geolongitud) return;

    const lat = noticia.geolatitud;
    const lng = noticia.geolongitud;

    // Abrir ventana emergente con Google Maps
    const url = `https://www.google.com/maps?q= ${lat},${lng}&z=14&output=of`;
    window.open(url, '_blank');
  }

  abrirVistaPrevia(url: string): void {
    window.open(url, '_blank', 'width=800,height=600');
  }
  onPageChange(event: any) {
    this.currentPage = event.pageIndex;
  }


  eliminarDefinitivo(noticia: Noticia) {
    if (confirm(`¿Estás seguro de eliminar permanentemente "${noticia.noti_titulo}"? Esta acción no se puede deshacer.`)) {
      this.noticiasService.eliminarNoticiaDefinitiva(noticia.noti_id).subscribe({

        next: () => {
          alert('✅ Noticia eliminada permanentemente');
          this.cargarNoticias(); // Recarga la lista
        },
        error: (err) => {
          alert('❌ Error al eliminar la noticia');
          console.error(err);
        }
      });
    }
  }
}
