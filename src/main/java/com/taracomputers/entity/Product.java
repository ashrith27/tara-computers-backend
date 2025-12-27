package com.taracomputers.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products", indexes = {
    @Index(name = "idx_category", columnList = "category"),
    @Index(name = "idx_brand", columnList = "brand"),
    @Index(name = "idx_in_stock", columnList = "in_stock"),
    @Index(name = "idx_price", columnList = "price")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private String brand;

    private String type;

    @Column(nullable = false)
    private Double price;

    private Double rating = 0.0;

    @Column(name = "in_stock")
    private Boolean inStock = true;

    @Column(name = "discount_percentage")
    private Double discountPercentage = 0.0;

    @Column(name = "deal_type")
    private String dealType; // "WEEKLY", "MONTHLY", or null for no deal

    private String meta;

    @Column(columnDefinition = "TEXT")
    private String image;

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "product_images", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "image_url", columnDefinition = "TEXT")
    private List<String> images = new ArrayList<>();

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<Review> reviews = new ArrayList<>();
}

