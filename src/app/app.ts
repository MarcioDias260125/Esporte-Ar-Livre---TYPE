import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Menu } from './component/menu-component/menu';
import { AtletaComponent } from './component/atleta-component/atleta-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, AtletaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('esportearlivre');
}
