import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthenticationServiceService } from '../services/authentication-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html'
})
export class LoginPageComponent implements OnInit {

  loginForm!: FormGroup;
  errMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthenticationServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {

    // 🔥 IMPORTANT FIX
    this.loginForm = this.fb.group({
      username: [''],   // ✅ ye missing tha
      password: ['']
    });

  }

  login() {
    console.log("LOGIN CLICKED", this.loginForm.value);

    this.authService.authenticate(this.loginForm.value)
      .subscribe({
        next: (res) => {
          console.log("SUCCESS", res);
          this.successMessage = "Login successful";

          localStorage.setItem('token', res.token);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.log("ERROR", err);
          this.errMessage = "Invalid username or password";
        }
      });
  }
}