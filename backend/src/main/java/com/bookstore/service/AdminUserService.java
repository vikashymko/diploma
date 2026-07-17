package com.bookstore.service;

import com.bookstore.dto.UserResponse;
import com.bookstore.entity.User;
import com.bookstore.mapper.UserMapper;
import com.bookstore.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminUserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public AdminUserService(UserRepository userRepository,
                            UserMapper userMapper) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }

    public List<UserResponse> getManagers() {
        return userRepository.findManagers()
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }

    private User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}