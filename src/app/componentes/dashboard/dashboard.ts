import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TareaService} from '../../servicios/tarea.service';
import { Tarea } from '../../modelos/tarea';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe],
  templateUrl: './dashboard.html',
  styleUrls: []
})
export class Dashboard implements OnInit {
  
  urgentTasks: Tarea[] = []; 
  isLoading: boolean = true;
  
  constructor(
    private tareaService: TareaService, 
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadUrgentTasks();
  }

  loadUrgentTasks(): void { 
    this.isLoading = true;
    
    this.tareaService.getAllTasks().subscribe({
      next: (tasks: Tarea[]) => {
        this.urgentTasks = tasks
            .sort((a, b) => {
              // Convertir la fecha límite a objeto Date para comparar
              const dateA = new Date(a.fechaLimite).getTime();
              const dateB = new Date(b.fechaLimite).getTime();
              
              // Orden ascendente: A - B (la fecha más pequeña (cercana) primero)
              return dateA - dateB;
            }) 
            // 2. Tomar solo las 3 más urgentes
            .slice(0, 3); 
            
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar tareas urgentes:', err);
        this.isLoading = false;
      }
    });
  }
}