package com.dehati.ecom.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;


@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class OrderItemDetailDTO {

    private Long variantId;
    private String productName;
    private String size;
    private Integer quantity;
    private BigDecimal priceAtPurchase;
    private String imageUrl;
}
