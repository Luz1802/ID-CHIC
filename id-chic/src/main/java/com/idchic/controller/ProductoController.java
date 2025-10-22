package com.idchic.controller;

import com.idchic.model.Producto;
import com.idchic.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import javax.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {
    @Autowired
    private ProductoRepository repo;

    @GetMapping
    public List<Producto> getProductos() {
        return repo.findAll();
    }

    @PutMapping("/{id}/stock")
    public void actualizarStock(@PathVariable String id, @RequestBody int nuevoStock, HttpSession session) {
        String rol = (String) session.getAttribute("rol");
        if (rol == null || !rol.equals("ADMIN")) {
            throw new RuntimeException("No autorizado");
        }
        repo.updateStock(id, nuevoStock);
    }
}
