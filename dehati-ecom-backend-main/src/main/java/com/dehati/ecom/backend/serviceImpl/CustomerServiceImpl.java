package com.dehati.ecom.backend.serviceImpl;


import com.dehati.ecom.backend.dto.*;
import com.dehati.ecom.backend.entity.*;
import com.dehati.ecom.backend.enums.OrderStatus;
import com.dehati.ecom.backend.enums.RoleStatus;
import com.dehati.ecom.backend.jwt.JwtUtils;
import com.dehati.ecom.backend.repository.*;
import com.dehati.ecom.backend.service.CustomerService;
import com.dehati.ecom.backend.util.EmailUtil;
import com.dehati.ecom.backend.util.MyResponseHandler;
import com.dehati.ecom.backend.util.OtpUtil;
import jakarta.transaction.Transactional;
import lombok.extern.log4j.Log4j2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Log4j2
public class CustomerServiceImpl implements CustomerService {

    @Autowired
    private UserRepository userRepository;


    @Autowired
    private EmailVerificationRepository emailVerificationRepository;

    @Autowired
    private EmailUtil emailUtil;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @Autowired
    private ProductVariantRepository productVariantRepository;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private S3Client s3Client;

    @Value(("${application.bucket.name}"))
    private String bucketName;


    @Override
    public ResponseEntity<Object> signUpCustomer(SignUpDto signUpDto, Locale locale) {

        if (userRepository.existsByEmail(signUpDto.getEmail())) {
            log.error("Customer with email already exists", signUpDto.getEmail());
            return MyResponseHandler.generateResponse(HttpStatus.CONFLICT, true, "Customer with email " + signUpDto.getEmail() + " already exists", null);

        }

        try {
            // Create new customer entity and save to database
            UserDetail userDetail = new UserDetail();
            userDetail.setFullName(signUpDto.getFullName());
            userDetail.setProfilePhotoPath(signUpDto.getProfileImageUrl());
            userDetail.setPhoneNumber(signUpDto.getPhoneNumber());

            // Create User
            User user = new User();
            user.setEmail(signUpDto.getEmail());
            user.setPassword(bCryptPasswordEncoder.encode(signUpDto.getPassword()));
            user.setUserDetail(userDetail);

            // Set Customer Role
            Optional<Role> customerRole = roleRepository.findByRole(RoleStatus.CUSTOMER);
            if (customerRole.isPresent()) {
                user.setRole(customerRole.get());
            } else {
                return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "Customer role not found", null);
            }

            // Save customer
            User savedUser = userRepository.save(user);

            // Authenticate user (AUTO LOGIN)
            Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(signUpDto.getEmail(), signUpDto.getPassword()));


            SecurityContextHolder.getContext().setAuthentication(authentication);


            // Generate JWT token
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String token = jwtUtils.generateTokenFromUsername(userDetails);

            // Prepare response with token
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("message", "Customer registered and logged in successfully");
            response.put("roles", userDetails.getAuthorities());
            response.put("user", savedUser);


            //Send Welcome email

