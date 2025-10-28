package com.ecommercegt.dto;

public class AuthResponse {
    private String token;
    private int rol;
    private String nombre;

    public AuthResponse(String token, int rol, String nombre) {
        this.token = token;
        this.rol = rol;
        this.nombre = nombre;
    }

    public String getToken() { return token; }
    public int getRol() { return rol; }
    public String getNombre() { return nombre; }
}
