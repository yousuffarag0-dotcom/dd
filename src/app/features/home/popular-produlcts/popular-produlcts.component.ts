import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CardComponent } from '../../../shared/components/card/card.component';
import { Product } from '../../../core/models/products/product.interface';
import { ProductsService } from '../../../core/services/products/products.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-popular-produlcts',
  imports: [CardComponent],
  templateUrl: './popular-produlcts.component.html',
  styleUrl: './popular-produlcts.component.css',
})
export class PopularProdulctsComponent implements OnInit {

  
  private readonly productsService = inject(ProductsService)

  Productlist:WritableSignal<Product[]> = signal<Product[]>([])

  ngOnInit(): void {
    this.productsService.getAllproducts().subscribe({
      next : (res) =>{
        this.Productlist.set(res.data);

        
      },
      error : (err) =>{
        console.log(err);
        
      }
    })

    
  }

}
