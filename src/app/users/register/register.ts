import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private http = inject(HttpClient);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  success = '';
  error: string | undefined;

  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submitForm() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.http.post(`http://localhost:3000/users`, this.registerForm.getRawValue()).subscribe({
      next: () => {
        this.success = 'đăng kí thành công';
        this.router.navigateByUrl('/');
      },
      error: () => {
        this.error = 'đăng kí thất bại';
      }
    });
  }
}
