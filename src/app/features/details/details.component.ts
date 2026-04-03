import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductDetailsService } from '../products/services/product-delails/product-delails.service';
import { ProductDetails } from '../products/models/product-details/product-details.interface';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
addProductItemCart(arg0: string) {
throw new Error('Method not implemented.');
}
isInWishlist(arg0: string) {
throw new Error('Method not implemented.');
}
toggleWishlist(arg0: string) {
throw new Error('Method not implemented.');
}

  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly productDetailsService = inject(ProductDetailsService)
  protected: string | null = null;


  ProductDetailsData: WritableSignal<ProductDetails> = signal<ProductDetails>({} as ProductDetails)


  ngOnInit(): void {
    this.getProductId();
    this.getSpecificproductData();
  }

  getProductId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlparams) => {
        this.protected = urlparams.get('id')


      },


    });
  }








  getSpecificproductData(): void {
    this.productDetailsService.getSpecifcProduct(this.protected).subscribe({
      next: (res) => {
        this.ProductDetailsData.set(res.data)


      },
      error: (err) => {
        console.log(err);

      }

    })
  }



}
