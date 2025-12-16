import { Component, inject } from '@angular/core';
import { AuthService } from '../../servicios/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  nombreUsuario: string = '';
  password_user: string = '';

  constructor(private authService: AuthService) { }

  onSubmit(): void {
    const userData = {
      nombreUsuario: this.nombreUsuario,
      contraseña: this.password_user
    };

    // Llama al servicio de autenticación
    this.authService.login(userData).subscribe(response => {
      // El manejo de la navegación se realiza en el servicio
    });
  }
}
