package com.idchic.controller;

import com.idchic.model.Usuario;
import com.idchic.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    private UsuarioRepository usuarioRepo;

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> body, HttpSession session) {
        String email = body.get("email");
        String password = body.get("password");
        Usuario user = usuarioRepo.findByEmail(email);
        Map<String, String> resp = new HashMap<>();
        if (user != null && user.getPassword().equals(password)) {
            session.setAttribute("rol", user.getRol());
            session.setAttribute("email", user.getEmail());
            resp.put("status", "ok");
            resp.put("rol", user.getRol());
            resp.put("email", user.getEmail());
        } else {
            resp.put("status", "error");
        }
        return resp;
    }

    @PostMapping("/logout")
    public void logout(HttpSession session) {
        session.invalidate();
    }

    @GetMapping("/me")
    public Map<String, String> me(HttpSession session) {
        Map<String, String> resp = new HashMap<>();
        String rol = (String) session.getAttribute("rol");
        String email = (String) session.getAttribute("email");
        if (rol != null) {
            resp.put("rol", rol);
            resp.put("email", email);
        }
        return resp;
    }
}

