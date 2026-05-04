import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Sidebar } from '../layout/sidebar/sidebar';
import { Topbar } from '../layout/topbar/topbar';
import { KpiCards } from './kpi-cards/kpi-cards';
import { SalesChart } from './sales-chart/sales-chart';
import { RecentOrders } from './recent-orders/recent-orders';
import { TopProducts } from './top-products/top-products';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, Sidebar, Topbar, KpiCards, SalesChart, RecentOrders, TopProducts],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  userData: any = null;
  isSidebarCollapsed: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  ngOnInit() {
    this.authService.getUserProfile().subscribe({
      next: (data) => {
        this.userData = data;
        console.log("Données utilisateur :", this.userData);
      },
      error: (err) => {
        console.error("Impossible de charger le profil", err);
      }
    });
  }

  logout() {
    localStorage.removeItem('id_token');
    this.router.navigate(['/login']);
  }
}
