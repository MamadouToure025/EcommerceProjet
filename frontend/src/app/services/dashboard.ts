import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface SalesData {
  date: string;
  amount: number;
}

export interface Order {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: 'delivered' | 'shipped' | 'preparing' | 'cancelled' | 'pending';
}

export interface Product {
  name: string;
  sales: number;
  revenue: number;
  image?: string;
}

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  averageCart: number;
  newCustomers: number;
  conversionRate: number;
}

export interface SalesDistribution {
  category: string;
  percentage: number;
  amount: number;
}

export interface OrderStatus {
  status: string;
  count: number;
  percentage: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:8080/api/dashboard';

  // Mock data for fallback
  private mockStats: DashboardStats = {
    totalSales: 45231.89,
    totalOrders: 1234,
    averageCart: 78.60,
    newCustomers: 532,
    conversionRate: 2.45
  };

  private mockSalesData: SalesData[] = [
    { date: '01/05', amount: 2100 },
    { date: '02/05', amount: 1800 },
    { date: '03/05', amount: 2500 },
    { date: '04/05', amount: 3200 },
    { date: '05/05', amount: 2800 },
    { date: '06/05', amount: 3500 },
    { date: '07/05', amount: 2200 },
    { date: '08/05', amount: 2900 }
  ];

  private mockOrders: Order[] = [
    {
      id: '#10524',
      customer: 'Emma Dupont',
      date: '31/05/2024',
      amount: 299.97,
      status: 'delivered'
    },
    {
      id: '#10523',
      customer: 'Lucas Martin',
      date: '31/05/2024',
      amount: 89.99,
      status: 'shipped'
    },
    {
      id: '#10522',
      customer: 'Chloé Bernard',
      date: '30/05/2024',
      amount: 129.99,
      status: 'preparing'
    },
    {
      id: '#10521',
      customer: 'Nicolas Petit',
      date: '30/05/2024',
      amount: 59.99,
      status: 'cancelled'
    },
    {
      id: '#10520',
      customer: 'Sophie Leroy',
      date: '29/05/2024',
      amount: 199.99,
      status: 'delivered'
    }
  ];

  private mockProducts: Product[] = [
    {
      name: 'Veste droite boutonnée',
      sales: 432,
      revenue: 12345.67,
      image: 'https://via.placeholder.com/40'
    },
    {
      name: 'Sac cabas en cuir',
      sales: 321,
      revenue: 10129.55,
      image: 'https://via.placeholder.com/40'
    },
    {
      name: 'Baskets minimalistes',
      sales: 298,
      revenue: 8987.30,
      image: 'https://via.placeholder.com/40'
    },
    {
      name: 'Pull col rond en laine',
      sales: 276,
      revenue: 7654.21,
      image: 'https://via.placeholder.com/40'
    },
    {
      name: 'Chemise en lin',
      sales: 243,
      revenue: 6543.18,
      image: 'https://via.placeholder.com/40'
    }
  ];

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`).pipe(
      catchError(() => of(this.mockStats))
    );
  }

  getSalesData(): Observable<SalesData[]> {
    return this.http.get<SalesData[]>(`${this.apiUrl}/sales`).pipe(
      catchError(() => of(this.mockSalesData))
    );
  }

  getRecentOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}/recent-orders`).pipe(
      catchError(() => of(this.mockOrders))
    );
  }

  getTopProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/top-products`).pipe(
      catchError(() => of(this.mockProducts))
    );
  }

  getSalesDistribution(): Observable<SalesDistribution[]> {
    return this.http.get<SalesDistribution[]>(`${this.apiUrl}/sales-distribution`);
  }

  getOrderStatus(): Observable<OrderStatus[]> {
    return this.http.get<OrderStatus[]>(`${this.apiUrl}/order-status`);
  }
}

