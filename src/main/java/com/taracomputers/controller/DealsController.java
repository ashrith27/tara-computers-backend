package com.taracomputers.controller;

import com.taracomputers.dto.ProductDTO;
import com.taracomputers.entity.Product;
import com.taracomputers.repository.ProductRepository;
import com.taracomputers.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

// Note: convertToDTO is now public in ProductService, so we can use it

@RestController
@RequestMapping("/api/admin/deals")
@CrossOrigin(origins = "*")
public class DealsController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductService productService;

    @GetMapping("/{dealType}")
    public ResponseEntity<List<ProductDTO>> getDealProducts(@PathVariable String dealType) {
        List<Product> products = productRepository.findByDealType(dealType);
        List<ProductDTO> productDTOs = products.stream()
                .map(productService::convertToDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(productDTOs);
    }

    @GetMapping("/all")
    public ResponseEntity<List<ProductDTO>> getAllDealProducts() {
        List<Product> products = productRepository.findByDealTypeIsNotNull();
        List<ProductDTO> productDTOs = products.stream()
                .map(productService::convertToDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(productDTOs);
    }

    @PostMapping("/{productId}")
    public ResponseEntity<ProductDTO> addToDeals(
            @PathVariable Long productId,
            @RequestParam String dealType,
            @RequestParam(required = false, defaultValue = "0") Double discountPercentage) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setDealType(dealType);
        product.setDiscountPercentage(discountPercentage != null ? discountPercentage : 0.0);
        product = productRepository.save(product);
        return ResponseEntity.ok(productService.convertToDTO(product));
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> removeFromDeals(@PathVariable Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setDealType(null);
        product.setDiscountPercentage(0.0);
        productRepository.save(product);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{productId}")
    public ResponseEntity<ProductDTO> updateDeal(
            @PathVariable Long productId,
            @RequestParam(required = false) String dealType,
            @RequestParam(required = false) Double discountPercentage) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        if (dealType != null) {
            product.setDealType(dealType);
        }
        if (discountPercentage != null) {
            product.setDiscountPercentage(discountPercentage);
        }
        product = productRepository.save(product);
        return ResponseEntity.ok(productService.convertToDTO(product));
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProductDTO>> searchProducts(@RequestParam String query) {
        List<Product> products = productRepository.findByNameContainingIgnoreCase(query);
        List<ProductDTO> productDTOs = products.stream()
                .map(productService::convertToDTO)
                .limit(20) // Limit to 20 results
                .collect(Collectors.toList());
        return ResponseEntity.ok(productDTOs);
    }
}

