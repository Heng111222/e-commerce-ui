import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) { }

  login() {
    // ✅ Check login
    if (this.auth.login(this.email, this.password)) {

      // ✅ Show SweetAlert for successful login
      Swal.fire({
        icon: 'success',
        title: 'ជោគជ័យ!',
        text: 'អ្នកបានចូលគណនីដោយជោគជ័យ',
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        // ✅ Redirect after alert
        this.router.navigate(['/']);
      });

    } else {
      // ❌ Show error alert
      Swal.fire({
        icon: 'error',
        title: 'បរាជ័យ!',
        text: 'អ៊ីមែល ឬ ពាក្យសម្ងាត់មិនត្រឹមត្រូវ',
        confirmButtonText: 'សាកល្បងម្ដងទៀត'
      });
    }
  }
}
