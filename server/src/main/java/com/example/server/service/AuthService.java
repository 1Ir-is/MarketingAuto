package com.example.server.service;


import com.example.server.dto.AuthResponse;
import com.example.server.dto.RegisterRequest;
import com.example.server.model.User;

public interface AuthService {
    
    AuthResponse login(String email, String password);
    
    AuthResponse register(RegisterRequest request);
    
    void logout();
    
    User getCurrentUser();
    
    void forgotPassword(String email);
    
    void resetPassword(String token, String newPassword);
    
    void changePassword(String currentPassword, String newPassword);
    
    User updateProfile(User user);
} 