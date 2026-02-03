package com.dehati.ecom.backend.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "product_variant")
public class ProductVariant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long variantId;

    @ManyToOne
    @JoinColumn(name = "fk_product_id")
    private Product product;

    private String sizeAttribute; // e.g., "1kg", "500g"

    private BigDecimal mrp;
    private BigDecimal sellingPrice;

    private Integer quantityInStock;


    public ProductVariant(Long variantId, Product product, String sizeAttribute, BigDecimal mrp, BigDecimal sellingPrice, Integer quantityInStock) {
        this.variantId = variantId;
        this.product = product;
        this.sizeAttribute = sizeAttribute;
        this.mrp = mrp;
        this.sellingPrice = sellingPrice;
        this.quantityInStock = quantityInStock;
    }

    public ProductVariant() {
    }


    public Long getVariantId() {
        return variantId;
    }

    public void setVariantId(Long variantId) {
        this.variantId = variantId;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public String getSizeAttribute() {
        return sizeAttribute;
    }

    public void setSizeAttribute(String sizeAttribute) {
        this.sizeAttribute = sizeAttribute;
    }

    public BigDecimal getMrp() {
        return mrp;
    }

    public void setMrp(BigDecimal mrp) {
        this.mrp = mrp;
    }

    public BigDecimal getSellingPrice() {
        return sellingPrice;
    }

    public void setSellingPrice(BigDecimal sellingPrice) {
        this.sellingPrice = sellingPrice;
    }

    public Integer getQuantityInStock() {
        return quantityInStock;
    }

    public void setQuantityInStock(Integer quantityInStock) {
        this.quantityInStock = quantityInStock;
    }
}
