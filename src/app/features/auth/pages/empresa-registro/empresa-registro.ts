import { Component, OnInit, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro-empresa',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './empresa-registro.html',
  styleUrls: ['./empresa-registro.css'] // O déjalo vacío si solo usas Tailwind/DaisyUI
})
export class RegistroEmpresaComponent implements OnInit {

  // Interfaz o tipo para la estructura de datos de la empresa
  empresa: any = {
    nombre: '',
    razonSocial: '',
    ruc: '',
    provincia: '',
    canton: '',
    direccion: '',
    telefono: '',
    cantidadEmpleados: '',
    email: '',
    password: '', // En un entorno real, no inicializarías la contraseña
    logo: '',
    aceptoTerminos: false // Por defecto debería ser false
  };

  constructor() { }

  ngOnInit(): void {
    // Aquí puedes cargar datos iniciales si es necesario
  }

  onSubmit() {
    // Lógica para enviar el formulario
    console.log('Formulario enviado:', this.empresa);
    // Aquí se implementaría la llamada al servicio/API para registrar la empresa
    alert('Formulario de registro enviado (revisa la consola para ver los datos)');
  }

}