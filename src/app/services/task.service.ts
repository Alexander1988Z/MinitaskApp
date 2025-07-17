import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Signal que mantiene la lista de tareas
  private readonly _tasks = signal<string[]>([]);

  // Getter público para acceder a las tareas
  tasks = this._tasks.asReadonly();

  // Método para agregar una nueva tarea
  addTask(task: string) {
    this._tasks.update((current) => [task, ...current]);
  }
}
