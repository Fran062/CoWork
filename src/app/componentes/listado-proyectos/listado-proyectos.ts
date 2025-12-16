import { Component } from '@angular/core';
import { Proyecto } from '../../modelos/proyecto';
import { Router, RouterLink } from '@angular/router';
import { ProyectoService } from '../../servicios/proyecto.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { Modal } from "../modal/modal";

@Component({
  selector: 'app-listado-proyectos',
  imports: [RouterLink, Modal],
  templateUrl: './listado-proyectos.html',
  styleUrl: './listado-proyectos.css',
})
export class ListadoProyectos {

  projects: Proyecto[] = []; 
  isLoading: boolean = true;

  isModalVisible: boolean = false;
  projectToEditId: number = -1;
  projectToEditName: string = '';
  

  constructor(private proyectoService: ProyectoService, private router: Router, private notificacion: NotificacionService) {}

  getProjects(): Proyecto[]
  {
    return this.projects;
  }

  ngOnInit(): void {
    this.loadProjects();
    //this.debugProjects();
  }

  debugProjects(projects: Proyecto[]): void
  {
    console.log(projects);
  }

  loadProjects(): void {
    let projects: Proyecto[] = [];
    this.isLoading = true;
    this.proyectoService.getAllProjects().subscribe({
      next: (data: Proyecto[]) => {

        projects = data;
        this.isLoading = false;

        console.log(projects);
        this.projects = projects;
      },
      error: (err) => {
        console.error('Error al cargar la lista de proyectos:', err);
        this.isLoading = false;
      }
    });
  }

  openEditModal(projectId: number): void {
    alert(projectId);
    const project = this.projects.find(p => p.idProyecto === projectId);
    
    if (project) {
        this.projectToEditId = projectId;
        alert(projectId);
        this.projectToEditName = project.nombre;
        this.isModalVisible = true;
        this.notificacion.info(`Abriendo edición para: ${project.nombre}`);
    } else {
        this.notificacion.error(`Error: Proyecto ID ${projectId} no encontrado.`);
    }
  }

  debug(project: Proyecto){
    console.log(project.nombre);
    console.log(project.idProyecto);
  }

  closeModal(): void {
    this.isModalVisible = false;
    this.projectToEditId = -1;
    this.projectToEditName = '';
  }

  handleSave(event: { id: number, newName: string }): void {

    console.log('ID recibido para guardar:', event.id); // 👈 Añade esto
    console.log('Nombre nuevo:', event.newName); // 👈 Añade esto

    if (event.id === -1 || event.id === undefined) {
        this.notificacion.error('Error interno: El ID del proyecto a guardar es -1.');
        this.closeModal();
        return;
    }
    this.proyectoService.updateProjectName(event.id, event.newName).subscribe({
      next: (updatedProject) => {
        // 1. Actualiza el listado localmente
        const index = this.projects.findIndex(p => p.idProyecto === event.id);
        if (index !== -1) {
            this.projects[index].nombre = updatedProject.nombre;
        }
        
        this.notificacion.success(`Nombre actualizado a: ${updatedProject.nombre}`);
        this.closeModal();
      },
      error: (err) => {
        this.notificacion.error('Fallo al actualizar el proyecto. Revisa el endpoint PUT.');
        console.error('Error PUT:', err);
        this.closeModal();
      }
    });
  }

  editProject(projectId: number): void {

    this.router.navigate(['/editarProyecto', projectId]);
  }

  deleteProject(projectId: number): void { 
    if (confirm(`¿Estás seguro de que quieres eliminar el Proyecto ID: ${projectId}?`)) {

      this.notificacion.success(`Proyecto ${projectId} eliminado correctamente`);
      // Aquí iría la llamada a la API para eliminar el proyecto
    }
  }
  
  addUser(projectId: number): void {
    alert(`Añadir usuario al Proyecto ID: ${projectId}. (Lógica de API pendiente)`);
    // Aquí iría la llamada a la API para añadir un usuario
  }

  deleteUser(projectId: number): void {
    if (confirm(`¿Estás seguro de que quieres eliminar el Proyecto ID: ${projectId}?`)) {
      alert(`Eliminar Proyecto ID: ${projectId}. (Lógica de API pendiente)`);
      // Aquí iría la llamada a la API para eliminar el proyecto
    }
  }
}
