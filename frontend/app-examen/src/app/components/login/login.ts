// Cambio para forzar compilacion
import { Component } from '@angular/core';
import { DataService } from '../../services/data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  standalone: false
})
export class LoginComponent {
  user = { usuario: '', password: '' };
  errorMsg = '';

  constructor(private ds: DataService, private router: Router) {}

  onLogin() {
    this.ds.login(this.user).subscribe({
      next: (res: any) => {
        localStorage.setItem('userId', res.id);
        this.router.navigate(['/perfil']);
      },
      error: () => {
        this.errorMsg = "Credenciales incorrectas";
      }
    });
  }
}