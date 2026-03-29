import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{ChildComponent } from './child/child';

@Component({
  selector: 'app-root',
  imports: [ChildComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  protected readonly title = signal('Angular');
}
