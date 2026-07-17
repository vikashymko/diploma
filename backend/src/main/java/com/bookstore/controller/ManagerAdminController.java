package com.bookstore.controller;

import com.bookstore.dto.CreateManagerRequest;
import com.bookstore.dto.UserResponse;
import com.bookstore.entity.ManagerPermission;
import com.bookstore.entity.User;
import com.bookstore.service.ManagerService;
import org.springframework.web.bind.annotation.*;

import java.util.Set;

@RestController
@RequestMapping("/api/admin/managers")
public class ManagerAdminController {

    private final ManagerService managerService;

    public ManagerAdminController(ManagerService managerService) {
        this.managerService = managerService;
    }

    @PostMapping
    public UserResponse createManager(@RequestBody CreateManagerRequest request) {
        return managerService.createManager(request);
    }

    @PutMapping("/{id}")
    public UserResponse updateManager(@PathVariable Long id,
                                      @RequestBody User updatedManager) {
        return managerService.updateManager(id, updatedManager);
    }

    @PutMapping("/{id}/permissions")
    public UserResponse updatePermissions(@PathVariable Long id,
                                          @RequestBody Set<ManagerPermission> permissions) {
        return managerService.updatePermissions(id, permissions);
    }

    @DeleteMapping("/{id}")
    public void deleteManager(@PathVariable Long id) {
        managerService.deleteManager(id);
    }
}