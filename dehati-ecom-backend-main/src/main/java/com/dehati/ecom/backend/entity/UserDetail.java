package com.dehati.ecom.backend.entity;

import com.dehati.ecom.backend.enums.Gender;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table
public class UserDetail {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @JsonIgnore
    private String userDetailId;


    private String fullName;

    @Enumerated(EnumType.STRING)
    private Gender gender = Gender.PREFER_NOT_TO_SAY;


    private String profilePhotoPath;

    // Contact Information
    private String city;
    private String block;
    private String district;
    private String state;
    private String zipCode;

    @Lob
    @Column(length = 20971520)
    private String address;

    private String phoneNumber;

    private String otp;

    @CreationTimestamp
    @Column(updatable = false, nullable = false)
    private LocalDateTime createTime;

    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updateTime;


    public UserDetail(String userDetailId, String fullName, Gender gender, String profilePhotoPath, String city, String block, String district, String state, String zipCode, String address, String phoneNumber, String otp, LocalDateTime createTime, LocalDateTime updateTime) {
        this.userDetailId = userDetailId;
        this.fullName = fullName;
        this.gender = gender;
        this.profilePhotoPath = profilePhotoPath;
        this.city = city;
        this.block = block;
        this.district = district;
        this.state = state;
        this.zipCode = zipCode;
        this.address = address;
        this.phoneNumber = phoneNumber;
        this.otp = otp;
        this.createTime = createTime;
        this.updateTime = updateTime;
    }

    public UserDetail() {
    }

    public String getUserDetailId() {
        return userDetailId;
    }

    public void setUserDetailId(String userDetailId) {
        this.userDetailId = userDetailId;
    }


    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public Gender getGender() {
        return gender;
    }

    public void setGender(Gender gender) {
        this.gender = gender;
    }

    public String getProfilePhotoPath() {
        return profilePhotoPath;
    }

    public void setProfilePhotoPath(String profilePhotoPath) {
        this.profilePhotoPath = profilePhotoPath;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getBlock() {
        return block;
    }

    public void setBlock(String block) {
        this.block = block;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getZipCode() {
        return zipCode;
    }

    public void setZipCode(String zipCode) {
        this.zipCode = zipCode;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public LocalDateTime getUpdateTime() {
        return updateTime;
    }

    public void setUpdateTime(LocalDateTime updateTime) {
        this.updateTime = updateTime;
    }

    @Override
    public String toString() {
        return "UserDetail{" +
                "userDetailId='" + userDetailId + '\'' +
                ", fullName='" + fullName + '\'' +
                ", gender=" + gender +
                ", profilePhotoPath='" + profilePhotoPath + '\'' +
                ", city='" + city + '\'' +
                ", block='" + block + '\'' +
                ", district='" + district + '\'' +
                ", state='" + state + '\'' +
                ", zipCode='" + zipCode + '\'' +
                ", address='" + address + '\'' +
                ", phoneNumber='" + phoneNumber + '\'' +
                ", createTime=" + createTime +
                ", updateTime=" + updateTime +
                '}';
    }

    public String getOtp() {
        return otp;
    }

    public void setOtp(String otp) {
        this.otp = otp;
    }
}
