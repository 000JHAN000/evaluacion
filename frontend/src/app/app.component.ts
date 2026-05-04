import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservaFormComponent } from './features/reservas/components/reserva-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReservaFormComponent],
  template: `
    <main class="container">
      <h1>Sistema de Reservas Multitenant</h1>
      <app-reserva-form></app-reserva-form>
    </main>
  `,
})
export class AppComponent {}
