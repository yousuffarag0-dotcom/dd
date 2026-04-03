import { CurrencyPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Product } from '../../../core/models/products/product.interface';
import { SplitPipe } from '../../pipes/split-pipe';
import { CartService } from '../../../features/cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [RouterLink ,CurrencyPipe , SplitPipe  ],


  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
 @Input() cardproduct :Product = {} as Product;  

 private readonly cartService = inject(CartService)
 private readonly toastrService = inject(ToastrService)


 addProductItemCart(id:string):void{

  this.cartService.addProductToCart(id).subscribe({
    next :(res)=>{
     if(res.status === 'success'){

      this.cartService.cartCount.set(res.numOfCartItems);

      this.toastrService.success(res.message , " Freshcart ")


     }
      
    },
    error : (err)=>{
      console.log(err);
      
    }
  })
 }
}
