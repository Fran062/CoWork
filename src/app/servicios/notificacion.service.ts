import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Notification } from '../modelos/notificacion';

export type NotificationType = 'success' | 'error' | 'info';

@Injectable({
  providedIn: 'root',
})
export class NotificacionService {
  private notificationSubject = new Subject<Notification>();
  
  // Exponemos el Subject como un Observable para que los componentes se suscriban
  notification$: Observable<Notification> = this.notificationSubject.asObservable();

  constructor() { }

  private showNotification(message: string, type: NotificationType) {
    // Envía el nuevo objeto de notificación a todos los suscriptores
    this.notificationSubject.next({ message, type });
  }

  // Métodos de acceso rápido
  success(message: string): void {
    this.showNotification(message, 'success');
  }

  error(message: string): void {
    this.showNotification(message, 'error');
  }

  info(message: string): void {
    this.showNotification(message, 'info');
  }
}
