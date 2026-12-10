import { Component, inject } from '@angular/core';
import { TaskServices } from '../../services/TaskServices';
import { AuthServices } from '../../services/AuthServices';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-dashboard',
  styleUrl: './dashBoard.css',
  templateUrl: './dashBoard.html',
})
export class DashBoardComponent {
  protected tasksServices = inject(TaskServices);
  private authServices = inject(AuthServices);
  private router = inject(Router);

  newTaskTitle = '';

  addNewTask() {
    if (this.newTaskTitle.trim()) {
      this.tasksServices.addTask(this.newTaskTitle);
      this.newTaskTitle = '';
    }
  }

  logout() {
    this.authServices.logout();
    this.router.navigate(['/login']);
  }
}
