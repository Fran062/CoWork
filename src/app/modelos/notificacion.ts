import { NotificationType } from "../servicios/notificacion.service";

export interface Notification {
  message: string;
  type: NotificationType;
}
