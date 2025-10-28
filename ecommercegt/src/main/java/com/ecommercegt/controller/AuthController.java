package com.ecommercegt.controller;

import com.ecommercegt.config.JwtUtil;
import com.ecommercegt.dto.AuthResponse;
import com.ecommercegt.entity.Rol;
import com.ecommercegt.entity.Usuario;
import com.ecommercegt.repository.UsuarioRepository;
import com.ecommercegt.service.UsuarioService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://sporlular-constructively-granville.ngrok-free.dev",
    "https://*.netlify.app"
})
public class AuthController {

    private final UsuarioService usuarioService;
    private final UsuarioRepository usuarioRepository;
    private final JwtUtil jwtUtil;

    public AuthController(UsuarioService usuarioService, UsuarioRepository usuarioRepository, JwtUtil jwtUtil) {
        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping("/")
    public String home() {
        return "Servidor E-Commerce GT en línea";
    }

    //  LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> datos) {
        String correo = datos.get("correo");
        String contrasena = datos.get("contrasena");

        Usuario usuario = usuarioService.login(correo, contrasena);

        if (usuario == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(" Credenciales inválidas");
        }

        // Generar token JWT
        String token = jwtUtil.generateToken(usuario.getCorreo());

        // Enviar respuesta limpia al frontend
        AuthResponse response = new AuthResponse(
                token,
                usuario.getRol().getId_rol().intValue(),
                usuario.getNombre()
        );

        return ResponseEntity.ok(response);
    }

    //  REGISTRO
    @PostMapping("/register")
    public String register(@RequestBody Map<String, String> datos) {
        String nombre = datos.get("nombre");
        String correo = datos.get("correo");
        String contrasena = datos.get("contrasena");

        if (usuarioRepository.findByCorreo(correo).isPresent()) {
            return "El correo ya está registrado";
        }

        Rol rolComun = new Rol();
        rolComun.setId_rol(1L); // Rol común

        Usuario nuevo = new Usuario();
        nuevo.setNombre(nombre);
        nuevo.setCorreo(correo);
        nuevo.setContrasena(contrasena);
        nuevo.setRol(rolComun);
        nuevo.setEstado(true);

        usuarioRepository.save(nuevo);
        return " Usuario registrado correctamente";
    }
}
