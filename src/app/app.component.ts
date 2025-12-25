import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContainerCollapseComponent } from './components/container-collapse/container-collapse.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ContainerCollapseComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'collabsable';
}
