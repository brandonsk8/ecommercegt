package com.ecommercegt.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SecurityException;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.MalformedJwtException;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

    // ✅ Generamos una clave segura compatible con HS256
    private static final String SECRET_KEY_BASE64 = "RWNNb21tZXJjZUdUX1NlY3JldEtleV8yMDI1X0NsYXZlU2VndXJhISE=";

    // ✅ Convertimos el string Base64 a una clave válida
    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(java.util.Base64.getDecoder().decode(SECRET_KEY_BASE64));
    }

    // ✅ Generar token
    public String generateToken(String correo) {
        return Jwts.builder()
                .setSubject(correo)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + 86400000)) // 24 horas
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    // ✅ Extraer usuario (correo) del token
    public String extractUsername(String token) {
        return getClaims(token).getSubject();
    }

    // ✅ Validar token (vigencia y firma)
    public boolean isTokenValid(String token) {
        try {
            Claims claims = getClaims(token);
            return claims.getExpiration().after(new Date());
        } catch (ExpiredJwtException | MalformedJwtException | SecurityException e) {
            return false;
        } catch (Exception e) {
            return false;
        }
    }

    // ✅ Obtener Claims desde el token
    private Claims getClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}
