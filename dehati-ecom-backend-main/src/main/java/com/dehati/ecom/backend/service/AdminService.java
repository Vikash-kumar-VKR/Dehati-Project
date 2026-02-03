package com.dehati.ecom.backend.service;

import org.springframework.http.ResponseEntity;

public interface AdminService {

    ResponseEntity<Object> changeAdminPassword(String currentUserEmail, String newPassword);
}
