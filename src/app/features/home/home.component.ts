import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from './services/products.service';
import e from 'express';
import { Product } from './models/product.interface';
import { CartComponent } from '../cart/cart.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { MainSliderComponent } from './components/main-slider/main-slider.component';
import { CategoriesComponent } from '../categories/categories.component';
import { PopularProductsComponent } from './components/popular-products/popular-products.component';

@Component({
  selector: 'app-home',
  imports: [
    CardComponent,
    MainSliderComponent,
    CategoriesComponent,
    PopularProductsComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
