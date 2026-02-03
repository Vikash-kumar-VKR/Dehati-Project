package com.dehati.ecom.backend.controller;

import com.dehati.ecom.backend.dto.CategoryDto;
import com.dehati.ecom.backend.dto.ProductRequestDTO;
import com.dehati.ecom.backend.dto.UpdateUserProfile;
import com.dehati.ecom.backend.enums.OrderStatus;
import com.dehati.ecom.backend.service.AdminService;
import com.dehati.ecom.backend.service.CustomerService;
import com.dehati.ecom.backend.service.ECommerceService;
import com.dehati.ecom.backend.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private CustomerService customerService;

    @Autowired
    private ECommerceService eCommerceService;


    @Operation(summary = "Change Password", description = "Changes the password for the current admin.")
    @PutMapping("/change-password")
    public ResponseEntity<Object> changeAdminPassword(@RequestHeader String newPassword) {
        String currentUserEmail = SecurityUtils.currentUserEmail();
        return adminService.changeAdminPassword(currentUserEmail, newPassword);
    }


    @Operation(summary = "Update Admin Profile", description = "Updates the profile information for the current admin.")
    @PutMapping("/update-profile")
    public ResponseEntity<Object> updateAdminProfile(@RequestBody UpdateUserProfile updateAdminProfile) {
        String currentUserEmail = SecurityUtils.currentUserEmail();
        return customerService.updateCustomerProfile(currentUserEmail, updateAdminProfile);
    }


    @Operation(summary = "Create Category", description = "Creates a new category.")
    @PostMapping("/create-category")
    public ResponseEntity<Object> createCategory(@RequestBody CategoryDto categoryDto) {
        return eCommerceService.createCategory(categoryDto);

    }

    @Operation(summary = "Update Category", description = "Updates an existing category.")
    @PutMapping("/update-categories/{id}")
    public ResponseEntity<Object> updateCategory(@PathVariable Long id, @RequestBody CategoryDto categoryDto) {
        return eCommerceService.updateCategory(categoryDto, id);
    }


    @Operation(summary = "Delete Category By Id", description = "Deletes a category by its ID.")
    @DeleteMapping("/delete-categoryById/{categoryId}")
    public ResponseEntity<Object> deleteCategoryById(@PathVariable Long categoryId) {
        return eCommerceService.deleteCategoryById(categoryId);
    }

    // Add  Product Category wise
    @Operation(summary = "Add  Product Category wise", description = "Add  Product Category wise.")
    @PostMapping("/add-product-category-wise")
    public ResponseEntity<Object> addProduct(@RequestBody ProductRequestDTO dto) {
        return eCommerceService.addProduct(dto);
    }

    // Update Product Data
    @Operation(summary = "Update Product Data", description = "Update Product Data.")
    @PutMapping("/update-product/{id}")
    public ResponseEntity<Object> updateProduct(@PathVariable Long id, @RequestBody ProductRequestDTO dto) {
        return eCommerceService.updateProduct(id, dto);
    }

    // Delete product
    @Operation(summary = "Delete Product", description = "Delete Product.")
    @DeleteMapping("/delete-product/{id}")
    public ResponseEntity<Object> deleteProduct(@PathVariable Long id) {
        return eCommerceService.deleteProduct(id);
    }


    // Order Management
    @Operation(summary = "Get All Orders", description = "Get All Orders.")
    @GetMapping("/orders")
    public ResponseEntity<Object> getAllOrders(@RequestParam(required = false) OrderStatus status
            , @RequestParam(defaultValue = "0") int page,
                                               @RequestParam(defaultValue = "10") int size,
                                               @RequestParam(defaultValue = "desc") String sortDir,
                                               @RequestParam(defaultValue = "orderDate") String sortBy) {

        return eCommerceService.getAllOrdersAdmin(status, page, size, sortDir, sortBy);
    }

    @Operation(summary = "Update Order Status", description = "Update Order Status.")
    @PutMapping("/{id}/update-status")
    public ResponseEntity<Object> updateStatus(@PathVariable Long id, @RequestParam OrderStatus status, @RequestParam(required = false) String comment) {
        return eCommerceService.updateOrderStatusAdmin(id, status, comment);
    }

    @Operation(summary = "Search Orders", description = "Search Orders.")
    @GetMapping("/orders/search")
    public ResponseEntity<Object> searchOrders(@RequestParam(required = false) Long orderId,
                                               @RequestParam(required = false) String email,
                                               @RequestParam(defaultValue = "0") int page,
                                               @RequestParam(defaultValue = "10") int size) {
        return eCommerceService.searchOrdersAdmin(orderId, email, page, size);

    }


    // User Management
    /**
            * Unified User Management API
     * Use 'query' for search, otherwise returns all users.
            */
    @Operation(summary = "Get All Users", description = "Get All Users with pagination and sorting.")
    @GetMapping("/users/all")
    public ResponseEntity<Object> getAllUsers(
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(defaultValue = "createTime") String sortBy){
        return customerService.getAllUsers(query,page, size, sortDir, sortBy);
    }



}
