import { Component } from '@angular/core';
import Swal from 'sweetalert2'; // Import SweetAlert2
@Component({
  selector: 'app-cart-item',
  standalone: false,
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css'
})
export class CartItemComponent {
  showNotification() {
    Swal.fire({
      icon: 'success',
      title: 'ជោគជ័យ!',
      text: 'អ្នកបានចូលគណនីដោយជោគជ័យ។',
      timer: 1500,
      showConfirmButton: false
    });
  }
  alertTellLogin() {
    Swal.fire({
      icon: "warning",
      title: "សូមចូលគណនីជាមុន!",
      text: "អ្នកត្រូវតែចូលគណនីជាមុន ដើម្បីបន្ត",
      timer: 1500,
      showConfirmButton: false,
    });
  }
}
