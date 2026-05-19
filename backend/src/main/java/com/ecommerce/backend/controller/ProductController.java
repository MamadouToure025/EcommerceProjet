package com.ecommerce.backend.controller;

import com.ecommerce.backend.model.Product;
import com.ecommerce.backend.model.ProductImage;
import com.ecommerce.backend.service.FileStorageService;
import com.ecommerce.backend.service.ProductService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    private final FileStorageService fileStorageService;

    public ProductController(ProductService productService, FileStorageService fileStorageService) {
        this.productService = productService;
        this.fileStorageService = fileStorageService;
    }

    // GET : http://localhost:8080/api/products
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    // POST : http://localhost:8080/api/products
    @PostMapping(consumes = {"multipart/form-data"})
    public Product createProduct(
            @RequestPart("product") Product product,
            @RequestPart(value = "mainImage", required = false) MultipartFile mainImage,
            @RequestParam Map<String, MultipartFile> colorImages) {
        
        System.out.println("📦 Reçu une requête de création de produit : " + product.getName());
        System.out.println("🖼️ Image principale présente : " + (mainImage != null));
        System.out.println("🎨 Nombre d'images couleurs : " + colorImages.size());
        
        // Image principale
        if (mainImage != null && !mainImage.isEmpty()) {
            String fileName = fileStorageService.save(mainImage);
            product.setImageUrl("/uploads/" + fileName);
        }

        // Images par couleur
        List<ProductImage> productImages = new ArrayList<>();
        for (Map.Entry<String, MultipartFile> entry : colorImages.entrySet()) {
            if (entry.getKey().startsWith("colorImage_")) {
                String colorCode = entry.getKey().replace("colorImage_", "");
                // Pour supporter les # dans les clés, on peut les avoir encodés ou remplacés
                // Ici on assume que le frontend envoie colorImage_#FFFFFF
                MultipartFile file = entry.getValue();
                if (file != null && !file.isEmpty()) {
                    String fileName = fileStorageService.save(file);
                    productImages.add(new ProductImage("/uploads/" + fileName, colorCode));
                }
            }
        }
        product.setImages(productImages);
        
        return productService.createProduct(product);
    }
}