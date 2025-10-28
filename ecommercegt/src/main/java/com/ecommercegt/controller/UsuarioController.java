package com.ecommercegt.controller;

import com.ecommercegt.entity.Rol;
import com.ecommercegt.entity.Usuario;
import com.ecommercegt.repository.UsuarioRepository;
import com.ecommercegt.service.RolService;
import com.ecommercegt.service.UsuarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin(origins = "*") // permite conexión desde Netlify o cualquier frontend
public class UsuarioController {

    private final UsuarioService usuarioService;
    private final RolService rolService;
    private final UsuarioRepository usuarioRepository;

    public UsuarioController(UsuarioService usuarioService, RolService rolService, UsuarioRepository usuarioRepository) {
        this.usuarioService = usuarioService;
        this.rolService = rolService;
        this.usuarioRepository = usuarioRepository;
    }

    // 🔹 Listar todos los usuarios
    @GetMapping
    public List<Usuario> listarUsuarios() {
        return usuarioService.listarTodos();
    }

    // 🔹 Registrar usuario nuevo
    @PostMapping("/register")
    public ResponseEntity<?> registrarUsuario(@RequestBody Usuario usuario) {
        try {
            // Verificar correo duplicado
            Optional<Usuario> existente = usuarioRepository.findByCorreo(usuario.getCorreo());
            if (existente.isPresent()) {
                return ResponseEntity.badRequest().body("El correo ya está registrado");
            }

            // Buscar rol "comun" (debe existir en la tabla rol)
            Rol rolComun = rolService.obtenerPorNombre("comun");
            if (rolComun == null) {
                return ResponseEntity.internalServerError()
                        .body("Error: no existe el rol 'comun' en la base de datos.");
            }

            // Asignar rol y guardar usuario
            usuario.setRol(rolComun);
            usuario.setEstado(true);
            Usuario nuevo = usuarioService.guardar(usuario);

            return ResponseEntity.status(201).body(nuevo);

        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error al registrar el usuario: " + e.getMessage());
        }
    }
}
