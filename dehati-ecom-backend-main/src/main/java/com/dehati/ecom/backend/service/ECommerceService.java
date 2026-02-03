package com.dehati.ecom.backend.service;


import com.dehati.ecom.backend.dto.CategoryDto;
import com.dehati.ecom.backend.dto.ProductRequestDTO;
import com.dehati.ecom.backend.enums.OrderStatus;
import org.springframework.http.ResponseEntity;

public interface ECommerceService {

    ResponseEntity<Object> createCategory(CategoryDto category);


    ResponseEntity<Object> getAllCategories();

    ResponseEntity<Object> deleteCategoryById(Long categoryId);


    ResponseEntity<Object> getProductDetails(Long productId);

    ResponseEntity<Object> updateCategory(CategoryDto categoryDto, Long id);

    ResponseEntity<Object> addProduct(ProductRequestDTO dto);

    ResponseEntity<Object> updateProduct(Long id, ProductRequestDTO dto);

    ResponseEntity<Object> deleteProduct(Long id);

    ResponseEntity<Object> getProductsByCategory(Long categoryId, int page, int size, String sortBy, String sortDir);

    ResponseEntity<Object> getAllProductsPaginated(int page, int size, String sortBy, String sortDir);

    ResponseEntity<Object> searchProducts(String keyword, int page, int size, String sortBy, String sortDir);



  //  ResponseEntity<Object> getAllOrdersAdmin(int page, int size, String sortBy, String desc);

    ResponseEntity<Object> updateOrderStatusAdmin(Long id, OrderStatus status, String comment);

    ResponseEntity<Object> searchOrdersAdmin(Long orderId, String email, int page, int size);

    ResponseEntity<Object> getAllOrdersAdmin(OrderStatus status, int page, int size, String sortDir, String sortBy);
}
