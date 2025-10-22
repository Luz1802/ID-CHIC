package com.idchic.repository;

import com.idchic.model.Usuario;
import org.springframework.stereotype.Repository;
import javax.annotation.PostConstruct;
import java.util.*;

@Repository
public class UsuarioRepository {
    private final Map<String, Usuario> usuarios = new HashMap<>();

    @PostConstruct
    public void init() {
        // Usuario cliente
        usuarios.put("cliente@idchic.com", new Usuario("cliente@idchic.com", "cliente123", "CLIENTE"));
        // Usuario administrador
        usuarios.put("admin@idchic.com", new Usuario("admin@idchic.com", "admin123", "ADMIN"));
    }

    public Usuario findByEmail(String email) {
        return usuarios.get(email);
    }
}

