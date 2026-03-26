import { Component, signal } from '@angular/core';

import { Alarme } from '../alarme/alarme';

@Component({
  selector: 'app-painel',
  standalone: true,
  imports: [Alarme],
  templateUrl: './painel.html',
  styleUrl: './painel.css',
})
export class Painel {
  temperatura = signal(30);

  increment() {
    this.temperatura.update((value) => value + 10);
  }

  decrement() {
    this.temperatura.update((value) => value - 10);
  }
}
