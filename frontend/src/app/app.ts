import { Component, inject, OnInit } from '@angular/core';
import { Product } from './models/product';
import { ProductService } from './services/product';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [
    RouterOutlet
  ],
  styleUrl: './app.css'
})
export class App implements OnInit {
  products: Product[] = [];

  private productService = inject(ProductService);

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data: Product[]) => {
        this.products = data;
      },
      error: (err: any) => {
        console.error('Erreur de connexion avec le serveur', err);
      }
    });
  }

  addToCart(product: Product) {
    alert(`Le produit "${product.name}" a été ajouté au panier !`);
  }
}
