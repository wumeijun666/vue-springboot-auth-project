package com.example.auth.config;

import com.example.auth.entity.Permission;
import com.example.auth.entity.Role;
import com.example.auth.entity.RoleName;
import com.example.auth.entity.User;
import com.example.auth.repository.PermissionRepository;
import com.example.auth.repository.RoleRepository;
import com.example.auth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private RoleRepository roleRepository;
    
    @Autowired
    private PermissionRepository permissionRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        initializePermissions();
        initializeRoles();
        initializeDefaultUsers();
    }
    
    private void initializePermissions() {
        if (!permissionRepository.existsByName("USER_READ")) {
            Permission permission = new Permission("USER_READ", "Read users", "USER", "READ");
            permissionRepository.save(permission);
        }
        
        if (!permissionRepository.existsByName("USER_WRITE")) {
            Permission permission = new Permission("USER_WRITE", "Write users", "USER", "WRITE");
            permissionRepository.save(permission);
        }
        
        if (!permissionRepository.existsByName("USER_DELETE")) {
            Permission permission = new Permission("USER_DELETE", "Delete users", "USER", "DELETE");
            permissionRepository.save(permission);
        }
        
        if (!permissionRepository.existsByName("ADMIN_ALL")) {
            Permission permission = new Permission("ADMIN_ALL", "Admin all permissions", "ALL", "ALL");
            permissionRepository.save(permission);
        }
    }
    
    private void initializeRoles() {
        if (!roleRepository.existsByName(RoleName.ROLE_USER)) {
            Role role = new Role(RoleName.ROLE_USER, "Standard user role");
            Set<Permission> permissions = new HashSet<>();
            permissions.add(permissionRepository.findByName("USER_READ").orElseThrow());
            role.setPermissions(permissions);
            roleRepository.save(role);
        }
        
        if (!roleRepository.existsByName(RoleName.ROLE_MODERATOR)) {
            Role role = new Role(RoleName.ROLE_MODERATOR, "Moderator role");
            Set<Permission> permissions = new HashSet<>();
            permissions.add(permissionRepository.findByName("USER_READ").orElseThrow());
            permissions.add(permissionRepository.findByName("USER_WRITE").orElseThrow());
            role.setPermissions(permissions);
            roleRepository.save(role);
        }
        
        if (!roleRepository.existsByName(RoleName.ROLE_ADMIN)) {
            Role role = new Role(RoleName.ROLE_ADMIN, "Administrator role");
            Set<Permission> permissions = new HashSet<>();
            permissions.add(permissionRepository.findByName("USER_READ").orElseThrow());
            permissions.add(permissionRepository.findByName("USER_WRITE").orElseThrow());
            permissions.add(permissionRepository.findByName("USER_DELETE").orElseThrow());
            permissions.add(permissionRepository.findByName("ADMIN_ALL").orElseThrow());
            role.setPermissions(permissions);
            roleRepository.save(role);
        }
    }
    
    private void initializeDefaultUsers() {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User("admin", "admin@example.com", passwordEncoder.encode("admin123"));
            admin.setFirstName("Admin");
            admin.setLastName("User");
            
            Set<Role> roles = new HashSet<>();
            roles.add(roleRepository.findByName(RoleName.ROLE_ADMIN).orElseThrow());
            admin.setRoles(roles);
            
            userRepository.save(admin);
        }
        
        if (!userRepository.existsByUsername("user")) {
            User user = new User("user", "user@example.com", passwordEncoder.encode("user123"));
            user.setFirstName("Regular");
            user.setLastName("User");
            
            Set<Role> roles = new HashSet<>();
            roles.add(roleRepository.findByName(RoleName.ROLE_USER).orElseThrow());
            user.setRoles(roles);
            
            userRepository.save(user);
        }
    }
}