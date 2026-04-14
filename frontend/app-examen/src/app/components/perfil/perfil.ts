import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html',
  standalone: false,
})
export class PerfilComponent implements OnInit {
  perfilForm: FormGroup;
  userId: string | null = null;

  constructor(private fb: FormBuilder, private ds: DataService) {
    this.perfilForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      edad: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern("^[0-9]{8}$")]]
    });
  }

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId');
    if (this.userId) {
      this.ds.getPerfil(this.userId).subscribe({
        next: (res) => {
          if (res) this.perfilForm.patchValue(res);
        },
        error: (err) => console.error("Error al cargar perfil", err)
      });
    }
  }

  onSave() {
    if (this.perfilForm.valid) {
      const datosParaEnviar = {
        ...this.perfilForm.value,
        usuario_id: this.userId // Enviamos el ID para la relación en la DB
      };

      this.ds.guardarPerfil(datosParaEnviar).subscribe({
        next: (res) => {
          alert("¡Perfil guardado exitosamente!");
          console.log("Respuesta del servidor:", res);
        },
        error: (err) => {
          console.error("Error al guardar:", err);
          alert("Error al conectar con el servidor. Revisa que el backend esté corriendo.");
        }
      });
    } else {
      alert("Por favor, completa el formulario correctamente (8 dígitos en teléfono y correo válido).");
    }
  }
}