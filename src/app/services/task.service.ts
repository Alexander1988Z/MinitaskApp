import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Signal que mantiene la lista de tareas
  private readonly _tasks = signal<Task[]>([]);

  // Getter público para acceder a las tareas
  tasks = this._tasks.asReadonly();

  // Método para agregar una nueva tarea
  addTask(title: string) {
    const newTask: Task = {
      id: Date.now(), // Genera un ID único basado en el timestamp
      title,
      completed: false,
      editing: false, // Inicialmente no está en modo edición
    };

    this._tasks.update((current) => [newTask, ...current]);
    return newTask; // Retorna la tarea agregada para poder leer el id y poner efecto visual
  }

  // Método para eliminar una tarea por ID
  deleteTaskById(taskId: number) {
    this._tasks.update((current) => current.filter((task) => task.id !== taskId));
  }

  // Método para alternar el estado de completado de una tarea
  toogleCompleted(taskId: number) {
    this._tasks.update((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );


  }


}
