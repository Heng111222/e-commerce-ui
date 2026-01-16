import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) { }

  register() {
    const success = this.auth.register(this.email, this.password);

    if (success) {
      Swal.fire({
        icon: 'success',
        title: 'ជោគជ័យ!',
        text: 'ការចុះឈ្មោះបានជោគជ័យ។',
        confirmButtonText: 'ចូលគណនី'
      }).then(() => {
        this.router.navigate(['/login']);
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'បរាជ័យ!',
        text: 'ការចុះឈ្មោះបរាជ័យ'
      });
    }
  }
}
