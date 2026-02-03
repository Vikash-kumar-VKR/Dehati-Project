package com.dehati.ecom.backend.config;

import com.dehati.ecom.backend.entity.Role;
import com.dehati.ecom.backend.entity.User;
import com.dehati.ecom.backend.entity.UserDetail;
import com.dehati.ecom.backend.enums.Gender;
import com.dehati.ecom.backend.enums.RoleStatus;
import com.dehati.ecom.backend.repository.RoleRepository;
import com.dehati.ecom.backend.repository.UserRepository;
import lombok.extern.log4j.Log4j2;
import org.springframework.beans.factory.InitializingBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Configuration
@EnableScheduling
@Log4j2
public class InitializeUserService {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @Value("${spring.admin.userEmail}")
    private String adminEmail;


    @Value("${spring.admin.password}")
    private String adminPassword;


    @Bean
    public InitializingBean initializingBean() {
        return () -> {
            if (roleRepository.findAll().isEmpty()) {
                RoleStatus[] roleStatuses = RoleStatus.values();
                List<Role> roleList = new ArrayList<>();

                for (int i = 0; i < roleStatuses.length; i++) {
                    Role role = new Role();

                    role.setRole(roleStatuses[i]);
                    roleList.add(role);
                }
                roleRepository.saveAll(roleList);

            }

            // Create default admin User
            createDefaultAdminUser();
        };
    }

    @Transactional
    private void createDefaultAdminUser() {

        // Check if admin already exists
        if (!userRepository.existsByEmail(adminEmail)) {
            // Get admin role
            Optional<Role> adminRoleOpt = roleRepository.findByRole(RoleStatus.ADMIN);


            if (adminRoleOpt.isPresent()) {
                Role adminRole = adminRoleOpt.get();

                // Create user details
                UserDetail adminDetail = new UserDetail();
                adminDetail.setFullName("देहाती ADMIN");
                adminDetail.setGender(Gender.PREFER_NOT_TO_SAY);

                // Create admin User
                User adminUser = new User();
                adminUser.setEmail(adminEmail);
                adminUser.setPassword(bCryptPasswordEncoder.encode(adminPassword));
                adminUser.setRole(adminRole);
                adminUser.setUserDetail(adminDetail);

                // Save admin user
                userRepository.save(adminUser);

                log.info("Default admin user created successfully with email: {}" + adminEmail);


            } else {
                log.info("Admin role not found. Cannot create default admin user.");
            }
        }
    }


}
