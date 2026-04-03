import { Component, computed, inject, Input, PLATFORM_ID, Renderer2, Signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../../core/services/flowbite/flowbite.service';
import { AuthService } from '../../../core/auth/services/authentication/auth.service';
import { CartService } from '../../../features/cart/services/cart.service';
import { STORED_KEYS } from '../../../core/constants/storedkeys';
import { isPlatformBrowser} from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

interface Language {
  code: string;
  label: string;

}


@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive  , TranslatePipe ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {

  @Input({ required: true }) islogin !: boolean;


  private readonly flowbiteService = inject(FlowbiteService)
  private readonly authService = inject(AuthService)
  private readonly cartService = inject(CartService)
  private readonly plat_id = inject(PLATFORM_ID)

  count: Signal<number> = computed(() => this.cartService.cartCount())
Home: any;
Products: string|null|undefined;
Categoriw: string|null|undefined;
Brands: string|null|undefined;
Register: string|null|undefined;
Login: string|null|undefined;

  ngOnInit(): void {

    this.flowbiteService.loadFlowbite((FlowbiteService) => {
      initFlowbite();
    });



    if (isPlatformBrowser(this.plat_id)) {
      const token = localStorage.getItem(STORED_KEYS.userToken);

      if (token) {
        this.getAllCartDate()
      }
    }





  }


  getAllCartDate(): void {
    this.cartService.getLoggedUserCart().subscribe({

      next: (res) => {
        this.cartService.cartCount.set(res.numOfCartItems);
      }

    })
  }



  signOut(): void {
    this.authService.userLogOut()
  }


  private readonly translateService = inject(TranslateService)
  private readonly renderer2 = inject(Renderer2)


  isDropdownOpen = false;
  
  languages: Language[] = [
    { code: 'en', label: 'English'  },
    { code: 'ar', label: 'Arabic'},
    { code: 'de', label: 'Deutsch' }
  ];

  currentLang: Language = { code: this.translateService.getCurrentLang() , label: 'English'  };

  

  // 3. Clean Methods
  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  closeDropdown(): void {
    // Small delay to allow the (mousedown) event on the list items to fire first
    setTimeout(() => {
      this.isDropdownOpen = false;
    }, 150);
  }

  selectLanguage(lang: Language): void {
    this.currentLang = lang;
    this.isDropdownOpen = false;

    this.translateService.use(lang.code)
    this.renderer2.setAttribute(document.documentElement , 'lang' , lang.code)
    this.renderer2.setAttribute(document.documentElement , 'dir' , lang.code ===  'an' || lang.code ==='de' ? 'ltr' : 'rtl')
    
    // Logic to actually switch the app language goes here
    console.log(`Language changed to: ${lang.label}`);
    
    // Example: this.translationService.use(lang.code);
  }
}


