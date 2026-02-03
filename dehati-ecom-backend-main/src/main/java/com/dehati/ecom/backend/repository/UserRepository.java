package com.dehati.ecom.backend.repository;

import com.dehati.ecom.backend.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;


@Repository
public interface UserRepository extends JpaRepository<User, String> {

    boolean existsByEmail(String email);

    Optional<User> findByEmail(String email);


    // Search by Email Or FullName
    @Query("SELECT u FROM User u JOIN u.userDetail ud " +
            "WHERE LOWER(u.email) LIKE LOWER(CONCAT('%', :query, '%')) " +
            "OR LOWER(ud.fullName) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<User> searchByEmailOrName(@Param("query") String query, Pageable pageable);

    // Total count of users
    long count();


}
