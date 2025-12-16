import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarea } from '../modelos/tarea';

@Injectable({
  providedIn: 'root',
})
export class TareaService {
  private API_BASE_URL = 'http://localhost:8080/api';
  private TASK_API_URL = `${this.API_BASE_URL}/tareas`;

  constructor(private http: HttpClient) { }

  getAllTasks(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.TASK_API_URL);
  }
}
