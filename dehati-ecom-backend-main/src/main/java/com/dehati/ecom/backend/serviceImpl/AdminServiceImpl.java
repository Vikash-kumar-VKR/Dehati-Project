package com.dehati.ecom.backend.serviceImpl;

import com.dehati.ecom.backend.entity.User;
import com.dehati.ecom.backend.enums.RoleStatus;
import com.dehati.ecom.backend.repository.UserRepository;
import com.dehati.ecom.backend.service.AdminService;
import com.dehati.ecom.backend.util.MyResponseHandler;
import lombok.extern.log4j.Log4j2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@Log4j2
public class AdminServiceImpl implements AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;


    @Override
    public ResponseEntity<Object> changeAdminPassword(String currentUserEmail, String newPassword) {
        log.info("AdminServiceImpl :: changeAdminPassword called");
        try {
            User user = userRepository.findByEmail(currentUserEmail).orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + currentUserEmail));
            if (user != null && user.getRole().getRole().equals(RoleStatus.ADMIN)) {
                // Update user's password
                user.setPassword(bCryptPasswordEncoder.encode(newPassword));
                userRepository.save(user);

                log.info("Password Changed successfully for email: {}", currentUserEmail);

                return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Password changed successfully", null);


            } else {
                log.info("User not found or not a admin:{}", currentUserEmail);
                return MyResponseHandler.generateResponse(HttpStatus.NOT_FOUND, true, "User not found", null);

            }

        } catch (Exception e) {
            log.error("Error occurred while changing password for email {}: {}", currentUserEmail, e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Unable to change password", null);
        }
    }


}
