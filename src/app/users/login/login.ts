import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validator, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  LoginForm:FormGroup;
  loading:boolean = false;
  error:string = "";
  constructor (
    private fb: FormBuilder,
    private http:HttpClient,
    private router: Router,
  ){
    this.LoginForm=this.fb.group({
      email:["",[Validators.required, Validators.email]],
      password:["",[Validators.required, Validators.minLength(6)]],
    })
  }
  submitForm(){
    if(this.LoginForm.invalid){
      this.LoginForm.markAllAsTouched()
      return
    }
    this.loading=true;
    this.error="";
    const data=this.LoginForm.value
    this.http.post<any>("http://localhost:3000/login",data).subscribe({
      next:(res)=>{
        this.loading=false;
        localStorage.setItem("token",res.accessToken)
        localStorage.setItem("user",JSON.stringify(res.user))
        alert("đăng nhập thành công")
        this.router.navigateByUrl("/")

      },
      error:()=>{
        this.loading=false;
        this.error="sai tài khoản hoặc mật khẩu"
      }
    })
  }
}
