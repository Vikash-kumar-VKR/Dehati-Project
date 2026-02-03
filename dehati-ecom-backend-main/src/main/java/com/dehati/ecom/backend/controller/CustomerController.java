package com.dehati.ecom.backend.controller;


import com.dehati.ecom.backend.dto.OrderRequestDTO;
import com.dehati.ecom.backend.dto.UpdateUserProfile;
import com.dehati.ecom.backend.service.CustomerService;
import com.dehati.ecom.backend.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import jakarta.validation.Valid;
import lombok.extern.log4j.Log4j2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer")
@Log4j2
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @Operation(summary = "Upload File to S3 Bucket", description = "Uploads a file to the specified S3 bucket.")
    @ApiResponses(value = {@ApiResponse(responseCode = "200", description = "File uploaded successfully"), @ApiResponse(responseCode = "406", description = "Could not upload file"), @ApiResponse(responseCode = "409", description = "File already exists"), @ApiResponse(responseCode = "500", description = "Unable to upload file")})
    @PostMapping("/upload-base64-images-on-s3-bucket")
    public ResponseEntity<Object> uploadBase64ImagesOnS3Bucket(@RequestBody List<String> base64DataList) {
        return customerService.uploadBase64ImagesOnS3Bucket(base64DataList);
    }


    @Operation(summary = "Generate Otp for email Verification", description = "Verifies the provided email address by sending an OTP (One-Time Password).")
    @PutMapping("/generate-otp")
    public ResponseEntity<Object> generateOtp(@RequestParam String email) {
        log.info("CustomerController :: generateOtp :: start");
        return customerService.generateOtp(email);
    }


    @Operation(summary = "Verify Otp for email Verification", description = "Verifies the provided OTP (One-Time Password) for the given email address.")
    @PutMapping("/verify-otp")
    public ResponseEntity<Object> verifyOtp(@RequestHeader String email, @RequestHeader String otp) {
        log.info("CustomerController :: verifyOtp :: start");
        return customerService.verifyOtp(email, otp);
    }

    @Operation(summary = "Change Password", description = "Changes the password for the current customer.")
    @PutMapping("/change-password")
    public ResponseEntity<Object> changeCustomerPassword(@RequestHeader String newPassword) {
        String currentUserEmail = SecurityUtils.currentUserEmail();
        return customerService.changeCustomerPassword(currentUserEmail, newPassword);

    }

    @Operation(summary = "Update Customer Profile", description = "Updates the profile information for the current customer.")
    @Schema(
            description = "User gender",
            allowableValues = {"MALE", "FEMALE", "OTHER", "PREFER_NOT_TO_SAY"}
    )
    @PutMapping("/update-profile")
    public ResponseEntity<Object> updateCustomerProfile(@Valid @RequestBody UpdateUserProfile updateCustomerProfile) {
        String currentUserEmail = SecurityUtils.currentUserEmail();
        return customerService.updateCustomerProfile(currentUserEmail, updateCustomerProfile);

    }


    // Order Management APIs
    @Operation(summary = "Place Order", description = "Places an order for the current customer.")
    @PostMapping("/place-order")
    public ResponseEntity<Object> placeOrder(@RequestBody OrderRequestDTO dto) {
        String currentUserEmail = SecurityUtils.currentUserEmail();
        return customerService.placeOrder(currentUserEmail, dto);
    }


    @Operation(summary = "Get My Orders", description = "Retrieves the orders placed by the current customer with Filter.")
    @GetMapping("/my-orders")
    public ResponseEntity<Object> getMyOrders(@AuthenticationPrincipal UserDetails userDetails
            , @RequestParam(required = false) String status, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size, @RequestParam(defaultValue = "desc") String sortDir) {
        return customerService.getOrdersForCustomer(userDetails.getUsername(), status, page, size, sortDir);
    }


    @Operation(summary = "Cancel Order", description = "Cancels the specified order.")
    @PutMapping("/{id}/cancel")
    public ResponseEntity<Object> cancelOrder(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        return customerService.cancelOrder(id, userDetails.getUsername());

    }


}
