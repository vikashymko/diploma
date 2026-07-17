package com.bookstore.service;

import com.bookstore.dto.CreateManagerRequest;
import com.bookstore.dto.UserResponse;
import com.bookstore.entity.ManagerPermission;
import com.bookstore.entity.Role;
import com.bookstore.entity.User;
import com.bookstore.mapper.UserMapper;
import com.bookstore.repository.RoleRepository;
import com.bookstore.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
public class ManagerService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    public ManagerService(UserRepository userRepository,
                          RoleRepository roleRepository,
                          PasswordEncoder passwordEncoder,
                          UserMapper userMapper) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.userMapper = userMapper;
    }

    public UserResponse createManager(CreateManagerRequest request) {
        Role managerRole = roleRepository.findByName("MANAGER")
                .orElseThrow(() -> new RuntimeException("MANAGER role not found"));

        User manager = new User();
        manager.setFirstName(request.getFirstName());
        manager.setLastName(request.getLastName());
        manager.setEmail(request.getEmail());
        manager.setPassword(passwordEncoder.encode(request.getPassword()));
        manager.setRoles(Set.of(managerRole));

        return userMapper.toResponse(userRepository.save(manager));
    }

    public UserResponse updateManager(Long id, User updatedManager) {
        User manager = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Manager not found"));

        manager.setFirstName(updatedManager.getFirstName());
        manager.setLastName(updatedManager.getLastName());
        manager.setEmail(updatedManager.getEmail());

        if (updatedManager.getPassword() != null
                && !updatedManager.getPassword().isBlank()) {
            manager.setPassword(passwordEncoder.encode(updatedManager.getPassword()));
        }

        return userMapper.toResponse(userRepository.save(manager));
    }

    public UserResponse updatePermissions(Long id, Set<ManagerPermission> permissions) {
        User manager = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Manager not found"));

        manager.setManagerPermissions(permissions);

        return userMapper.toResponse(userRepository.save(manager));
    }

    public void deleteManager(Long id) {
        userRepository.deleteById(id);
    }
}