package com.bookstore.dto;

import java.util.List;
import java.util.Set;

public class UserResponse {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private List<String> roles;
    private Set<String> permissions;

    public UserResponse(Long id,
                        String firstName,
                        String lastName,
                        String email,
                        List<String> roles,
                        Set<String> permissions) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.roles = roles;
        this.permissions = permissions;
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

    public Set<String> getPermissions() {
        return permissions;
    }
}