import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { project1 } from './project1/project1';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,project1],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ToDo_list');
}
