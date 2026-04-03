import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { CartService } from '../cart/services/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);

  cartId:string | null = null 

  ngOnInit(): void {
  this.checkoutFormInitialization();
  this.getCartId();
  }




  checkoutForm !:FormGroup 


  checkoutFormInitialization():void{
    this.checkoutForm=  this.fb.group({

    shippingAddess: this.fb.group({
      details :[null , [Validators.required] ],
      phone :[null , [ Validators.required,  Validators.pattern(/^(\+201|01|00201)[0-9]{9}$/) ]],
      city :[null , [Validators.required]],

    })


  })

  }




  getCartId(): void {

    this.activatedRoute.paramMap.subscribe({
      next: (urlParams) => {

        this.cartId =urlParams.get('id') ;
    

      },
    })
  }



  onSubmitCheckoutform():void{
    if(this.checkoutForm.valid){
      // console.log(this.checkoutForm.valid);
      // console.log(this.cartId);

     this.cartService.checKoutSession(this.cartId ,this.checkoutForm.value).subscribe({
        next:(res)=>{

          if( res.status ==='success'  ){

            window.open(res.session.url , '_self');

          }

          
        },
        error:(err)=>{
          console.log(err);
          
        }

      })
      

    }
  }





}
