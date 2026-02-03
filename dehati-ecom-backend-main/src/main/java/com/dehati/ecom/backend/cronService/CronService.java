package com.dehati.ecom.backend.cronService;

import com.dehati.ecom.backend.repository.EmailVerificationRepository;
import lombok.extern.log4j.Log4j2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@EnableScheduling
@Log4j2
public class CronService {

    @Autowired
    private EmailVerificationRepository emailVerificationRepository;

    // Every 16 minutes delete email that exceed 15 minutes
    @Scheduled(cron = "0 */16 * * * *")
    public void deleteOldEmail() {
        log.info("CronService :: deleteOldEmail :: start");
        emailVerificationRepository.deleteOldEmailsThatExceedFifteenMinutes();
        log.info("CronService :: deleteOldEmail :: end");
    }

}

