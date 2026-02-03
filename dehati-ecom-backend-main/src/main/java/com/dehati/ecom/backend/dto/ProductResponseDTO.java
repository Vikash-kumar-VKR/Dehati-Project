package com.dehati.ecom.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponseDTO {

    private Long productId;
    private String name;
    private String description;
    private Long categoryId;
    private String categoryName;
    private List<VariantDTO> variants;
    private List<String> imageUrls;


}
