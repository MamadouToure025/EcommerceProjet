package com.ecommerce.backend.dto;

public class DashboardResponses {

    // 1. Pour les statistiques globales
    public record StatsResponse(
            double totalSales,
            int totalOrders,
            double averageCart,
            int newCustomers,
            double conversionRate
    ) {}

    // 2. Pour le graphique des ventes
    public record SalesDataResponse(
            String date,
            double amount
    ) {}

    // 3. Pour les dernières commandes
    public record RecentOrderResponse(
            String id,
            String customer,
            String date,
            double amount,
            String status
    ) {}

    // 4. Pour les produits populaires
    public record TopProductResponse(
            String name,
            int sales,
            double revenue,
            String image
    ) {}

    // 5. Pour le graphique circulaire (Répartition)
    public record SalesDistributionResponse(
            String category,
            int percentage,
            double amount
    ) {}

    // 6. Pour le statut des commandes
    public record OrderStatusResponse(
            String status,
            int count,
            double percentage
    ) {}
}