import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, Validators, FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
})
export class TaskListComponent {

  // Inyectar el servicio
  private readonly taskService = inject(TaskService);

  // Acceder a las tareas desde el servicio
  tasks = this.taskService.tasks;

  // Capturando el valor del input para agregar nuevas tareas
  newTaskCtrl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  // Signal para almacenar la última tarea agregada
  lastAddedTask = signal<string | null>(null);

  // Método para agregar una nueva tarea
  addTaskToList() {
    const task = this.newTaskCtrl.value?.trim();
    if (task) {
      this.taskService.addTask(task);
      this.lastAddedTask.set(task);
      this.newTaskCtrl.reset();
      // Resetea lastAddedTask después de 2 segundos esto es para mostrar un highlight a la última tarea agregada
      setTimeout(() => {
        this.lastAddedTask.set(null);
      }, 2000);

    }
  }
}
