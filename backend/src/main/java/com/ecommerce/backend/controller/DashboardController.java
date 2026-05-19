package com.ecommerce.backend.controller;

import com.ecommerce.backend.dto.DashboardResponses.*;
import com.ecommerce.backend.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<StatsResponse> getStats() {
        return ResponseEntity.ok(dashboardService.getStats());
    }

    @GetMapping("/sales")
    public ResponseEntity<List<SalesDataResponse>> getSales() {
        return ResponseEntity.ok(dashboardService.getSales());
    }

    @GetMapping("/recent-orders")
    public ResponseEntity<List<RecentOrderResponse>> getRecentOrders() {
        return ResponseEntity.ok(dashboardService.getRecentOrders());
    }

    @GetMapping("/top-products")
    public ResponseEntity<List<TopProductResponse>> getTopProducts() {
        return ResponseEntity.ok(dashboardService.getTopProducts());
    }

    @GetMapping("/sales-distribution")
    public ResponseEntity<List<SalesDistributionResponse>> getSalesDistribution() {
        return ResponseEntity.ok(dashboardService.getSalesDistribution());
    }

    @GetMapping("/order-status")
    public ResponseEntity<List<OrderStatusResponse>> getOrderStatus() {
        return ResponseEntity.ok(dashboardService.getOrderStatus());
    }
}
