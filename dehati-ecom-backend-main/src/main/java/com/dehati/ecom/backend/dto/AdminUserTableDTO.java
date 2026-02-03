package com.dehati.ecom.backend.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdminUserTableDTO {
    private String userId;
    private String email;
    private String fullName;
    private String phoneNumber;
    private String role;
    private String gender;
    private String city;
    private String district;
    private String state;
    private String fullAddress;
    private LocalDateTime joinedDate;

}
