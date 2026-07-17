package com.bookstore.mapper;

import com.bookstore.dto.UserResponse;
import com.bookstore.entity.ManagerPermission;
import com.bookstore.entity.Role;
import com.bookstore.entity.User;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class UserMapper {

    public UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRoles()
                        .stream()
                        .map(Role::getName)
                        .toList(),
                user.getManagerPermissions()
                        .stream()
                        .map(ManagerPermission::name)
                        .collect(Collectors.toSet())
        );
    }
}