            emailUtil.sendRegistrationSuccess(signUpDto.getEmail(), signUpDto.getFullName());
            return MyResponseHandler.generateResponse(HttpStatus.CREATED, false, "Customer registered successfully: " + signUpDto.getFullName(), response);
        } catch (Exception e) {
            log.error("Error occurred while registering customer: {}", e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Unable to register customer", null);
        }


    }

    public String uploadFileOnS3(String base64ImageData) {
        log.info("CustomerServiceImpl.uploadFileOnS3 called");

        String fileUrl = null;
        if (base64ImageData != null && !base64ImageData.isEmpty()) {
            try {
                // 1. Decode Image
                byte[] imageBytes = Base64.getDecoder().decode(base64ImageData);
                String fileName = UUID.randomUUID() + "_image.jpg";

                // 2. Prepare PutObject Request
                PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                        .bucket(bucketName)
                        .key(fileName)
                        .contentType("image/jpeg")
                        .build();

                // 3. Upload using RequestBody
                s3Client.putObject(putObjectRequest, RequestBody.fromBytes(imageBytes));

                // 4. Generate URL (SDK v2 does not have getUrl directly like v1)
                fileUrl = String.format("https://%s.s3.%s.amazonaws.com/%s", bucketName, "us-east-1", fileName);

                log.info("File uploaded successfully to S3: {}", fileName);

            } catch (Exception e) {
                log.error("S3 Upload Error: {}", e.getMessage());
            }
        }
        return fileUrl;
    }

    @Override
    public ResponseEntity<Object> uploadBase64ImagesOnS3Bucket(List<String> base64DataList) {
        log.info("CustomerServiceImpl.uploadBase64ImagesOnS3Bucket called");
        List<Object> list1 = new ArrayList<>();
        for (String file2 : base64DataList) {
            String url = uploadFileOnS3(file2);
            if (url == null) {
                return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Unable to upload images on S3 bucket", null);
            }
            list1.add(url);
        }
        if (list1.isEmpty()) {
            return MyResponseHandler.generateResponse(HttpStatus.NOT_ACCEPTABLE, true, "No images to upload", null);
        } else {
            return MyResponseHandler.generateResponse(HttpStatus.OK, false, " Images uploaded successfully", list1);
        }
    }

    @Override
    public ResponseEntity<Object> generateOtp(String email) {
        log.info("CustomerServiceImpl.generateOtp called for email: {}", email);

        if (!userRepository.existsByEmail(email) && !emailVerificationRepository.existsByEmail(email)) {
            // Generate OTP and save to database
            String otp = OtpUtil.generateOtp();
            log.info("Generated OTP: {} for email: {}", otp, email);

            // Save OTP to database
            EmailVerification emailVerification = new EmailVerification();
            emailVerification.setEmail(email);
            emailVerification.setOtp(otp);

            emailVerificationRepository.save(emailVerification);

            log.info("OTP saved to database for email: {}", email);

            // Send OTP to email
            boolean isEmailSent = emailUtil.verifyEmailForOtpVerification(email, otp);

            if (isEmailSent) {
                log.info("Email sent successfully to: {}", email);
                return MyResponseHandler.generateResponse(HttpStatus.OK, false, "OTP sent successfully to email", null);

            } else {
                log.info("Failed to send email to: {}", email);
                return MyResponseHandler.generateResponse(HttpStatus.NOT_ACCEPTABLE, false, "Invalid email address or unable to send email ", null);

            }
        } else if (userRepository.existsByEmail(email)) {
            log.info("Exception  during email verification for email: {}", email);
            return MyResponseHandler.generateResponse(HttpStatus.CONFLICT, true, "Email already registered", null);
        } else {
            log.info("Exception  during email verification for email: ", email);

            return MyResponseHandler.generateResponse(HttpStatus.CONFLICT, true, "You can request a new OTP after 15 minutes. ", null);
        }

    }

    @Override
    public ResponseEntity<Object> verifyOtp(String email, String otp) {
        log.info("CustomerServiceImpl :: verifyOtp called for email: {}", email);

        // Check if email exists in emailVerification table
        EmailVerification emailVerification = emailVerificationRepository.findByEmail(email);

        if (emailVerification != null) {
            // Verify OTP
            if (emailVerification.getOtp().equals(otp) && emailVerification.getCreateTime().plusMinutes(15).isAfter(LocalDateTime.now())) {
                log.info("OTP verified successfully for email:" + email);
                // OTP is valid, delete the record from emailVerification table
                emailVerificationRepository.delete(emailVerification);
                return MyResponseHandler.generateResponse(HttpStatus.OK, false, "OTP verified successfully", null);

            } else {
                log.debug("Invalid OTP or OTP expired for email: {}", email);
                return MyResponseHandler.generateResponse(HttpStatus.NOT_ACCEPTABLE, true, "Invalid OTP or OTP expired", null);

            }
        } else {
            log.debug("No OTP found for email: {}", email);
            return MyResponseHandler.generateResponse(HttpStatus.CONFLICT, true, "No OTP found for the given email", null);
        }


    }

    @Override
    public ResponseEntity<Object> login(String email, String password) {
        log.info("CustomerServiceImpl :: login called for email: {}", email);

        try {

            Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, password));


            if (!authentication.isAuthenticated()) {
                return MyResponseHandler.generateResponse(HttpStatus.UNAUTHORIZED, true, "Authentication failed", null);
            }

            UserDetails userDetail = (UserDetails) authentication.getPrincipal();
            String token = jwtUtils.generateTokenFromUsername(userDetail);

            User user = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found with email"));


            Map<String, Object> response = new HashMap<>();
            response.put("user", user);
            response.put("token", token);
            response.put("roles", userDetail.getAuthorities());
            response.put("message", "Login successful");


            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Login successful", response);
        } catch (Exception e) {
            log.debug("Login failed for email: {}: {}", email, e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Invalid Username or Password", null);
        }
    }

    @Override
    public ResponseEntity<Object> forgotPassword(String email) {
        // Validate email
        log.info("CustomerServiceImpl :: forgotPassword called for email: {}", email);

        if (email == null || email.trim().isEmpty()) {
            log.info("Forgot password failed: Email is null or empty");
            return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Email cannot be null or empty", null);
        }

        User user = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email + ";"));


        if (user != null && user.getRole().getRole() == RoleStatus.CUSTOMER || user.getRole().getRole() == RoleStatus.ADMIN) {
            try {
                // Generate OTP
                String otp = OtpUtil.generateOtp();

                log.info("Generated OTP: {} for email: {}", otp, email);

                // Save the OTP to the database
                user.getUserDetail().setOtp(otp);
                userRepository.save(user);

                log.info("OTP saved to database for email: {}", email);

                // Get user's full name
                String userName = "देहाती परिवार";
                if (user.getUserDetail() != null) {
                    UserDetail userDetail = user.getUserDetail();
                    // Try fullName first
                    if (userDetail.getFullName() != null && !userDetail.getFullName().trim().isEmpty()) {
                        userName = userDetail.getFullName().trim();

                    } else if (email != null && email.contains("@")) {
                        userName = email.substring(0, email.indexOf("@"));

                    }
                } else if (email != null && email.contains("@")) {
                    userName = email.substring(0, email.indexOf("@"));
                }

                log.info("Retrieved user name for email {}: {}", email, userName);


                // Send OTP to email For Forgot password
                boolean isEmailSent = emailUtil.verifyEmailForForgotPassword(email, otp, userName);

                if (isEmailSent) {
                    log.info("Forgot password email sent successfully to: {}", email);
                    return MyResponseHandler.generateResponse(
                            HttpStatus.OK,
                            false,
                            "सत्यापन कोड (OTP) आपके ईमेल पर भेज दिया गया है।",
                            null
                    );
                } else {
                    log.error("Failed to send forgot password email to: {}", email);
                    return MyResponseHandler.generateResponse(
                            HttpStatus.INTERNAL_SERVER_ERROR,
                            true,
                            "ईमेल भेजने में समस्या आई। कृपया कुछ समय बाद पुनः प्रयास करें।",
                            null
                    );
                }

            } catch (Exception e) {
                log.error("Error in forgot password process for email {}: {}", email, e.getMessage());
                return MyResponseHandler.generateResponse(
                        HttpStatus.INTERNAL_SERVER_ERROR,
                        true,
                        "Unable to send forgot password email. Please try again later.",
                        null
                );
            }
        } else {
            log.info("User not found ");
            return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "User not found", null);


        }


    }

    @Override
    public ResponseEntity<Object> changeCustomerPassword(String currentUserEmail, String newPassword) {
        log.info("CustomerServiceImpl :: changeCustomerPassword called for email: {}", currentUserEmail);
        try {
            User user = userRepository.findByEmail(currentUserEmail).orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + currentUserEmail));

            if (user != null && user.getRole().getRole() == RoleStatus.CUSTOMER) {
                // Update user's password
                user.setPassword(bCryptPasswordEncoder.encode(newPassword));
                userRepository.save(user);

                log.info("Password changed successfully for email: {}", currentUserEmail);
                return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Password changed successfully", null);

            } else {
                log.info("User not found or not a customer for email: {}", currentUserEmail);
                return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "User not found", null);
            }
        } catch (Exception e) {
            log.error("Error occurred while changing password for email {}: {}", currentUserEmail, e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Unable to change password", null);
        }


    }

    @Override
    public ResponseEntity<Object> updateCustomerProfile(String currentUserEmail, UpdateUserProfile updateCustomerProfile) {
        log.info("CustomerServiceImpl :: updateCustomerProfile called");

        // Customer profile update logic
        try {
            User user = userRepository.findByEmail(currentUserEmail).orElseThrow(() -> new UsernameNotFoundException("User not found with email:" + currentUserEmail));
            if (user != null && user.getRole().getRole() == RoleStatus.CUSTOMER || user.getRole().getRole() == RoleStatus.ADMIN) {
                // Update user's Profile
                user.getUserDetail().setAddress(updateCustomerProfile.getAddress());
                user.getUserDetail().setBlock(updateCustomerProfile.getBlock());
                user.getUserDetail().setCity(updateCustomerProfile.getCity());
                user.getUserDetail().setDistrict(updateCustomerProfile.getDistrict());
                user.getUserDetail().setFullName(updateCustomerProfile.getFullName());
                user.getUserDetail().setGender(updateCustomerProfile.getGender());
                user.getUserDetail().setPhoneNumber(updateCustomerProfile.getPhoneNumber());
                user.getUserDetail().setProfilePhotoPath(updateCustomerProfile.getProfilePhotoPath());
                user.getUserDetail().setState(updateCustomerProfile.getState());
                user.getUserDetail().setZipCode(updateCustomerProfile.getZipCode());

                userRepository.save(user);

                log.info("Customer profile updated successfully");
                return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Customer profile updated successfully", null);


            } else {
                log.info("User not found or not a customer");
                return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "User not found or not a customer", null);
            }

        } catch (Exception e) {
            log.error("Error occurred while updating customer profile: {}", e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Unable to update customer profile", null);

        }


    }

    @Override
    public ResponseEntity<Object> getCustomerAccountDetails(String currentUserEmail) {
        log.info("CustomerServiceImpl :: getCustomerAccountDetails called");

        User customerUser = userRepository.findByEmail(currentUserEmail).orElseThrow(() -> new UsernameNotFoundException("User not found with email``" + currentUserEmail + ""));

        AccountResponse customerAccountResponse = new AccountResponse(
                currentUserEmail,
                customerUser.getUserDetail().getAddress(),
                customerUser.getUserDetail().getBlock(),
                customerUser.getUserDetail().getCity(),
                customerUser.getUserDetail().getDistrict(),
                customerUser.getUserDetail().getFullName(),
                customerUser.getUserDetail().getGender(),
                customerUser.getUserDetail().getPhoneNumber(),
                customerUser.getUserDetail().getProfilePhotoPath(),
                customerUser.getUserDetail().getState(),
                customerUser.getUserDetail().getZipCode()
        );

        return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Customer account details retrieved successfully", customerAccountResponse);

    }

    @Override
    public ResponseEntity<Object> verifyOtpForForgotEmail(String email, String otp) {
        log.info("CustomerServiceImpl :: verifyOtpForForgotEmail called");
        if (otp == null || otp.trim().isEmpty() || email.isEmpty() || email.trim().isEmpty()) {
            return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, false, "Invalid input ", null);
        }

        User user = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));


        if (user != null) {
            LocalDateTime updateTime = user.getUserDetail().getUpdateTime();
            LocalDateTime currentTime = LocalDateTime.now();

            // OTP और समय की जाँच (10 मिनट का अंतर)
            if (user.getUserDetail().getOtp().equals(otp) && updateTime != null) {

                // वर्तमान समय और अपडेट समय के बीच मिनटों का अंतर निकालें
                long minutesElapsed = Duration.between(updateTime, currentTime).toMinutes();

                if (minutesElapsed <= 10) {
                    // OTP सही है और 10 मिनट के अंदर है - अपनी लॉजिक यहाँ लिखें
                    log.info("OTP verified successfully for user within 10 minutes.");


                    // Success Logic...

                    // Generate Temporary Password
                    String tempPassword = OtpUtil.generateOtp();
                    tempPassword += "@dehati";

                    // Get user's full name
                    String userName = "देहाती परिवार";
                    if (user.getUserDetail() != null) {
                        UserDetail userDetail = user.getUserDetail();
                        // Try fullName first
                        if (userDetail.getFullName() != null && !userDetail.getFullName().trim().isEmpty()) {
                            userName = userDetail.getFullName().trim();

                        } else if (email != null && email.contains("@")) {
                            userName = email.substring(0, email.indexOf("@"));

                        }
                    } else if (email != null && email.contains("@")) {
                        userName = email.substring(0, email.indexOf("@"));
                    }

                    log.info("Retrieved user name for email {}: {}", email, userName);

                    // Send ForGet  Password Email
                    boolean isEmailSend = emailUtil.sendForgotPassword(email, tempPassword, userName);
                    if (isEmailSend) {
                        log.info("Forgot password email sent successfully to");

                        // change Password in Database
                        user.setPassword(bCryptPasswordEncoder.encode(tempPassword));
                        userRepository.save(user);
                        log.info("Password changed successfully for email: {}", email);

                        return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Check your email for temporary password.", null);

                    } else {
                        return MyResponseHandler.generateResponse(HttpStatus.ACCEPTED, false, "Unable to send email", null);
                    }

                } else {
                    // OTP समय समाप्त (Expired)
                    return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "OTP की समय सीमा समाप्त हो गई है। कृपया नया OTP प्राप्त करें।", null);
                }
            } else {
                // गलत OTP
                return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "गलत OTP दर्ज किया गया है।", null);
            }
        } else {
            log.info("User not found with email: {}", email);
            return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "User not found with the given email", null);

        }


    }

    @Override
    @Transactional
    public ResponseEntity<Object> placeOrder(String currentUserEmail, OrderRequestDTO dto) {
        log.info("CustomerServiceImpl :: placeOrder called");
        try {
            User user = userRepository.findByEmail(currentUserEmail).orElseThrow(() -> new RuntimeException("User not found with email:"));

            Order order = new Order();
            order.setUser(user);
            order.setStatus(OrderStatus.PLACED);

            List<OrderItem> orderItems = dto.getItems().stream()
                    .map(itemDto -> {
                        ProductVariant variant = productVariantRepository.findById(itemDto.getVariantId())
                                .orElseThrow(() -> new RuntimeException("Product variant not found with ID: " + itemDto.getVariantId()));

                        if (variant.getQuantityInStock() == 0) {
                            log.info("Out of Stock");
                            throw new RuntimeException("Item Out of Stock");
                        }

                        // Stock Check
                        if (variant.getQuantityInStock() < itemDto.getQuantity()) {
                            throw new RuntimeException("Insufficient stock for " + variant.getSizeAttribute());

                        }

                        // Deduct Stock
                        variant.setQuantityInStock(variant.getQuantityInStock() - itemDto.getQuantity());

                        OrderItem item = new OrderItem();
                        item.setOrder(order);
                        item.setVariant(variant);
                        item.setQuantity(itemDto.getQuantity());
                        item.setPriceAtPurchase(variant.getSellingPrice());

                        return item;


                    }).collect(Collectors.toList());

            BigDecimal total = orderItems.stream()
                    .map(i -> i.getPriceAtPurchase().multiply(BigDecimal.valueOf(i.getQuantity())))
                    .reduce(BigDecimal.ZERO, BigDecimal::add);


            order.setOrderItems(orderItems);
            order.setTotalAmount(total);
            // Save to Database
            Order saveOrder = orderRepository.save(order);

            // Convert to DTO
            OrderResponseDTO responseDTO = OrderResponseDTO.builder()
                    .orderId(saveOrder.getOrderId())
                    .totalAmount(saveOrder.getTotalAmount())
                    .status(saveOrder.getStatus().name())
                    .orderDate(saveOrder.getOrderDate())
                    .customerEmail(user.getEmail())
                    .customerName(user.getUserDetail().getFullName())
                    .items(saveOrder.getOrderItems().stream().map(item -> OrderItemDTO.builder().variantId(item.getVariant().getVariantId()).productName(item.getVariant().getProduct().getName()).size(item.getVariant().getSizeAttribute()).quantity(item.getQuantity()).priceAtPurchase(item.getPriceAtPurchase()).build()).collect(Collectors.toList())).build();

            log.info("Order placed successfully for Id: {}", saveOrder.getOrderId());
            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Order placed successfully", responseDTO);


        } catch (Exception e) {
            log.error("Exception occurred while placing order: {}", e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Unable to place order: " + e.getMessage(), null);
        }
    }


    @Override
    @Transactional
    public ResponseEntity<Object> cancelOrder(Long id, String userEmail) {
        log.info("CustomerServiceImpl :: cancelOrder called");
        try {
            Order order = orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found with id: {}" + id));

            // Order belongs to the user
            if (!order.getUser().getEmail().equals(userEmail)) {
                return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Order does not belong to the user", null);
            }

            if (order.getStatus() == OrderStatus.PLACED || order.getStatus() == OrderStatus.CONFIRMED) {
                order.setStatus(OrderStatus.CANCELLED);

                // Logic: Return stock back to inventory
                order.getOrderItems().forEach(item -> {
                    ProductVariant variant = item.getVariant();
                    variant.setQuantityInStock(variant.getQuantityInStock() + item.getQuantity());
                    productVariantRepository.save(variant);
                });
                orderRepository.save(order);
                log.info("Order cancelled successfully");
                return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Order cancelled successfully", null);


            } else {
                log.info("Order cannot be cancelled at this stage");
                return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Order cannot be cancelled at this stage", null);

            }


        } catch (Exception e) {
            log.error("Exception is cancelOrder: {}", e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.BAD_GATEWAY, true, "Unable to cancel order: " + e.getMessage(), null);

        }
    }


    @Override
    public ResponseEntity<Object> getOrdersForCustomer(String userEmail, String status, int page, int size, String sortDir) {
        log.info("CustomerServiceImpl :: getOrdersForCustomer called");
        try {
            Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by("orderDate").ascending() : Sort.by("orderDate").descending();
            Pageable pageable = PageRequest.of(page, size, sort);

            Page<Order> orderPage;
            if (status != null && !status.isEmpty()) {
                orderPage = orderRepository.findByUser_EmailAndStatus(userEmail, OrderStatus.valueOf(status.toUpperCase()), pageable);
            } else {
                orderPage = orderRepository.findByUser_Email(userEmail, pageable);
            }

            log.info("Orders retrieved successfully");
            return buildPaginatedResponse(orderPage);

        } catch (Exception e) {
            log.info("Exception is getOrdersForCustomer: {}", e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.BAD_GATEWAY, true, "ERROR OCCURRED: " + e.getMessage(), null);
        }
    }

    @Override
    public ResponseEntity<Object> getAllUsers(String query, int page, int size, String sortDir, String sortBy) {
        log.info("CustomerServiceImpl :: getAllUsers called");
        try {
            // 1. Configure Sorting
            Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
            Pageable pageable = PageRequest.of(page, size, sort);

            Page<User> userPage;

            // 2. Decide : Is this a search or general list?
            if (query != null && !query.trim().isEmpty()) {
                userPage = userRepository.searchByEmailOrName(query, pageable);
            } else {
                userPage = userRepository.findAll(pageable);
            }

            // Map to DTO FOR the Frontend
            List<AdminUserTableDTO> content = userPage.getContent().stream()
                    .map(this::mapToAdminDTO)
                    .collect(Collectors.toList());

            // 4. Build Paginated Response
            Map<String, Object> response = new HashMap<>();
            response.put("users", content);
            response.put("totalElements", userPage.getTotalElements());
            response.put("totalPages", userPage.getTotalPages());
            response.put("currentPage", userPage.getNumber());
            response.put("isLast", userPage.isLast());
            log.info("Users retrieved successfully");
            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Users retrieved successfully", response);

        } catch (Exception e) {
            log.info("Exception is getAllUsers: {}", e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.BAD_GATEWAY, true, "ERROR OCCURRED: " + e.getMessage(), null);
        }
    }

    private AdminUserTableDTO mapToAdminDTO(User user) {
        UserDetail detail = user.getUserDetail();
        return AdminUserTableDTO.builder()
                .userId(user.getUserId())
                .email(user.getEmail())
                .role(user.getRole() != null ? user.getRole().getRole().name() : "N/A")
                .fullName(detail != null ? detail.getFullName() : "N/A")
                .phoneNumber(detail != null ? detail.getPhoneNumber() : "N/A")
                .gender(detail != null ? detail.getGender().name() : "N/A")
                .city(detail != null ? detail.getCity() : "N/A")
                .state(detail != null ? detail.getState() : "N/A")
                .fullAddress(detail != null ? detail.getAddress() : "N/A")
                .joinedDate(detail != null ? detail.getCreateTime() : null)
                .build();

    }

    private ResponseEntity<Object> buildPaginatedResponse(Page<Order> orderPage) {
        List<OrderDetailResponseDTO> content = orderPage.getContent().stream().map(order -> {

            List<OrderItemDetailDTO> items = order.getOrderItems().stream().map(item -> {
                Product product = item.getVariant().getProduct();
                String img = (product.getImages() != null && !product.getImages().isEmpty())
                        ? product.getImages().get(0).getImagePath() : "default_jpg";

                return OrderItemDetailDTO.builder()
                        .productName(product.getName())
                        .size(item.getVariant().getSizeAttribute())
                        .quantity(item.getQuantity())
                        .priceAtPurchase(item
                                .getPriceAtPurchase())
                        .imageUrl(img)
                        .build();


            }).toList();

            return OrderDetailResponseDTO.builder()
                    .orderId(order.getOrderId())
                    .orderDate(order.getOrderDate())
                    .totalAmount(order.getTotalAmount())
                    .status(order.getStatus().name())
                    .items(items)
                    .adminComment(order.getAdminComment())
                    .build();

        }).toList();

        Map<String, Object> response = new HashMap<>();
        response.put("orders", content);
        response.put("totalElements", orderPage.getTotalElements());
        response.put("totalPages", orderPage.getTotalPages());
        response.put("isLast", orderPage.isLast());
        return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Orders retrieved successfully", response);

    }


}
