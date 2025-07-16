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

  // Método para agregar una nueva tarea
  addTask() {
    const task = this.newTaskCtrl.value?.trim();
    if (task) {
      this.tasks.update((t) => [...t, task]);
      this.newTaskCtrl.reset();
    }
  }
}
