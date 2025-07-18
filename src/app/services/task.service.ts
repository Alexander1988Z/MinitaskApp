import { Injectable, effect } from '@angular/core';
import { signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Clave para almacenar las tareas en el almacenamiento local
  private readonly STORAGE_KEY = 'my-tasks';
  // Signal que mantiene la lista de tareas
  private readonly _tasks = signal<Task[]>(this.loadTasksFromStorage());

  // Getter público para acceder a las tareas
  tasks = this._tasks.asReadonly();

  // Método para cargar las tareas desde el almacenamiento local gracias a un effect
  constructor() {
    // Efecto: guarda automáticamente las tareas cada vez que cambian
    effect(() => {
      const tasks = this._tasks();
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
    });
  }

  // Metodo local para Cargar tareas desde localStorage
  private loadTasksFromStorage(): Task[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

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
    this._tasks.update((current) =>
      current.filter((task) => task.id !== taskId)
    );
  }

  // Método para alternar el estado de completado de una tarea
  toggleCompleted(taskId: number) {
    this._tasks.update((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  //************************************************ */

  // Método para activar el modo edición
  startEditing(taskId: number) {
    this._tasks.update((tasks) =>
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, editing: true }
          : { ...task, editing: false }
      )
    );
  }

  // Método para guardar el título editado
  saveEditedTitle(taskId: number, newTitle: string) {
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    this._tasks.update((tasks) =>
      tasks.map((task) =>
        task.id === taskId ? { ...task, title: trimmed, editing: false } : task
      )
    );
  }

  // Método para cancelar la edición
  cancelEditing() {
    this._tasks.update((tasks) =>
      tasks.map((task) => ({ ...task, editing: false }))
    );
  }

  clearTasksService() {
    this._tasks.set([]);
  }
}
