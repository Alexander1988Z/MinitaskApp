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
      const newTask = this.taskService.addTask(title); // Llama al método del servicio para agregar la tarea
      this.lastAddedTask.set(newTask);
      this.newTaskCtrl.reset();

      // Resetea lastAddedTask después de 2 segundos esto es para mostrar un highlight a la última tarea agregada
      setTimeout(() => {
        this.lastAddedTask.set(null);
      }, 2000);
    }
  }

  // Método para eliminar una tarea
  deleteTask(taskId: number) {
    this.taskService.deleteTaskById(taskId);
  }

  // Método para marcar una tarea como completada
  toggleTaskCompleted(taskId: number) {
    this.taskService.toggleCompleted(taskId);
  }

  //******************************************************************** */

  editBuffer = new Map<number, string>();

  startEditing(task: Task) {
    this.taskService.startEditing(task.id);
    this.editBuffer.set(task.id, task.title);
  }

  saveTask(taskId: number) {
    const newTitle = this.editBuffer.get(taskId) ?? '';
    this.taskService.saveEditedTitle(taskId, newTitle);
    this.editBuffer.delete(taskId);
  }

  cancelEditing(taskId: number) {
    this.taskService.cancelEditing();
    this.editBuffer.delete(taskId);
  }

  //*******************************************************************/
  // Método para limpiar todas las tareas
  clearAllTasks() {
    this.taskService.clearTasksService();
    //this.lastAddedTask.set(null); // Resetea el último agregado
  }
}
