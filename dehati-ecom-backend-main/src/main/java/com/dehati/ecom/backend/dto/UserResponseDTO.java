package com.dehati.ecom.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Data
public class UserResponseDTO {
    private Long id;
    private String email;
    private String role;
    private String fullName;
    private String phoneNumber;
    private String address;
    private LocalDateTime joinedDate;
}
