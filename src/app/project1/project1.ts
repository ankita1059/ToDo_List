import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-project1',
  standalone: true,
  imports: [FormsModule], // Only FormsModule needed now
  templateUrl: './project1.html',
  styleUrls: ['./project1.css'],
})
export class project1 {
  task = "";
  tasklist: { id: number, task: string }[] = [];
  editingTaskId: number | null = null;
  editedTaskText: string = "";

  addTask() {
    if (this.task.trim()) {
      this.tasklist.push({
        id: this.tasklist.length + 1,
        task: this.task.trim()
      });
      this.task = "";
    }
  }

  deleteTask(taskId: number) {
    this.tasklist = this.tasklist.filter(item => item.id !== taskId);
  }

  editTask(taskId: number) {
    const taskToEdit = this.tasklist.find(item => item.id === taskId);
    if (taskToEdit) {
      this.editingTaskId = taskId;
      this.editedTaskText = taskToEdit.task;
    }
  }

  saveTask(taskId: number) {
    const index = this.tasklist.findIndex(item => item.id === taskId);
    if (index !== -1) {
      this.tasklist[index].task = this.editedTaskText.trim();
      this.editingTaskId = null;
      this.editedTaskText = "";
    }
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.editedTaskText = "";
  }
}
