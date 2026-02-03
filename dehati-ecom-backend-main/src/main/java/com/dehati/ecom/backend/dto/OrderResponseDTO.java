package com.dehati.ecom.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public class OrderResponseDTO {
    private Long orderId;
    private BigDecimal totalAmount;
    private String status;
    private String adminComment;
    private LocalDateTime orderDate;
    private String customerName;
    private String customerEmail;
    private List<OrderItemDTO> items;


}
