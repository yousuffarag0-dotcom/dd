import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
// import { CategoriesService } from '../../../core/services/categoires/categories.service';
import { Categories } from '../../../core/models/categories/categories.interface';
import { CategoriesService } from '../../../core/services/categories/categories.service';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-popular-categories',
  imports: [CarouselModule],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.css',
})
export class PopularCategoriesComponent implements OnInit {

  private readonly categoriesService = inject(CategoriesService)
    private readonly translateService = inject(TranslateService)

  Categorieslist: WritableSignal<Categories[]> = signal<Categories[]>([])
  ngOnInit(): void {
    this.getAllCategoriesData();

    this.onLanguagechange()

  }

  getAllCategoriesData(): void {

    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        this.Categorieslist.set(res.data)

      },
      error: (err) => {
        console.log(err);

      }
    })

  }

  



  onLanguagechange():void{
   this.translateService.onLangChange.subscribe({
      next : (data)=>{
        this.categoriesCustomOPtion = {
          ...this.categoriesCustomOPtion , rtl : data.lang === 'ar' ? true : false , 
        }
      }
    })
    
  }



   categoriesCustomOPtion: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    autoplay:true,
    autoplayTimeout: 1500,
    autoplayHoverPause : true,
    dots: true,

    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: false,
      rtl : this.translateService.getCurrentLang() === 'ar' ? true : false ,
  }





                               
                                                          
                                                                   
               
                 
                                                             
}
