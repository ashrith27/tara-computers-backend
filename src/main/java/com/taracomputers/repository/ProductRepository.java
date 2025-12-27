package com.taracomputers.repository;

import com.taracomputers.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
    Page<Product> findByCategory(String category, Pageable pageable);
    List<Product> findByBrand(String brand);
    Page<Product> findByBrand(String brand, Pageable pageable);
    List<Product> findByInStockTrue();
    Page<Product> findByInStockTrue(Pageable pageable);
    
    @Query("SELECT p FROM Product p WHERE " +
           "(:category IS NULL OR p.category = :category) AND " +
           "(:brand IS NULL OR p.brand = :brand) AND " +
           "(:inStock IS NULL OR p.inStock = :inStock) AND " +
           "(:minPrice IS NULL OR p.price >= :minPrice) AND " +
           "(:maxPrice IS NULL OR p.price <= :maxPrice) AND " +
           "(:minRating IS NULL OR p.rating >= :minRating)")
    Page<Product> findWithFilters(String category, String brand, Boolean inStock, 
                                   Double minPrice, Double maxPrice, Double minRating, Pageable pageable);
    
    List<Product> findByDealType(String dealType);
    List<Product> findByDealTypeIsNotNull();
    List<Product> findByNameContainingIgnoreCase(String name);
}

