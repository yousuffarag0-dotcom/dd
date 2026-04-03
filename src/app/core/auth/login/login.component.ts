import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AuthService } from '../services/authentication/auth.service';
import { Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { STORED_KEYS } from '../../constants/storedkeys';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {

  private readonly authService = inject(AuthService)

  private readonly fb = inject(FormBuilder)

  private readonly router = inject(Router)

  errorMessage: WritableSignal<string> = signal<string>('')
  isLoading: WritableSignal<boolean> = signal<boolean>(false);

  //   LoginForm: FormGroup = new FormGroup({

  //     email: new FormControl(null, [Validators.required, Validators.email]),
  //     password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.?[A-Z])(?=.?[a-z])(?=.?[0-9])(?=.?[#?!@$ %^&*-]).{8,}$/)]),


  //  });







  LoginForm !: FormGroup;

  refSubscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.loginFormInitalization();
  }


  loginFormInitalization(): void {
    this.LoginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/)]],

    });



  }



  submitLoginForm(): void {

    if (this.LoginForm.value) {
      this.isLoading.set(true)

      this.refSubscription.unsubscribe()

      this.refSubscription = this.authService.sendLonginData(this.LoginForm.value).subscribe({
        next: (res) => {

          if (res.message === 'success') {
            this.isLoading.set(false)
            this.LoginForm.reset()



            localStorage.setItem(STORED_KEYS.userToken, res.token)

            this.authService.decodeUserToken();






            this.errorMessage.set('')
            setTimeout(() => {
              this.router.navigate(['/home'])
            }, 1000);

          }


        },
        error: (err: HttpErrorResponse) => {
          console.log(err);
          this.isLoading.set(false)

          this.errorMessage.set(err.error.message)
        }
      })


    }


  }


}
