package com.taracomputers.service;

import com.taracomputers.dto.PageResponse;
import com.taracomputers.dto.ProductDTO;
import com.taracomputers.dto.ReviewDTO;
import com.taracomputers.entity.Product;
import com.taracomputers.entity.Review;
import com.taracomputers.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public PageResponse<ProductDTO> getAllProducts(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Product> productPage = productRepository.findAll(pageable);
        return convertToPageResponse(productPage);
    }

    public List<ProductDTO> getAllProductsList() {
        // Use pagination internally to avoid loading all at once
        Pageable pageable = PageRequest.of(0, 1000); // Limit to 1000 max
        return productRepository.findAll(pageable).getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public ProductDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        // Force load lazy associations
        product.getImages().size();
        product.getReviews().size();
        return convertToDTO(product);
    }

    public PageResponse<ProductDTO> getProductsByCategory(String category, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name").ascending());
        Page<Product> productPage = productRepository.findByCategory(category, pageable);
        return convertToPageResponse(productPage);
    }

    public PageResponse<ProductDTO> searchProducts(String category, String brand, Boolean inStock,
                                                    Double minPrice, Double maxPrice, Double minRating,
                                                    int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name").ascending());
        Page<Product> productPage = productRepository.findWithFilters(
            category, brand, inStock, minPrice, maxPrice, minRating, pageable);
        return convertToPageResponse(productPage);
    }

    @Transactional
    public ProductDTO createProduct(ProductDTO productDTO) {
        Product product = convertToEntity(productDTO);
        product = productRepository.save(product);
        return convertToDTO(product);
    }

    public ProductDTO updateProduct(Long id, ProductDTO productDTO) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));

        product.setName(productDTO.getName());
        product.setCategory(productDTO.getCategory());
        product.setBrand(productDTO.getBrand());
        product.setType(productDTO.getType());
        product.setPrice(productDTO.getPrice());
        product.setRating(productDTO.getRating());
        product.setInStock(productDTO.getInStock());
        product.setDiscountPercentage(productDTO.getDiscountPercentage() != null ? productDTO.getDiscountPercentage() : 0.0);
        product.setDealType(productDTO.getDealType());
        product.setMeta(productDTO.getMeta());
        product.setImage(productDTO.getImage());
        product.setImages(productDTO.getImages());

        product = productRepository.save(product);
        return convertToDTO(product);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    public ProductDTO addReview(Long productId, ReviewDTO reviewDTO) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));

        Review review = new Review();
        review.setProduct(product);
        review.setUserName(reviewDTO.getUserName());
        review.setRating(reviewDTO.getRating());
        review.setDate(reviewDTO.getDate() != null ? reviewDTO.getDate() : LocalDate.now());
        review.setComment(reviewDTO.getComment());

        product.getReviews().add(review);

        // Recalculate rating
        double avgRating = product.getReviews().stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);
        product.setRating(avgRating);

        product = productRepository.save(product);
        return convertToDTO(product);
    }

    private PageResponse<ProductDTO> convertToPageResponse(Page<Product> productPage) {
        List<ProductDTO> content = productPage.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
        
        return new PageResponse<>(
            content,
            productPage.getNumber(),
            productPage.getSize(),
            productPage.getTotalElements(),
            productPage.getTotalPages(),
            productPage.hasNext(),
            productPage.hasPrevious()
        );
    }

    // Make convertToDTO public for use in controllers
    public ProductDTO convertToDTO(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setCategory(product.getCategory());
        dto.setBrand(product.getBrand());
        dto.setType(product.getType());
        dto.setPrice(product.getPrice());
        dto.setRating(product.getRating());
        dto.setInStock(product.getInStock());
        dto.setDiscountPercentage(product.getDiscountPercentage());
        dto.setDealType(product.getDealType());
        dto.setMeta(product.getMeta());
        dto.setImage(product.getImage());
        // Lazy load images
        dto.setImages(new ArrayList<>(product.getImages()));
        // Lazy load reviews
        dto.setReviews(product.getReviews().stream()
                .map(r -> new ReviewDTO(r.getId(), r.getUserName(), r.getRating(), r.getDate(), r.getComment()))
                .collect(Collectors.toList()));
        return dto;
    }

    private Product convertToEntity(ProductDTO dto) {
        Product product = new Product();
        product.setName(dto.getName());
        product.setCategory(dto.getCategory());
        product.setBrand(dto.getBrand());
        product.setType(dto.getType());
        product.setPrice(dto.getPrice());
        product.setRating(dto.getRating() != null ? dto.getRating() : 0.0);
        product.setInStock(dto.getInStock() != null ? dto.getInStock() : true);
        product.setDiscountPercentage(dto.getDiscountPercentage() != null ? dto.getDiscountPercentage() : 0.0);
        product.setDealType(dto.getDealType());
        product.setMeta(dto.getMeta());
        product.setImage(dto.getImage());
        product.setImages(dto.getImages() != null ? dto.getImages() : new ArrayList<>());
        return product;
    }
}

