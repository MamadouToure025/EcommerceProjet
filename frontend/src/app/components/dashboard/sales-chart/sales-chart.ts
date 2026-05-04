import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, ChartConfiguration } from 'chart.js';
import { DashboardService, SalesData } from '../../../services/dashboard';

@Component({
  selector: 'app-sales-chart',
  imports: [CommonModule],
  templateUrl: './sales-chart.html',
  styleUrl: './sales-chart.css',
})
export class SalesChart implements OnInit, AfterViewInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  salesData: SalesData[] = [];
  chart: Chart | null = null;
  loading = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadSalesData();
  }

  ngAfterViewInit() {
    if (this.salesData.length > 0) {
      this.initChart();
    }
  }

  private loadSalesData() {
    this.dashboardService.getSalesData().subscribe({
      next: (data) => {
        this.salesData = data;
        this.loading = false;
        // Delay chart initialization to ensure DOM is ready
        setTimeout(() => this.initChart(), 100);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des données de ventes', err);
        this.loading = false;
      }
    });
  }

  private initChart() {
    if (!this.chartCanvas || !this.chartCanvas.nativeElement) {
      return;
    }

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) {
      return;
    }

    // Destroy previous chart if it exists
    if (this.chart) {
      this.chart.destroy();
    }

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: this.salesData.map(d => d.date),
        datasets: [
          {
            label: 'Ventes (€)',
            data: this.salesData.map(d => d.amount),
            borderColor: '#4f46e5',
            backgroundColor: 'rgba(79, 70, 229, 0.05)',
            tension: 0.4,
            fill: true,
            pointRadius: 0,
            pointHitRadius: 10,
            borderWidth: 3,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            padding: 12,
            backgroundColor: '#111827',
            titleFont: { size: 14, weight: 'bold' },
            bodyFont: { size: 13 },
            displayColors: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              display: true,
              color: '#f3f4f6'
            },
            border: { display: false },
            ticks: {
              font: { size: 11 },
              color: '#9ca3af',
              callback: (value) => value + '€'
            }
          },
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: {
              font: { size: 11 },
              color: '#9ca3af'
            }
          }
        }
      }
    };

    this.chart = new Chart(ctx, config);
  }
}
