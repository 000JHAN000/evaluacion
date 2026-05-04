import { AbstractControl, ValidationErrors, AsyncValidatorFn } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { map, catchError, delay } from 'rxjs/operators';

export function disponibilidadValidator(): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const cantidad = control.value as number;

    if (!cantidad || cantidad <= 0) {
      return of(null);
    }

    return of(cantidad).pipe(
      delay(800), 
      map((val) => {

        if (val > 20) {
          return { disponibilidad: 'No hay suficientes sillas disponibles para esta franja' };
        }
        return null;
      }),
      catchError(() => of({ disponibilidad: 'Error al verificar disponibilidad' })),
    );
  };
}
