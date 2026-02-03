package com.dehati.ecom.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class DehatiEcomBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(DehatiEcomBackendApplication.class, args);

    }


}
