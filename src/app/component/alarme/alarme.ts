import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-alarme',
  imports: [],
  templateUrl: './alarme.html',
  styleUrl: './alarme.css',
})
export class Alarme {
  @Input() temperatura = 0;

  get status(): string {
    return this.temperatura > 80 ? 'PERIGO: Superaquecimento!' : 'Normal';
  }
}
