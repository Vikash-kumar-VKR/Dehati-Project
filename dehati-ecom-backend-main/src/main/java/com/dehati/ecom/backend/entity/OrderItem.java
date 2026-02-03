package com.dehati.ecom.backend.entity;


import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "order_items")
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderItemId;


    @ManyToOne
    @JoinColumn(name = "fk_order_id")
    @JsonBackReference
    private Order order;


    @ManyToOne
    @JoinColumn(name = "fk_variant_id")
    @JsonBackReference
    private ProductVariant variant;


    private Integer quantity;

    private BigDecimal priceAtPurchase; // MRP or Selling price at time of order

    public OrderItem(Long orderItemId, Order order, ProductVariant variant, Integer quantity, BigDecimal priceAtPurchase) {
        this.orderItemId = orderItemId;
        this.order = order;
        this.variant = variant;
        this.quantity = quantity;
        this.priceAtPurchase = priceAtPurchase;
    }

    public OrderItem() {
    }


    public Long getOrderItemId() {
        return orderItemId;
    }

    public void setOrderItemId(Long orderItemId) {
        this.orderItemId = orderItemId;
    }

    public Order getOrder() {
        return order;
    }

    public void setOrder(Order order) {
        this.order = order;
    }

    public ProductVariant getVariant() {
        return variant;
    }

    public void setVariant(ProductVariant variant) {
        this.variant = variant;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public BigDecimal getPriceAtPurchase() {
        return priceAtPurchase;
    }

    public void setPriceAtPurchase(BigDecimal priceAtPurchase) {
        this.priceAtPurchase = priceAtPurchase;
    }
}
