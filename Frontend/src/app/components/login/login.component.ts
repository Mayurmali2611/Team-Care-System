import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';
import { AuthService } from 'src/app/auth.service'; // 👈 add this

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  userLogin = {
    username : "" ,
    password : ""
  }

  constructor(private service: EmployeeService, private router: Router, private authService: AuthService) {}

  login() {
    const username = this.userLogin.username.trim();
    const password = this.userLogin.password.trim();

    if (!username || !password) {
      alert("❗ Username and password are required.");
      return;
    }

    if (password.length < 6) {
      alert("❗ Password must be at least 6 characters.");
      return;
    }

    this.service.login(this.userLogin).subscribe(res => {
      if (res != null) {
        this.authService.login(res); // ✅ set login state in service
        alert("✅ Login successful!");
        this.router.navigateByUrl('/dashboard'); // ✅ redirect after login
      } else {
        alert("❌ Invalid credentials.");
      }
    }, err => {
      alert("❌ Server error. Please try again.");
      console.error(err);
    });
  }
}
