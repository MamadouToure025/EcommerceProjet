package com.ecommerce.backend.service;

import com.ecommerce.backend.model.Product;
import com.ecommerce.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    // On injecte le Repository pour que le Service puisse parler à la BDD
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository){
        this.productRepository = productRepository;
    }

    // Méthode pour récupérer tous les produits
    public List<Product> getAllProducts(){
        return productRepository.findAll();
    }

    // Méthode pour créer un nouveau produit
    public Product createProduct(Product product){
        return productRepository.save(product);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id).orElse(null);
    }
    }