package com.dehati.ecom.backend.serviceImpl;

import com.dehati.ecom.backend.dto.*;
import com.dehati.ecom.backend.entity.*;
import com.dehati.ecom.backend.enums.OrderStatus;
import com.dehati.ecom.backend.repository.*;
import com.dehati.ecom.backend.service.ECommerceService;
import com.dehati.ecom.backend.util.MyResponseHandler;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
public class ECommerceServiceImp implements ECommerceService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductImageRepository productImageRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductVariantRepository variantRepository;


    @Override
    public ResponseEntity<Object> createCategory(CategoryDto category) {
        log.info("ECommerceServiceImp :: createCategory called");
        try {

            Category categoryEntity = categoryRepository.findByName(category.getName());

            if (categoryEntity != null) {
                // Category is Already Exists
                return MyResponseHandler.generateResponse(HttpStatus.CONFLICT, true, "Category Already Exists", null);
            } else {

                Category newCategory = new Category();
                newCategory.setName(category.getName());
                newCategory.setDescription(category.getDescription());
                newCategory.setCategoryPhotoPath(category.getCategoryPhotoPath());
                newCategory = categoryRepository.save(newCategory);
                return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Category Created Successfully", newCategory);


            }

        } catch (Exception e) {
            log.error("ECommerceServiceImp :: createCategory failed");
            return MyResponseHandler.generateResponse(HttpStatus.ALREADY_REPORTED, true, "Error in creating category", null);
        }

    }

    @Override
    public ResponseEntity<Object> getAllCategories() {
        log.info("ECommerceServiceImp :: getAllCategories called");
        try {
            List<Category> categories = categoryRepository.findAll();

            if (categories.isEmpty()) {
                return MyResponseHandler.generateResponse(HttpStatus.NO_CONTENT, true, "No Categories Found", null);
            }

            List<CategoryResponseDto> responseDtos = categories.stream().map(cat -> {
                CategoryResponseDto dto = new CategoryResponseDto();
                dto.setCategoryId(cat.getCategoryId());
                dto.setName(cat.getName());
                dto.setDescription(cat.getDescription());
                dto.setCategoryPhotoPath(cat.getCategoryPhotoPath());
                return dto;
            }).toList();

            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Categories Found", responseDtos);


        } catch (Exception e) {
            log.error("ECommerceServiceImp :: getAllCategories failed");
            return MyResponseHandler.generateResponse(HttpStatus.EXPECTATION_FAILED, true, "Error in getting categories", null);


        }
    }

    @Override
    public ResponseEntity<Object> deleteCategoryById(Long categoryId) {
        log.info("ECommerceServiceImp :: deleteCategoryById called");

        try {
            if (categoryRepository.existsById(categoryId)) {
                categoryRepository.deleteById(categoryId);
                return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Category Deleted Successfully" + categoryId, null);
            } else {
                return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "Category Not Found", null);
            }

        } catch (Exception e) {
            return MyResponseHandler.generateResponse(HttpStatus.EXPECTATION_FAILED, true, "Error in deleting category", null);
        }

    }


    @Override
    public ResponseEntity<Object> getProductDetails(Long productId) {
        return productRepository.findById(productId)
                .map(product -> MyResponseHandler.generateResponse(HttpStatus.OK, false, "Success", convertToDTO(product)))
                .orElse(MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "Product not found", null));
    }

    private Object convertToDTO(Product product) {
        ProductResponseDTO dto = new ProductResponseDTO();
        dto.setProductId(product.getProductId());
        dto.setName(product.getName());
        dto.setDescription(product.getDescription());
        dto.setCategoryId(product.getCategory().getCategoryId());
        dto.setCategoryName(product.getCategory().getName());

        dto.setVariants(product.getVariants().stream()
                .map(v -> new VariantDTO(v.getVariantId(), v.getSizeAttribute(), v.getMrp(), v.getSellingPrice(), v.getQuantityInStock()))
                .collect(Collectors.toList())

        );

        dto.setImageUrls(product.getImages().stream()
                .map(ProductImage::getImagePath)
                .collect(Collectors.toList()));

        return dto;
    }

    @Override
    public ResponseEntity<Object> updateCategory(CategoryDto categoryDto, Long id) {
        log.info("ECommerceServiceImp :: updateCategory called");
        try {
            Category categoryEntity = categoryRepository.findById(id).orElseThrow(() -> new RuntimeException("Category not found"));

            if (categoryEntity != null) {
                // Category exists
                categoryEntity.setDescription(categoryDto.getDescription());
                categoryEntity.setName(categoryDto.getName());
                categoryEntity.setCategoryPhotoPath(categoryDto.getCategoryPhotoPath());
                categoryEntity = categoryRepository.save(categoryEntity);

                CategoryResponseDto categoryResponseDto = new CategoryResponseDto();
                categoryResponseDto.setCategoryId(categoryEntity.getCategoryId());
                categoryResponseDto.setDescription(categoryEntity.getDescription());
                categoryResponseDto.setCategoryPhotoPath(categoryEntity.getCategoryPhotoPath());
                categoryResponseDto.setName(categoryEntity.getName());


                log.info("ECommerceServiceImp :: updateCategory success");
                return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Category Updated Successfully", categoryResponseDto);
            } else {
                // Category does not exist
                log.error("ECommerceServiceImp :: category does not exists");
                return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "Category does not exists", null);


            }

        } catch (Exception e) {
            log.error("ECommerceServiceImp :: updateCategory failed");
            return MyResponseHandler.generateResponse(HttpStatus.EXPECTATION_FAILED, true, "Error in updating category", null);
        }


    }

    @Override
    @Transactional
    public ResponseEntity<Object> addProduct(ProductRequestDTO dto) {
        log.info("ECommerceServiceImp :: addProduct called");
        try {
            Category category = categoryRepository.findById(dto.getCategoryId()).orElseThrow(() -> new RuntimeException("Category not found"));

            Product product = new Product();
            product.setName(dto.getName());
            product.setDescription(dto.getDescription());
            product.setCategory(category);

            // Save product first to get ID
            final Product saveProduct = productRepository.save(product);

            // Handle Variants (Sizes/Prices)
            List<ProductVariant> variants = dto.getVariants().stream().map(vDto -> {
                ProductVariant variant = new ProductVariant();
                variant.setProduct(saveProduct);
                variant.setSizeAttribute(vDto.getSizeAttribute());
                variant.setMrp(vDto.getMrp());
                variant.setSellingPrice(vDto.getSellingPrice());
                variant.setQuantityInStock(vDto.getQuantityInStock());
                return variant;

            }).collect(Collectors.toList());
            variantRepository.saveAll(variants);


            //4. Handle Product Images
            if (dto.getImageUrls() != null && !dto.getImageUrls().isEmpty()) {
                List<ProductImage> images = new ArrayList<>();
                for (int i = 0; i < dto.getImageUrls().size(); i++) {
                    ProductImage image = new ProductImage();
                    image.setProduct(saveProduct);
                    image.setImagePath(dto.getImageUrls().get(i));

                    // Set the first image as the primary image by default

                    image.setPrimary(i == 0);
                    images.add(image);

                }
                productImageRepository.saveAll(images);

            }

            log.info("ECommerceServiceImp :: addProduct success");
            return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Product Added Successfully", null);


        } catch (Exception e) {
            log.error("ECommerceServiceImp :: addProduct failed");
            return MyResponseHandler.generateResponse(HttpStatus.EXPECTATION_FAILED, true, "Error in adding product" + e.getMessage(), null);
        }
    }

    @Override
    @Transactional
    public ResponseEntity<Object> updateProduct(Long id, ProductRequestDTO dto) {
        log.info("ECommerceServiceImp :: updateProduct called for ID: {}", id);
        try {
            Product existingProduct = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));

            // 1. Update Basic Info
            existingProduct.setName(dto.getName());
            existingProduct.setDescription(dto.getDescription());

            if (!existingProduct.getCategory().getCategoryId().equals(dto.getCategoryId())) {
                Category newCategory = categoryRepository.findById(dto.getCategoryId()).orElseThrow(() -> new RuntimeException("Category not found"));
                existingProduct.setCategory(newCategory);


            }

            // 2. SMART VARIANT UPDATE (fix for Foregin Key Error)
            // Existing variants ko map mein rakhein for fast lookup
            Map<Long, ProductVariant> existingVariantsMap = existingProduct.getVariants().stream()
                    .collect(Collectors.toMap(ProductVariant::getVariantId, v -> v));


            List<ProductVariant> updatedVariantsList = new ArrayList<>();


            for (VariantDTO vDto : dto.getVariants()) {
                if (vDto.getVariantId() != null && existingVariantsMap.containsKey(vDto.getVariantId())) {
                    // UPDATE: Agar ID match karti hai to update karein
                    ProductVariant existingVariant = existingVariantsMap.get(vDto.getVariantId());
                    existingVariant.setSizeAttribute(vDto.getSizeAttribute());
                    existingVariant.setMrp(vDto.getMrp());
                    existingVariant.setSellingPrice(vDto.getSellingPrice());
                    existingVariant.setQuantityInStock(vDto.getQuantityInStock());
                    updatedVariantsList.add(existingVariant);
                    existingVariantsMap.remove(vDto.getVariantId());


                } else {
                    // ADD: Naya variant hai
                    ProductVariant newV = new ProductVariant();
                    newV.setProduct(existingProduct);
                    newV.setSizeAttribute(vDto.getSizeAttribute());
                    newV.setMrp(vDto.getMrp());
                    newV.setSellingPrice(vDto.getSellingPrice());
                    newV.setQuantityInStock(vDto.getQuantityInStock());
                    updatedVariantsList.add(newV);
                }
            }

            // DELETE: Jo variants request mein nahi aaye, unhe remove karein
            // Note: Yahan orphanRemoval=true kaam karega, lekin sirf un par jo orders mein nahi hain.
            existingProduct.getVariants().clear();
            existingProduct.getVariants().addAll(updatedVariantsList);

            // 3. Update Images (Images par usually FK constraint nahi hota, toh clear is okay)
            existingProduct.getImages().clear();
            for (int i = 0; i < dto.getImageUrls().size(); i++) {
                ProductImage img = new ProductImage();
                img.setProduct(existingProduct);
                img.setImagePath(dto.getImageUrls().get(i));
                img.setPrimary(i == 0);
                existingProduct.getImages().add(img);
            }

            productRepository.save(existingProduct);
            log.info("Product Updated Successfully");
            return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Product Updated Successfully", null);


        } catch (DataIntegrityViolationException e) {
            log.error("Integrity Error: Purane variant ko delete nahi kar sakte kyunki wo Orders mein use ho raha hai.");
            return MyResponseHandler.generateResponse(HttpStatus.CONFLICT, true,
                    "Cannot delete variants already present in customer orders. Try updating them instead.", null);

        } catch (Exception e) {
            log.info("Error in Product Updation " + e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.EXPECTATION_FAILED, true, "Unable to Update Product", null);

        }
    }

    @Override
    @Transactional
    public ResponseEntity<Object> deleteProduct(Long id) {
        try {
            if (!productRepository.existsById(id)) {
                log.error("Product Not Found : With Product Id " + id);
                return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "Product not found", null);
            }
            productRepository.deleteById(id);
            log.info("Product Found and Deleted Successfully");
            return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Product Deleted Successfully", null);
        } catch (Exception e) {
            log.error("Product Deletion failed :" + e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.EXPECTATION_FAILED, true, "Product Delete failed", null);
        }
    }

    @Override
    public ResponseEntity<Object> getProductsByCategory(Long categoryId, int page, int size, String sortBy, String sortDir) {

        log.info("Getting products by category");
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Product> productPage = productRepository.findByCategory_CategoryId(categoryId, pageable);
        return preparePaginatedResponse(productPage);

    }

    @Override
    public ResponseEntity<Object> getAllProductsPaginated(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Product> productPage = productRepository.findAll(pageable);

        return preparePaginatedResponse(productPage);

    }

    @Override
    public ResponseEntity<Object> searchProducts(String keyword, int page, int size, String sortBy, String sortDir) {

        String actualSortField = sortBy.equals("sellingPrice") ? "variants.sellingPrice" : sortBy;

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(actualSortField).ascending()
                : Sort.by(actualSortField).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        // Searches keyword in both name and description
        Page<Product> productPage = productRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(keyword, keyword, pageable);

        return preparePaginatedResponse(productPage);

    }


    @Override
    public ResponseEntity<Object> getAllOrdersAdmin(OrderStatus status, int page, int size, String sortDir, String sortBy) {
        log.info("Admin fetching orders. Fillter status: {}, Page: {}", page);

        try {
            // 1. Setup Sorting (e.g. , sort by "orderDate" or "totalAmount")
            Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
            Pageable pageable = PageRequest.of(page, size, sort);

            Page<Order> orderPage;


            // 2. Logic: If status is provided, filter . Otherwise , gt all.
            if (status != null) {
                try {
                    orderPage = orderRepository.findByStatus(status, pageable);
                } catch (Exception e) {
                    return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Invalid Status", null);
                }
            } else {
                orderPage = orderRepository.findAll(pageable);
            }

            // 3. Map to DTO (Reusing the detailed DTO from previous step)
            List<OrderDetailResponseDTO> content = orderPage.getContent().stream().map(order -> {

                // Map items to include names and images
                List<OrderItemDetailDTO> itemDTOS = order.getOrderItems().stream().map(item -> {
                    Product product = item.getVariant().getProduct();
                    String firstImg = (product.getImages() != null && !product.getImages().isEmpty())
                            ? product.getImages().get(0).getImagePath() : "no-image.png";


                    return OrderItemDetailDTO.builder()
                            .productName(product.getName())
                            .size(item.getVariant().getSizeAttribute())
                            .quantity(item.getQuantity())
                            .priceAtPurchase(item.getPriceAtPurchase())
                            .imageUrl(firstImg)
                            .build();


                }).collect(Collectors.toList());

                // Build the main Order DTO
                return OrderDetailResponseDTO.builder()
                        .orderId(order.getOrderId())
                        .orderDate(order.getOrderDate())
                        .totalAmount(order.getTotalAmount())
                        .status(order.getStatus().name())
                        .adminComment(order.getAdminComment())
                        .customerName(order.getUser().getUserDetail().getFullName())
                        .customerEmail(order.getUser().getEmail())

                        .items(itemDTOS)
                        .build();

            }).collect(Collectors.toList());

            // 4. Build Paginated Response
            Map<String, Object> response = new HashMap<>();
            response.put("orders", content);
            response.put("totalElements", orderPage.getTotalElements());
            response.put("totalPages", orderPage.getTotalPages());
            response.put("currentPage", orderPage.getNumber());
            response.put("isLast", orderPage.isLast());

            log.info("Orders fetched successfully");
            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Orders retrieved successfully", response);


        } catch (Exception e) {
            log.info("Error in fetching orders");
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Error in fetching orders: {}" + e.getMessage(), null);
        }






       /* Sort sort = sortDir.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Order> orderPage = orderRepository.findAll(pageable);
        // Map Entities to DTOs
        List<AdminOrderResponseDTO> dtoList = orderPage.getContent().stream()
                .map(this::convertToAdminDTO)
                .collect(Collectors.toList());

        // Wrap in a Paginated Response for the frontend
        PaginatedResponse response = PaginatedResponse.builder()
                .content(dtoList)
                .pageNo(orderPage.getNumber())
                .pageSize(orderPage.getSize())
                .totalElements(orderPage.getTotalElements())
                .totalPages(orderPage.getTotalPages())
                .last(orderPage.isLast())
                .build();


        return MyResponseHandler.generateResponse(HttpStatus.OK, false, "All Orders fetched", response);*/

    }

    @Override
    @Transactional
    public ResponseEntity<Object> updateOrderStatusAdmin(Long id, OrderStatus status, String comment) {

        log.info("ECommerceServiceImp :: updateOrderStatusAdmin called for Order ID: {} with status: {}", id, status);

        try {
            // 1. Edge Case: Order Existence
            Order order = orderRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found with ID: " + id));

            // 2. Edge Case: Prevent redundant updates
            if (order.getStatus() == status) {
                return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Order is already in " + status + " status.", null);

            }

            // 3. Edge Case: Prevent modification of Terminal States
            if (order.getStatus() == OrderStatus.CANCELLED || order.getStatus() == OrderStatus.DELIVERED) {
                return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Cannot change status of an order that is already " + order.getStatus(), null);

            }

            // 4 Logic: Handle Stock Reversal if Admin marks as CANCELLED or RETURNED
            if (status == OrderStatus.CANCELLED || status == OrderStatus.RETURNED) {
                reverseStock(order);
            }

            // 5. Update and Save
            order.setStatus(status);
            order.setAdminComment(comment != null ? comment : "Status updated by Admin");
            Order updateOrder = orderRepository.save(order);


            // 6. Map to DTO to prevent infinite JSON recursion
            OrderResponseDTO responseDTO = mapToOrderResponseDTO(updateOrder);

            return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Order status updated successfully", responseDTO);


        } catch (Exception e) {
            log.error("Error in updating order status: {}", e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, e.getMessage(), null);
        }


    }

    @Override
    public ResponseEntity<Object> searchOrdersAdmin(Long orderId, String email, int page, int size) {
        log.info("ECommerceServiceImp :: searchOrdersAdmin called");
        Pageable pageable = PageRequest.of(page, size, Sort.by("orderDate").descending());
        Page<Order> orderPage = orderRepository.searchOrders(orderId, email, pageable);

        List<AdminOrderResponseDTO> dtoList = orderPage.getContent().stream()
                .map(this::convertToAdminDTO)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("orders", dtoList);
        response.put("totalElements", orderPage.getTotalElements());
        response.put("totalPages", orderPage.getTotalPages());
        return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Orders fetched successfully", response);
    }

    // Helper to handle stock reversal
    private void reverseStock(Order order) {
        for (OrderItem item : order.getOrderItems()) {
            ProductVariant variant = item.getVariant();
            variant.setQuantityInStock(variant.getQuantityInStock() + item.getQuantity());
            variantRepository.save(variant);
        }
    }

    // Helper to map Entity to DTO
    private OrderResponseDTO mapToOrderResponseDTO(Order order) {
        return OrderResponseDTO.builder()
                .orderId(order.getOrderId())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus().name())
                .adminComment(order.getAdminComment())
                .orderDate(order.getOrderDate())
                .customerName(order.getUser().getUserDetail().getFullName())
                .items(order.getOrderItems().stream().map(item -> OrderItemDTO.builder()
                        .variantId(item.getVariant().getVariantId())
                        .productName(item.getVariant().getProduct().getName())
                        .size(item.getVariant().getSizeAttribute())
                        .quantity(item.getQuantity())
                        .priceAtPurchase(item.getPriceAtPurchase())
                        .build()).collect(Collectors.toList()))
                .build();

    }

    private AdminOrderResponseDTO convertToAdminDTO(Order order) {
        return AdminOrderResponseDTO.builder()
                .orderId(order.getOrderId())
                .customerName(order.getUser().getUserDetail().getFullName())
                .customerEmail(order.getUser().getEmail())
                .phoneNumber(order.getUser().getUserDetail().getPhoneNumber())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus().name())
                .orderDate(order.getOrderDate())
                .items(order.getOrderItems().stream().map(item -> AdminOrderItemDTO.builder()
                        .productName(item.getVariant().getProduct().getName()
                        )
                        .size(item.getVariant().getSizeAttribute())
                        .quantity(item.getQuantity())
                        .price(item.getPriceAtPurchase())
                        .build()).collect(Collectors.toList()))
                .build();

    }

    private ResponseEntity<Object> preparePaginatedResponse(Page<Product> page) {
        List<Object> content = page.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        PaginatedResponse response = PaginatedResponse.builder()
                .content(content)
                .pageNo(page.getNumber())
                .pageSize(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();

        return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Data Fetched Successfully", response);
    }


}
