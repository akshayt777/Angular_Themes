import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Them } from './components/them/them';
import { THEMES } from './theme-presets';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatIconModule,MatDividerModule,MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Ngtheam3');



  changeTheme(theme: string) {
    const colors = THEMES[theme];
  
    Object.keys(colors).forEach(v => {
      document.documentElement.style.setProperty(v, colors[v]);
    });
  }
}
