import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Component, inject, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-main-slid',
  imports: [CarouselModule],
  templateUrl: './main-slid.component.html',
  styleUrl: './main-slid.component.css',
})
export class MainSlidComponent implements OnInit{




  private readonly translateService = inject(TranslateService)



ngOnInit(): void {
  this.onLanguagechange()
}

  
  onLanguagechange():void{
   this.translateService.onLangChange.subscribe({
      next : (data)=>{
        this.mainSliderCustomOption = {
          ...this.mainSliderCustomOption , rtl : data.lang === 'ar' ? true : false , 
        }
      }
    })
    
  }


  mainSliderCustomOption: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
   autoplay : true , 
   autoplayTimeout : 3000,
   autoplayHoverPause:true,


    navSpeed: 700,
    navText: ['', ''],
    items : 1 ,

    nav: false ,
    rtl : this.translateService.getCurrentLang() === 'ar' ? true : false ,
  }

}
