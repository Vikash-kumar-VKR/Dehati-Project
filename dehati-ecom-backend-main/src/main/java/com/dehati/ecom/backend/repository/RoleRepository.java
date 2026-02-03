package com.dehati.ecom.backend.repository;

import com.dehati.ecom.backend.entity.Role;
import com.dehati.ecom.backend.enums.RoleStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;


@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {


    Optional<Role> findByRole(RoleStatus role);
}
