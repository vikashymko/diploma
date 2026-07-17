package com.bookstore.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterRequest {

    @NotBlank(message = "Імʼя не може бути порожнім")
    private String firstName;
    @NotBlank(message = "Прізвище не може бути порожнім")
    private String lastName;

    @Email(message = "Некоректний email")
    @NotBlank(message = "Email не може бути порожнім")
    private String email;

    @Size(min = 6, message = "Пароль має містити мінімум 6 символів")
    private String password;

    public String getEmail() { return email; }
    public String getPassword() { return password; }

    public void setEmail(String email) { this.email = email; }
    public void setPassword(String password) { this.password = password; }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
}