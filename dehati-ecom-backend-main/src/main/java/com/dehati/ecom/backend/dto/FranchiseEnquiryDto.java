package com.dehati.ecom.backend.dto;

public class FranchiseEnquiryDto {
    // Personal Details
    private String name;
    private String address;
    private String contactNumber;
    private String email;

    // Background Details
    private String education;
    private String skills;
    private String currentProfession;
    private String hobbies;

    // Property Details
    private String propertyType;
    private String size;
    private String location;
    private String neighborhoodBrands;

    // Other Details
    private String helperName;
    private String prevExpSimilar;
    private String prevExpFranchising;
    private String references;

    public FranchiseEnquiryDto() {
    }

    public FranchiseEnquiryDto(String name, String address, String contactNumber, String email, String education, String skills, String currentProfession, String hobbies, String propertyType, String size, String location, String neighborhoodBrands, String helperName, String prevExpSimilar, String prevExpFranchising, String references) {
        this.name = name;
        this.address = address;
        this.contactNumber = contactNumber;
        this.email = email;
        this.education = education;
        this.skills = skills;
        this.currentProfession = currentProfession;
        this.hobbies = hobbies;
        this.propertyType = propertyType;
        this.size = size;
        this.location = location;
        this.neighborhoodBrands = neighborhoodBrands;
        this.helperName = helperName;
        this.prevExpSimilar = prevExpSimilar;
        this.prevExpFranchising = prevExpFranchising;
        this.references = references;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getEducation() {
        return education;
    }

    public void setEducation(String education) {
        this.education = education;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public String getCurrentProfession() {
        return currentProfession;
    }

    public void setCurrentProfession(String currentProfession) {
        this.currentProfession = currentProfession;
    }

    public String getHobbies() {
        return hobbies;
    }

    public void setHobbies(String hobbies) {
        this.hobbies = hobbies;
    }

    public String getPropertyType() {
        return propertyType;
    }

    public void setPropertyType(String propertyType) {
        this.propertyType = propertyType;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getNeighborhoodBrands() {
        return neighborhoodBrands;
    }

    public void setNeighborhoodBrands(String neighborhoodBrands) {
        this.neighborhoodBrands = neighborhoodBrands;
    }

    public String getHelperName() {
        return helperName;
    }

    public void setHelperName(String helperName) {
        this.helperName = helperName;
    }

    public String getPrevExpSimilar() {
        return prevExpSimilar;
    }

    public void setPrevExpSimilar(String prevExpSimilar) {
        this.prevExpSimilar = prevExpSimilar;
    }

    public String getPrevExpFranchising() {
        return prevExpFranchising;
    }

    public void setPrevExpFranchising(String prevExpFranchising) {
        this.prevExpFranchising = prevExpFranchising;
    }

    public String getReferences() {
        return references;
    }

    public void setReferences(String references) {
        this.references = references;
    }
}
