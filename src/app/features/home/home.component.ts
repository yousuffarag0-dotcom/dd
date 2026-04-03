import { Component } from '@angular/core';
import { PopularProdulctsComponent } from "./popular-produlcts/popular-produlcts.component";
import { PopularCategoriesComponent } from "./popular-categories/popular-categories.component";
import { MainSlidComponent } from "./main-slid/main-slid.component";

@Component({
  selector: 'app-home',
  imports: [PopularProdulctsComponent, PopularCategoriesComponent, MainSlidComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent  {

  }







