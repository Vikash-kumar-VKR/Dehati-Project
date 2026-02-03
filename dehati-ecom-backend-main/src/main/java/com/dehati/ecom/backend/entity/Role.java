package com.dehati.ecom.backend.entity;


import com.dehati.ecom.backend.enums.RoleStatus;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.List;

@Entity
@Table
public class Role{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY )
    @JsonIgnore
    private Long roleId;

    @Enumerated(EnumType.STRING)
    private RoleStatus role;



    @JsonIgnore
    @OneToMany(mappedBy = "role")
    private List<User> users;


    public Role(Long roleId, RoleStatus role, List<User> users) {
        this.roleId = roleId;
        this.role = role;
        this.users = users;
    }

    public Role() {
    }

    public Long getRoleId() {
        return roleId;
    }

    public void setRoleId(Long roleId) {
        this.roleId = roleId;
    }

    public RoleStatus getRole() {
        return role;
    }

    public void setRole(RoleStatus role) {
        this.role = role;
    }

    public List<User> getUsers() {
        return users;
    }

    public void setUsers(List<User> users) {
        this.users = users;
    }


    @Override
    public String toString() {
        return "Role{" +
                "roleId=" + roleId +
                ", role=" + role +
                ", users=" + users +
                '}';
    }


}
