import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Product } from '../../core/models/products/product.interface';
import { ProductsService } from '../../core/services/products/products.service';
import { CardComponent } from '../../shared/components/card/card.component';
import { NgxPaginationModule, PaginationInstance } from 'ngx-pagination';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
@Component({
  selector: 'app-products',
  imports: [CardComponent, NgxPaginationModule , SearchPipe ,  FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {


  private readonly productsService = inject(ProductsService)
  private readonly ngxSpinnerService = inject(NgxSpinnerService)

  Productlist: WritableSignal<Product[]> = signal<Product[]>([])



  pagination: PaginationInstance = {
    id: 'products',
    itemsPerPage: 40,
    currentPage: 1,
    totalItems: 0,
  };

  text: string = ' '



  ngOnInit(): void {
    this.getAllProductData()


  }




  getAllProductData():void{
  this.ngxSpinnerService.show();
  

    this.productsService.getAllproducts(this.pagination.currentPage , this.pagination.itemsPerPage).subscribe({
      next: (res) => {

          this.ngxSpinnerService.hide();
        this.Productlist.set(res.data);
        this.pagination.totalItems = res.results


      },
      error: (err) => {
        console.log(err);
          this.ngxSpinnerService.hide();
      }
    })
  }

  pageChanged(Page:number):void{
    this.pagination.currentPage = Page ;


 
    this.getAllProductData()



  }


}
