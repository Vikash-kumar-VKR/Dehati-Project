package com.dehati.ecom.backend.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemDTO {

    private Long cartItemId;
    private Long variantId;
    private String productName;
    private String size;
    private Integer quantity;
    private BigDecimal pricePerUnit;
    private BigDecimal subTotal;
}
