package com.dehati.ecom.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "product_image")
public class ProductImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long imageId;


    @ManyToOne
    @JoinColumn(name = "fk_product_id")
    private Product product;

    private String imagePath;

    private boolean isPrimary; // True for the main desplay image


    public ProductImage(Long imageId, Product product, String imagePath, boolean isPrimary) {
        this.imageId = imageId;
        this.product = product;
        this.imagePath = imagePath;
        this.isPrimary = isPrimary;
    }


    public ProductImage() {
    }


    public Long getImageId() {
        return imageId;
    }

    public void setImageId(Long imageId) {
        this.imageId = imageId;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public boolean isPrimary() {
        return isPrimary;
    }

    public void setPrimary(boolean primary) {
        isPrimary = primary;
    }
}
