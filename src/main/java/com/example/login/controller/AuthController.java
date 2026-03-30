package com.example.login.controller;

import com.example.login.dto.LoginRequest;
import com.example.login.dto.LoginResponse;
import com.example.login.model.User;
import com.example.login.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private AuthService service;

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return service.login(request);
    }

    @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {

        // ✅ VALIDAR SI YA EXISTE
        if (service.findByUsername(user.getUsername()) != null) {
            return Map.of("message", "Usuario ya existe");
        }

        service.register(user);
        return Map.of("message", "Usuario registrado");
    }
}