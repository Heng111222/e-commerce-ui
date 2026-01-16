import { Injectable } from '@angular/core';

// Interface សម្រាប់កំណត់ user object
export interface User{
  email: string;     // អ៊ីមែលរបស់អ្នកប្រើ
  password: string;  // ពាក្យសម្ងាត់របស់អ្នកប្រើ
}

@Injectable({
  providedIn: 'root' // service នេះអាច inject ទៅគ្រប់ component ឬ guard
})
export class AuthService {

  private USER_KEY = 'mock_user'; // key សម្រាប់ save user ទៅ localStorage
  private TOKEN_KEY = 'token';    // key សម្រាប់ save login token

  // Method register → save email/password ទៅ localStorage
  register(email: string, password: string): boolean {
    const user: User = { email, password };
    localStorage.setItem(this.USER_KEY, JSON.stringify(user)); // save user object ជា string
    return true; // បង្ហាញថា register បានជោគជ័យ
  }

  // Method login → check credentials + save token ប្រសិនត្រឹមត្រូវ
  login(email: string, password: string): boolean {
    const data = localStorage.getItem(this.USER_KEY); // get saved user
    if (!data) return false; // មិនមាន user ទេ → login fail

    const user: User = JSON.parse(data); // convert string ទៅ object

    // ប្រសិន email/password ត្រឹមត្រូវ → save token
    if (user.email === email && user.password === password){
      localStorage.setItem(this.TOKEN_KEY, 'mock-token'); // save token
      return true; // login success
    }

    return false; // email/password មិនត្រឹមត្រូវ → login fail
  }

  // Method logout → remove token → user logged out
  logout(){
    localStorage.removeItem(this.TOKEN_KEY);
  }

  // Method isLoggedIn → check token existence
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
    // return true ប្រសិន token មាន → user login
    // return false ប្រសិន token គ្មាន → user not login
  }

}
