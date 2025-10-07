import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms'; 
 
export const cedulaEcuador: ValidatorFn = (control: AbstractControl): ValidationErrors | null => 
{ 
  const raw = (control.value ?? '').toString().trim();   if (raw === '') return null; 
 
  if (!/^\d{10}$/.test(raw)) return { formato: true }; 
 
  const prov = parseInt(raw.slice(0, 2), 10); 
  const provinciaValida = (prov >= 1 && prov <= 24) || prov === 30;   if (!provinciaValida) return { provincia: true }; 
 
  const tercero = parseInt(raw[2], 10); 
  if (tercero < 0 || tercero > 5) return { tercero: true }; 
 
  const coef = [2,1,2,1,2,1,2,1,2];   const suma = coef.reduce((acc, c, i) => {     let n = parseInt(raw[i], 10) * c;     if (n >= 10) n -= 9; 
    return acc + n; 
  }, 0); 
  const dv = (10 - (suma % 10)) % 10; 
 
  return dv === parseInt(raw[9], 10) ? null : { verificador: true }; 
}; 
