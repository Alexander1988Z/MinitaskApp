import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, Validators, FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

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
  lastAddedTask = signal<Task | null>(null);

  // Método para agregar una nueva tarea
  addTaskToList() {
    const title = this.newTaskCtrl.value?.trim();
    if (title) {
      this.taskService.addTask(title);
      const task: Task = {
        id: Date.now(), // Genera un ID único basado en el timestamp
        title: title,
        completed: false,
        editing: false, // Inicialmente no está en modo edición
      };
      this.lastAddedTask.set(task);
      this.newTaskCtrl.reset();
      // Resetea lastAddedTask después de 2 segundos esto es para mostrar un highlight a la última tarea agregada
      setTimeout(() => {
        this.lastAddedTask.set(null);
      }, 2000);

    }
  }
}
