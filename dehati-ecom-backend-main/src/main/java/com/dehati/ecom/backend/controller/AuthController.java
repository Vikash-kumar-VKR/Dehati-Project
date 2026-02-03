package com.dehati.ecom.backend.controller;


import com.dehati.ecom.backend.dto.SignUpDto;
import com.dehati.ecom.backend.service.CustomerService;
import com.dehati.ecom.backend.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Locale;

@RestController
@RequestMapping("api/auth")
public class AuthController {

    @Autowired
    private CustomerService customerService;


    @Operation(summary = "API for customer signup", description = "This API is used by customer to signup")
    @PostMapping("/signup")
    public ResponseEntity<Object> signupCustomer(@Valid @RequestBody SignUpDto signUpDto, Locale locale) {
        return customerService.signUpCustomer(signUpDto, locale);

    }


    @Operation(summary = "Login API", description = "This API is used  to login")
    @PostMapping("/login")
    public ResponseEntity<Object> login(@RequestHeader String email, @RequestHeader String password) {

        return customerService.login(email, password);
    }


    @Operation(summary = "Forgot Password API", description = "This API is used to send password to registered email")
    @PutMapping("/forgot-password")
    public ResponseEntity<Object> forgotPassword(@RequestHeader String email) {
        return customerService.forgotPassword(email);

    }


    @Operation(summary = "Fortgot Password Verification", description = "This Api is use to verify Otp send in the Email for forgot password")
    @PutMapping("/verify-otp-for-forgot-password")
    public ResponseEntity<Object> verifyOtpForForgotPassword(@RequestHeader String email, @RequestHeader String otp) {
        return customerService.verifyOtpForForgotEmail(email, otp);
    }

    @Operation(summary = "Get Account Details", description = "Retrieves the account details for the current User")
    @GetMapping("/my-account")
    public ResponseEntity<Object> getUserAccountDetails() {
        String currentUserEmail = SecurityUtils.currentUserEmail();
        return customerService.getCustomerAccountDetails(currentUserEmail);
    }

}
