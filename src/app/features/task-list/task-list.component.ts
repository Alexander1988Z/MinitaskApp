import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  tasks = signal<string[]>([]);
  newTask = signal('');

  addTask() {
    const task = this.newTask().trim();
    if (task) {
      this.tasks.update(t => [...t, task]);
      this.newTask.set('');
    }
  }
}
