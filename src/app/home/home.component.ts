import { Component } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  ngOnInit(): void {
    Swal.fire({
      icon: 'success',
      title: 'សូមស្វាគមន៍!',
      text: 'អ្នកបានចូលគណនីដោយជោគជ័យ',
      timer: 1500,
      showConfirmButton: false
    });
  }
}
