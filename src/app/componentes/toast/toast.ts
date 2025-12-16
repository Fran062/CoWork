import { Component, NgModule } from '@angular/core';
import { Subscription, timer } from 'rxjs';
import { NotificacionService, NotificationType } from '../../servicios/notificacion.service';
import { Notification } from '../../modelos/notificacion';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-toast',
  imports: [FormsModule, NgClass],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  currentNotification: Notification | null = null;
  private subscription: Subscription = new Subscription();
  private timerSubscription: Subscription = new Subscription();
  isVisible: boolean = false;
  
  constructor(private notificationService: NotificacionService) { }

  ngOnInit(): void {
    // 🟢 Suscribirse al servicio para recibir notificaciones
    this.subscription = this.notificationService.notification$.subscribe(notification => {
      this.currentNotification = notification;
      this.isVisible = true;
      this.startTimer();
    });
  }

  startTimer(): void {
    // Limpiar el temporizador anterior si existe
    this.timerSubscription.unsubscribe(); 

    // Ocultar el toast después de 4 segundos
    this.timerSubscription = timer(4000).subscribe(() => {
      this.isVisible = false;
      this.currentNotification = null;
    });
  }

  // Método para obtener clases de Tailwind según el tipo
  getClasses(type: NotificationType): string {
    switch (type) {
      case 'success':
        return 'bg-green-500 border-green-700';
      case 'error':
        return 'bg-red-500 border-red-700';
      case 'info':
      default:
        return 'bg-blue-500 border-blue-700';
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.timerSubscription.unsubscribe();
  }
}
