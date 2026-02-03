package com.dehati.ecom.backend.repository;

import com.dehati.ecom.backend.entity.Product;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Page;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Fetch products by category, joining variants to allow sorting by price
    @Query("SELECT DISTINCT p FROM Product p LEFT JOIN p.variants v WHERE p.category.categoryId = :categoryId")
    Page<Product> findByCategory_CategoryId(Long categoryId, Pageable pageable);


    // Search by keyword, joining variants for sorting
    @Query("SELECT DISTINCT p FROM Product p LEFT JOIN p.variants v " +
            "WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Product> findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String name, String description, Pageable pageable);

}
