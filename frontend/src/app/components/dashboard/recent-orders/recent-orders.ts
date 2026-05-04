import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService, Order } from '../../../services/dashboard';

@Component({
  selector: 'app-recent-orders',
  imports: [CommonModule],
  templateUrl: './recent-orders.html',
  styleUrl: './recent-orders.css',
})
export class RecentOrders implements OnInit {
  orders: Order[] = [];
  loading = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadOrders();
  }

  private loadOrders() {
    this.dashboardService.getRecentOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des commandes', err);
        this.loading = false;
      }
    });
  }

  getStatusBadgeClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'delivered': 'badge-success',
      'shipped': 'badge-info',
      'preparing': 'badge-warning',
      'cancelled': 'badge-danger',
      'pending': 'badge-secondary'
    };
    return statusMap[status] || 'badge-secondary';
  }

  getStatusLabel(status: string): string {
    const labelMap: { [key: string]: string } = {
      'delivered': 'Livrée',
      'shipped': 'Expédiée',
      'preparing': 'En préparation',
      'cancelled': 'Annulée',
      'pending': 'En attente'
    };
    return labelMap[status] || status;
  }
}
