import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';
import { ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

    constructor(private service: EmployeeService, private router: Router) { }

  employee = new FormGroup({
    email: new FormControl('', [Validators.email ,Validators.email]),
    name: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  }
  )

 register() {
    if (this.employee.invalid) {
      alert("❗ Please fill all fields correctly before submitting.");
      return;
    }

    this.service.register(this.employee.value).subscribe(res => {
      if (res) {
        alert("✅ Employee Registered!");
        this.router.navigateByUrl('login');
      } else {
        alert("❌ Something went wrong during Registration.");
      }
    }, err => {
      alert("❌ Server error. Please try again.");
      console.error(err);
    });

  }


}
