import { Component } from '@angular/core';

import { Painel } from './component/painel/painel';

@Component({
  selector: 'app-root',
  imports: [Painel],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
