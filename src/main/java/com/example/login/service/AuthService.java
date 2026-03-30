package com.example.login.service;

import com.example.login.dto.LoginRequest;
import com.example.login.dto.LoginResponse;
import com.example.login.model.User;
import com.example.login.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository repo;

    // ✅ NUEVO MÉTODO (IMPORTANTE)
    public User findByUsername(String username) {
        return repo.findByUsername(username);
    }

    // LOGIN
    public LoginResponse login(LoginRequest req) {

        if (req == null || req.getUsername() == null || req.getPassword() == null) {
            return new LoginResponse("Datos incompletos");
        }

        User user = repo.findByUsername(req.getUsername());

        if (user == null || !user.getPassword().equals(req.getPassword())) {
            return new LoginResponse("Credenciales incorrectas");
        }

        return new LoginResponse("Login exitoso");
    }

    // REGISTER
    public void register(User user) {

        // Validar null
        if (user == null) {
            throw new RuntimeException("Usuario no puede ser null");
        }

        // Validar campos vacíos
        if (user.getUsername() == null || user.getUsername().isEmpty()) {
            throw new RuntimeException("Username vacío");
        }

        if (user.getPassword() == null || user.getPassword().isEmpty()) {
            throw new RuntimeException("Password vacío");
        }

        // Validar edad
        if (user.getEdad() <= 0 || user.getEdad() > 120) {
            throw new RuntimeException("Edad inválida");
        }

        // Guardar usuario
        repo.save(user);
    }
}