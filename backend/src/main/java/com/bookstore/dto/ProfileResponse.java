package com.bookstore.dto;

import java.util.List;

public class ProfileResponse {

    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private List<String> roles;

    public ProfileResponse(
            Long id,
            String firstName,
            String lastName,
            String email,
            List<String> roles
    ) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.roles = roles;
    }

    public Long getId() {
        return id;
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
}