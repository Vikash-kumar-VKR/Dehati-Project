package com.dehati.ecom.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobApplicationRequest {

    private String name;
    private String mobile;
    private String email;
    private String qualifications;
    private String applyForPost;
    private String experience;
    private MultipartFile resume; // For file upload

    private byte[] resumeBytes;
    private String resumeFileName;


}
