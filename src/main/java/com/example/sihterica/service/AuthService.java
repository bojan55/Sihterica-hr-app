package com.example.sihterica.service;

import com.example.sihterica.dto_request.LoginRequestDTO;
import com.example.sihterica.dto_response.LoginResponseDTO;
import com.example.sihterica.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public LoginResponseDTO login(LoginRequestDTO requestDTO) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        requestDTO.getUsername(),
                        requestDTO.getPassword()
                )
        );
        String token = jwtService.generateToken(requestDTO.getUsername());
        return new LoginResponseDTO(token);
    }
}
