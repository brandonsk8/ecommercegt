package com.ecommercegt.service;

import com.ecommercegt.entity.Rol;
import com.ecommercegt.repository.RolRepository;
import org.springframework.stereotype.Service;

@Service
public class RolService {

    private final RolRepository rolRepository;

    public RolService(RolRepository rolRepository) {
        this.rolRepository = rolRepository;
    }

    public Rol obtenerPorNombre(String nombre) {
        return rolRepository.findByNombre(nombre).orElse(null);
    }
}
