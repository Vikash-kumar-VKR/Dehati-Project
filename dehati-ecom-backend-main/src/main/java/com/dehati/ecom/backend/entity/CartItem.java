package com.dehati.ecom.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long cartItemId;

    @ManyToOne
    @JoinColumn(name = "fk_cart_id")
    private Cart cart;

    @ManyToOne
    @JoinColumn(name = "fk_variant_id")
    private ProductVariant variant;

    private Integer quantity;
}
