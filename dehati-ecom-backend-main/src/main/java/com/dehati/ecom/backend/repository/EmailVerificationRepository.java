package com.dehati.ecom.backend.repository;

import com.dehati.ecom.backend.entity.EmailVerification;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;

import java.util.logging.Logger;


@Repository
public interface EmailVerificationRepository extends JpaRepository<EmailVerification, String> {


    Logger LOGGER = Logger.getLogger(EmailVerificationRepository.class.getName());

    EmailVerification findByEmail(String email);

    boolean existsByEmail(String email);

    @Modifying
    @Transactional
    @Query("DELETE FROM EmailVerification e WHERE e.createTime < :cutoffTime")
    int deleteOldEmailVerifications(@Param("cutoffTime") LocalDateTime cutoffTime);


    @Modifying
    @Transactional
    default void deleteOldEmailsThatExceedFifteenMinutes() {
        // Calculate cutoff time (current time - 15 minutes)
        LocalDateTime cutoffTime = LocalDateTime.now().minusMinutes(15);
        int deletedCount = deleteOldEmailVerifications(cutoffTime);
        LOGGER.info("Deleted " + deletedCount + " expired email verifications");
    }


}
