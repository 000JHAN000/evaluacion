import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Reserva } from '../../shared/models/reserva.model';

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private readonly apiUrl = 'http://localhost:3000';

  readonly cargando = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  constructor(private readonly http: HttpClient) {}

  crearReserva(dto: Omit<Reserva, 'id' | 'estado' | 'createdAt' | 'updatedAt'>): Observable<Reserva> {
    this.cargando.set(true);
    this.error.set(null);

    return this.http.post<Reserva>(`${this.apiUrl}/reservas`, dto).pipe(
      catchError((err) => {
        const mensaje = err.error?.message || 'Error al crear la reserva';
        this.error.set(mensaje);
        this.cargando.set(false);
        return throwError(() => new Error(mensaje));
      }),
    );
  }

  confirmarReserva(id: string): Observable<Reserva> {
    this.cargando.set(true);
    this.error.set(null);

    return this.http.patch<Reserva>(`${this.apiUrl}/reservas/${id}/confirmar`, { reservaId: id }).pipe(
      catchError((err) => {
        const mensaje = err.error?.message || 'Error al confirmar la reserva';
        this.error.set(mensaje);
        this.cargando.set(false);
        return throwError(() => new Error(mensaje));
      }),
    );
  }
}
