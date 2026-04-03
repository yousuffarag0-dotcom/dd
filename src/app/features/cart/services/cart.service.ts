import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { Token } from '@angular/compiler';
import { STORED_KEYS } from '../../../core/constants/storedkeys';
import { CartdataRespone } from '../model/cartdata.interface';
import { CartDetailsRespons } from '../model/cart-details.interface';
import { PaymentDetails, PaymentDetailsResponse } from '../model/payment-details.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  private readonly httpClient = inject(HttpClient);
  
    cartCount: WritableSignal<number>= signal<number>(0)

    
  addProductToCart(id: string): Observable<CartdataRespone> {
    return this.httpClient.post<CartdataRespone>(environment.base_url + 'cart',
      {
        productId: id,
      },


    )
  }

  getLoggedUserCart(): Observable<CartDetailsRespons> {
    return this.httpClient.get<CartDetailsRespons>(environment.base_url + 'cart')
  }



  romoveProductFromCart(id: string): Observable<CartDetailsRespons> {
    return this.httpClient.delete<CartDetailsRespons>(environment.base_url + `cart/${id}`)

  }


  updateCartProductQuantity(id: string, count: number): Observable<CartDetailsRespons> {

    return this.httpClient.put<CartDetailsRespons>(environment.base_url + `cart/${id}`,


      {
        "count": count,
      },

    )


  }


  checKoutSession(cartId: string | null, checkoutData: object): Observable<PaymentDetailsResponse> {
    return this.httpClient.post<PaymentDetailsResponse>(environment.base_url + `orders/checkout-session/${cartId}?url=http://localhost:4200`,

      checkoutData,


    )
  }




}
