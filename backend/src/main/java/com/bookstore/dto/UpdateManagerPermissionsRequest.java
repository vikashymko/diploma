package com.bookstore.dto;

import com.bookstore.entity.ManagerPermission;
import java.util.Set;

public class UpdateManagerPermissionsRequest {
    private Set<ManagerPermission> permissions;

    public Set<ManagerPermission> getPermissions() {
        return permissions;
    }

    public void setPermissions(Set<ManagerPermission> permissions) {
        this.permissions = permissions;
    }
}