package ec.edu.upec.printlab.service;

import ec.edu.upec.printlab.config.JwtService;
import ec.edu.upec.printlab.dto.AuthResponseDTO;
import ec.edu.upec.printlab.dto.LoginRequestDTO;
import ec.edu.upec.printlab.model.Usuario;
import ec.edu.upec.printlab.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponseDTO login(LoginRequestDTO request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );

        Usuario usuario = usuarioRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado: " + request.getUsername()));

        String token = jwtService.generateToken(usuario);

        return AuthResponseDTO.builder()
                .token(token)
                .tokenType("Bearer")
                .username(usuario.getUsername())
                .rol(usuario.getRol().name())
                .expiresInMs(86400000L) // 24 horas
                .build();
    }
}
