package com.dehati.ecom.backend.dto;

import com.dehati.ecom.backend.enums.Gender;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UpdateUserProfile {

    private String fullName;

    @NotNull(message = "Gender is required")
    private Gender gender;

    private String profilePhotoPath;
    private String city;
    private String block;
    private String district;
    private String state;
    private String zipCode;
    private String address;
    private String phoneNumber;


}
