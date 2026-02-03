package com.dehati.ecom.backend.service;

import com.dehati.ecom.backend.dto.OrderRequestDTO;
import com.dehati.ecom.backend.dto.SignUpDto;
import com.dehati.ecom.backend.dto.UpdateUserProfile;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Locale;

public interface CustomerService {

    ResponseEntity<Object> signUpCustomer(SignUpDto signUpDto, Locale locale);

    ResponseEntity<Object> uploadBase64ImagesOnS3Bucket(List<String> base64DataList);

    ResponseEntity<Object> generateOtp(String email);

    ResponseEntity<Object> verifyOtp(String email, String otp);


    ResponseEntity<Object> login(String email, String password);

    ResponseEntity<Object> forgotPassword(String email);

    ResponseEntity<Object> changeCustomerPassword(String currentUserEmail, String newPassword);

    ResponseEntity<Object> updateCustomerProfile(String currentUserEmail, UpdateUserProfile updateCustomerProfile);

    ResponseEntity<Object> getCustomerAccountDetails(String currentUserEmail);

    ResponseEntity<Object> verifyOtpForForgotEmail(String email, String otp);

    ResponseEntity<Object> placeOrder(String currentUserEmail, OrderRequestDTO dto);

    ResponseEntity<Object> cancelOrder(Long id, String username);

    ResponseEntity<Object> getOrdersForCustomer(String username, String status, int page, int size, String sortDir);

    ResponseEntity<Object> getAllUsers(String query, int page, int size, String sortDir, String sortBy);
}
