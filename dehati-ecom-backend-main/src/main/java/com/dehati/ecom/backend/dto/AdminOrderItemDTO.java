package com.dehati.ecom.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminOrderItemDTO {

    private String productName;
    private String size;
    private Integer quantity;
    private BigDecimal price;

}
