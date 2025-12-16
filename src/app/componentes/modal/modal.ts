import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal',
  imports: [FormsModule],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {

  // 🟢 Entrada: Indica si el modal debe ser visible
  @Input() isVisible: boolean = false;
  
  // 🟢 Entrada: El ID del proyecto que estamos editando
  @Input() projectId: number = -1;
  
  // 🟢 Entrada: El nombre actual del proyecto
  @Input() currentName: string = '';
  
  // Variable local para el formulario de edición
  editedName: string = '';

  // 🔴 Salida: Evento cuando el modal debe cerrarse (sin guardar)
  @Output() close = new EventEmitter<void>();
  
  // 🔴 Salida: Evento cuando se guarda, enviando el ID y el nuevo nombre
  @Output() save = new EventEmitter<{ id: number, newName: string }>();

  constructor() {}

  // Se ejecuta cuando el input currentName cambia
  ngOnChanges(): void {
    if (this.currentName) {
      // Inicializa el campo de edición con el nombre actual
      this.editedName = this.currentName;
    }
  }

  // Cierra el modal sin guardar
  closeModal(): void {
    this.close.emit();
  }

  // Emite el evento de guardar con los datos
  saveChanges(): void {
    if (this.projectId !== null && this.editedName.trim() !== '') {
      this.save.emit({ id: this.projectId, newName: this.editedName.trim() });
    }
  }
}
