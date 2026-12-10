import { computed, Injectable, signal } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}
@Injectable({ providedIn: 'root' })
export class TaskServices {
  private tasksSignal = signal<Task[]>([
    { id: 1, title: 'Học kiến thức Angular Standalone & Signals', completed: true },
    { id: 2, title: 'Xây dựng hoàn chỉnh ứng dụng Mini Dashboard', completed: false },
  ]);

  readonly tasks = this.tasksSignal.asReadonly();

  readonly pendingCount = computed(() => {
    this.tasksSignal().filter((task) => !task.completed).length;
  });

  addTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title: title,
      completed: false,
    };
    this.tasksSignal.update((currentTasks) => [...currentTasks, newTask]);
  }

  toggleTask(id: number) {
    this.tasksSignal.update((currentTask) =>
      currentTask.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }

  deleteTask(id: number) {
    this.tasksSignal.update((currentTask) => currentTask.filter((task) => task.id !== id));
  }
}
