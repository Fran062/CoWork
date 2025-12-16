import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificacionService } from '../../servicios/notificacion.service';

@Component({
  selector: 'app-nuevo-proyecto',
  imports: [FormsModule],
  templateUrl: './nuevo-proyecto.html',
  styleUrl: './nuevo-proyecto.css',
})
export class NuevoProyecto {
  nombreProyecto: string = '';
  descripcion: string = '';

  constructor(private router: Router, private notificacionService: NotificacionService) {}

  createProject(): void {
    // Aquí iría la lógica para llamar a un servicio de proyectos (no incluido)
    console.log('Proyecto a crear:', this.nombreProyecto, this.descripcion);
    this.notificacionService.success(`Proyecto "${this.nombreProyecto}" creado.`)
    // Navegar al listado de proyectos después de la creación
    this.router.navigate(['/listadoProyectos']);
  }

  cancel(): void {
    this.router.navigate(['/listadoProyectos']);
  }
}
