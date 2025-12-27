package com.taracomputers.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDTO {
    private Long id;
    private String name;
    private String category;
    private String brand;
    private String type;
    private Double price;
    private Double rating;
    private Boolean inStock;
    private Double discountPercentage;
    private String dealType;
    private String meta;
    private String image;
    private List<String> images;
    private List<ReviewDTO> reviews;
}

