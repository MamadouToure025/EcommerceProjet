import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService, Product } from '../../../services/dashboard';

@Component({
  selector: 'app-top-products',
  imports: [CommonModule],
  templateUrl: './top-products.html',
  styleUrl: './top-products.css',
})
export class TopProducts implements OnInit {
  products: Product[] = [];
  loading = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadProducts();
  }

  private loadProducts() {
    this.dashboardService.getTopProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits', err);
        this.loading = false;
      }
    });
  }
}
