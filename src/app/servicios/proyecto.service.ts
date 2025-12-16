import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proyecto } from '../modelos/proyecto';

export interface Project {
  idProyecto: number;
  nombre: string;
  date: string;
}

@Injectable({
  providedIn: 'root' 
})
export class ProyectoService {
  private API_BASE_URL = 'http://localhost:8080/api';
  private PROJECT_API_URL = `${this.API_BASE_URL}/proyectos`;

  constructor(private http: HttpClient) { }

  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.PROJECT_API_URL);
  }

  updateProjectName(id: number, newName: string): Observable<Proyecto> {
    const updateUrl = `${this.PROJECT_API_URL}/modificar/${id}`;
    
    const body = { nombre: newName }; 
    
    return this.http.put<Proyecto>(updateUrl, body);
  }
}