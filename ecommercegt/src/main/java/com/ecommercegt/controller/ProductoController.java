package com.ecommercegt.controller;

import com.ecommercegt.entity.Producto;
import com.ecommercegt.entity.Usuario;
import com.ecommercegt.repository.ProductoRepository;
import com.ecommercegt.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/productos")
@CrossOrigin(origins = "*")
public class ProductoController {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @GetMapping
    public ResponseEntity<List<Producto>> getAll() {
        return ResponseEntity.ok(productoRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<?> crearProducto(@RequestBody Producto producto) {
        if (producto.getVendedor() == null || producto.getVendedor().getId_usuario() == null) {
            return ResponseEntity.badRequest().body("Debe indicar el id del vendedor");
        }

        Usuario vendedor = usuarioRepository.findById(producto.getVendedor().getId_usuario()).orElse(null);
        if (vendedor == null) {
            return ResponseEntity.badRequest().body("Vendedor no encontrado");
        }

        producto.setVendedor(vendedor);
        productoRepository.save(producto);
        return ResponseEntity.ok("Producto creado correctamente");
    }
}
