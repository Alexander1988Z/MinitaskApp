import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, Validators, FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
})
export class TaskListComponent {

  // Usando signal para manejar el estado de las tareas e inicializando con un array vacío
  tasks = signal<string[]>([]);

  // Capturando el valor del input para agregar nuevas tareas
  newTaskCtrl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  // Signal para almacenar la última tarea agregada
  lastAddedTask = signal<string | null>(null);

  // Método para agregar una nueva tarea
  addTask() {
    const task = this.newTaskCtrl.value?.trim();
    if (task) {
      this.tasks.update((t) => [task, ...t]);
      this.lastAddedTask.set(task);
      this.newTaskCtrl.reset();
      // Resetea lastAddedTask después de 2 segundos esto es para mostrar un highlight a la última tarea agregada
      setTimeout(() => {
        this.lastAddedTask.set(null);
      }, 2000);

    }
  }
}
