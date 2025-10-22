package com.idchic.repository;

import com.idchic.model.Producto;
import org.springframework.stereotype.Repository;

import javax.annotation.PostConstruct;
import java.util.*;

@Repository
public class ProductoRepository {

    private final Map<String, Producto> productos = new HashMap<>();

    @PostConstruct
    public void init() {
        // ------------------- PORTA CARNETS -------------------
        productos.put("P001", new Producto("P001", "Porta Carnet Enfermera", 20000, 10, "/images/Carnets/PC1.jpg"));
        productos.put("P002", new Producto("P002", "Porta Carnet Odontología", 20000, 12, "/images/Carnets/PC2.jpg"));
        productos.put("P003", new Producto("P003", "Porta Carnet Mariposas", 20000, 8, "/images/Carnets/PC3.jpg"));
        productos.put("P004", new Producto("P004", "Porta Carnet Van Gogh", 20000, 14, "/images/Carnets/PC4.jpg"));
        productos.put("P005", new Producto("P005", "Porta Carnet Brillos", 20000, 9, "/images/Carnets/PC5.jpg"));
        productos.put("P006", new Producto("P006", "Porta Carnet Rick & Morty", 20000, 7, "/images/Carnets/PC6.jpg"));
        productos.put("P007", new Producto("P007", "Porta Carnet Marvel", 20000, 11, "/images/Carnets/PC7.jpg"));
        productos.put("P008", new Producto("P008", "Porta Carnet Monsters Inc", 20000, 10, "/images/Carnets/PC8.jpg"));
        productos.put("P009", new Producto("P009", "Porta Carnet Nightmare", 20000, 13, "/images/Carnets/PC9.jpg"));
        productos.put("P010", new Producto("P010", "Porta Carnet Minnie Mouse", 20000, 6, "/images/Carnets/PC10.jpg"));

        // ------------------- CINTAS (LANYARDS) -------------------
        productos.put("L001", new Producto("L001", "Lanyard Área de Salud", 10000, 15, "/images/Cintas/1.jpg"));
        productos.put("L002", new Producto("L002", "Lanyard Huellitas", 10000, 20, "/images/Cintas/2.jpg"));
        productos.put("L003", new Producto("L003", "Lanyard Perritos", 10000, 18, "/images/Cintas/3.jpg"));
        productos.put("L004", new Producto("L004", "Lanyard Flores", 10000, 16, "/images/Cintas/4.jpg"));
        productos.put("L005", new Producto("L005", "Lanyard Enfermería", 10000, 22, "/images/Cintas/5.jpg"));
        productos.put("L006", new Producto("L006", "Lanyard Stitch", 10000, 14, "/images/Cintas/6.jpg"));
        productos.put("L007", new Producto("L007", "Lanyard Capibara", 10000, 19, "/images/Cintas/7.jpg"));
        productos.put("L008", new Producto("L008", "Lanyard Dinosaurios", 10000, 10, "/images/Cintas/8.jpg"));
        productos.put("L009", new Producto("L009", "Lanyard Disney", 10000, 17, "/images/Cintas/9.jpg"));
        productos.put("L010", new Producto("L010", "Lanyard Harry Potter", 10000, 12, "/images/Cintas/10.jpg"));

        // ------------------- PINES -------------------
        productos.put("PI001", new Producto("PI001", "Pin Cámaras", 5000, 25, "/images/Pines/1.jpg"));
        productos.put("PI002", new Producto("PI002", "Pin Odontología", 5000, 22, "/images/Pines/2.jpg"));
        productos.put("PI003", new Producto("PI003", "Pin Perritos", 5000, 18, "/images/Pines/3.jpg"));
        productos.put("PI004", new Producto("PI004", "Pin Estetoscopio", 5000, 20, "/images/Pines/4.jpg"));
        productos.put("PI005", new Producto("PI005", "Pin LGBT+", 5000, 16, "/images/Pines/5.jpg"));
        productos.put("PI006", new Producto("PI006", "Pin El Principito", 5000, 14, "/images/Pines/6.jpg"));
        productos.put("PI007", new Producto("PI007", "Pin Harry Potter", 5000, 19, "/images/Pines/7.jpg"));
        productos.put("PI008", new Producto("PI008", "Pin Cars", 5000, 15, "/images/Pines/8.jpg"));
        productos.put("PI009", new Producto("PI009", "Pin Stitch", 5000, 21, "/images/Pines/9.jpg"));
        productos.put("PI010", new Producto("PI010", "Pin Marvel", 5000, 12, "/images/Pines/10.jpg"));
    }

    public List<Producto> findAll() {
        return new ArrayList<>(productos.values());
    }

    public Producto findById(String id) {
        return productos.get(id);
    }

    public synchronized void updateStock(String id, int nuevoStock) {
        Producto p = productos.get(id);
        if (p != null) {
            p.setStock(nuevoStock);
        }
    }
}
