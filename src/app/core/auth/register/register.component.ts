import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/authentication/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  private readonly authService = inject(AuthService)

  private readonly router = inject(Router);
  private readonly formBuilder = inject(FormBuilder)

  errorMessage: WritableSignal<string> = signal<string>('')
  isLoading: WritableSignal<boolean> = signal<boolean>(false);




  registerForm!:FormGroup ; 

  ngOnInit(): void {
    this.registerFormInitalization();
  }


  registerFormInitalization():void{
   this.registerForm  = this.formBuilder.group({

    name:[null , [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    email:[null ,[Validators.required, Validators.email] ],
    password:[null , [Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/)]],
    rePassword :[null ,[Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/)] ],
    phone:[null , [Validators.required, Validators.pattern(/^(\+201|01|00201)[0-9]{9}$/)]],

  },{ validators: this.handleConfirmPassword },)
  }




  handleConfirmPassword(group: AbstractControl) {
    return group.get('password')?.value === group.get('rePassword')?.value ? null : { mismatch: true };
  }



  submitRegisterForm(): void {
    if (this.registerForm.valid) {
      this.isLoading.set(true);

      this.authService.sendregisterData(this.registerForm.value).subscribe({
        next: (res) => {

          if (res.message === 'success' || res.message === ' success') {
            this.isLoading.set(false);
            this.registerForm.reset();
            this.errorMessage.set('');
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1000);
          }
        },
        error: (err: HttpErrorResponse) => {
          console.log(err);
          this.isLoading.set(false);
          this.errorMessage.set(err.error?.message || "An error occurred");
        }
      });
    } else {

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",

      });





    }
    this.showFirsError()
  }



  showFirsError(): void {

    const controls = this.registerForm.controls;

    for (const controlName in controls) {
      const control = controls[controlName];

      if (control.invalid) {
        control.markAsTouched();

        break;

      }
    }

  }


}
