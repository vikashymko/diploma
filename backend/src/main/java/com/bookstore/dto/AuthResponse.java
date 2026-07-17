package com.bookstore.dto;

import java.util.List;

public class AuthResponse {

    private String token;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private List<String> roles;
    private List<String> managerPermissions;

    public AuthResponse(
            String token,
            Long userId,
            String firstName,
            String lastName,
            String email,
            List<String> roles,
            List<String> managerPermissions
    ) {
        this.token = token;
        this.userId = userId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.roles = roles;
        this.managerPermissions = managerPermissions;
    }

    public String getToken() {
        return token;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getEmail() {
        return email;
    }

    public List<String> getRoles() {
        return roles;
    }

    public List<String> getManagerPermissions() {
        return managerPermissions;
    }
}