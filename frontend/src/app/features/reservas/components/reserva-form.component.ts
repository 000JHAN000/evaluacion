import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ReservaService } from '../../../core/services/reserva.service';
import { disponibilidadValidator } from '../validators/disponibilidad.validator';

@Component({
  selector: 'app-reserva-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="formulario" (ngSubmit)="enviar()">
      <h2>Nueva Reserva</h2>

      <label>Sucursal ID</label>
      <input formControlName="sucursalId" />

      <label>Franja ID</label>
      <input formControlName="franjaId" />

      <label>Nombre Cliente</label>
      <input formControlName="nombreCliente" />

      <label>Email</label>
      <input type="email" formControlName="emailCliente" />

      <label>Teléfono</label>
      <input formControlName="telefonoCliente" />

      <label>Cantidad de Sillas</label>
      <input type="number" formControlName="cantidadSillas" />
      <div *ngIf="formulario.get('cantidadSillas')?.pending">
        Verificando disponibilidad...
      </div>
      <div *ngIf="formulario.get('cantidadSillas')?.errors?.['disponibilidad']" class="error">
        {{ formulario.get('cantidadSillas')?.errors?.['disponibilidad'] }}
      </div>

      <label>Tipo de Garantía</label>
      <select formControlName="tipoGarantia">
        <option value="SIN_GARANTIA">Sin Garantía</option>
        <option value="GARANTIA_TARJETA">Garantía Tarjeta</option>
      </select>

      <button type="submit" [disabled]="formulario.invalid || cargando()">
        {{ cargando() ? 'Procesando...' : 'Crear Reserva' }}
      </button>

      <div *ngIf="exito()" class="success">¡Reserva creada exitosamente!</div>
      <div *ngIf="error()" class="error">{{ error() }}</div>
    </form>
  `,
  styles: [`
    form { display: flex; flex-direction: column; gap: 0.5rem; max-width: 400px; }
    label { font-weight: bold; }
    input, select { padding: 0.5rem; }
    button { padding: 0.75rem; cursor: pointer; }
    .error { color: red; }
    .success { color: green; }
  `],
})
export class ReservaFormComponent {
  formulario: FormGroup;

  cargando = signal(false);
  exito = signal(false);
  error = signal<string | null>(null);

  constructor(
    private readonly fb: FormBuilder,
    private readonly reservaService: ReservaService,
  ) {
    this.formulario = this.fb.group({
      sucursalId: ['', Validators.required],
      franjaId: ['', Validators.required],
      nombreCliente: ['', Validators.required],
      emailCliente: ['', [Validators.required, Validators.email]],
      telefonoCliente: ['', Validators.required],
      cantidadSillas: [
        1,
        [Validators.required, Validators.min(1)],
        [disponibilidadValidator()], 
      ],
      tipoGarantia: ['SIN_GARANTIA', Validators.required],
    });
  }

  enviar(): void {
    if (this.formulario.invalid) return;

    this.cargando.set(true);
    this.exito.set(false);
    this.error.set(null);

    this.reservaService.crearReserva(this.formulario.value).subscribe({
      next: () => {
        this.cargando.set(false);
        this.exito.set(true);
        this.formulario.reset({ tipoGarantia: 'SIN_GARANTIA', cantidadSillas: 1 });
      },
      error: (err) => {
        this.cargando.set(false);
        this.error.set(err.message || 'Error desconocido');
      },
    });
  }
}
