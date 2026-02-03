package com.dehati.ecom.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VariantDTO {
    private Long variantId;
    private String sizeAttribute; // e.g., 1kg
    private BigDecimal mrp;
    private BigDecimal sellingPrice;
    private Integer quantityInStock;
}
