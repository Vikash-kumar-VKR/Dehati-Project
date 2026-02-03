package com.dehati.ecom.backend.dto;

import com.dehati.ecom.backend.enums.Gender;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AccountResponse {

    private String email;
    private String address;
    private String block;
    private String city;
    private String district;
    private String fullName;
    private Gender gender;
    private String phoneNumber;
    private String profilePhotoPath;
    private String state;
    private String zipCode;


}
