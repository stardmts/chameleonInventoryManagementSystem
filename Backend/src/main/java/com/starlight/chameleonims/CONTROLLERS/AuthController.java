package com.starlight.chameleonims.CONTROLLERS;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.starlight.chameleonims.DTOS.SignInDTO;
import com.starlight.chameleonims.REPOSITORIES.UserRepository;
import com.starlight.chameleonims.SECURITY.JwtUtils;
import com.starlight.chameleonims.SERVICES.AuthService;
import com.starlight.chameleonims.User;

@RestController
@RequestMapping("/api/Auth")
public class AuthController {
    
    private final AuthService authService;

    private final JwtUtils jwtUtils;

    private final UserRepository userRepository;

    public AuthController(AuthService authService, JwtUtils jwtUtils, UserRepository userRepository) {
        this.authService = authService;
        this.jwtUtils = jwtUtils;
        this.userRepository = userRepository;
    }

    @PostMapping("/SignIn")
    public ResponseEntity<?> signIn(@RequestBody SignInDTO signInDTO) {

        try {

            Authentication authentication = authService.authenticate(signInDTO.getUserEmail(), signInDTO.getUserPassword());

            SecurityContextHolder.getContext().setAuthentication(authentication);

            String jwtToken = jwtUtils.generateJwtToken(authentication);

            ResponseCookie jwtCookie = ResponseCookie.from("AUTH_TOKEN", jwtToken)
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(86400)
                .sameSite("Lax")
                .build();

            return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, jwtCookie.toString()).body("Authentication successful");

        } catch (Exception e) {
            return ResponseEntity.status(401).body("Authentication failed: " + e.getMessage());
        }

    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        if (authentication == null) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

         User user = userRepository.findByUserEmail(authentication.getName()).orElse(null);

        return ResponseEntity.ok(user.getUserId());
    }

    @PostMapping("/SignOut")
    public ResponseEntity<?> signOut() {
        ResponseCookie cleanCookie = ResponseCookie.from("AUTH_TOKEN", "")
            .httpOnly(true)
            .secure(false)
            .path("/")
            .maxAge(0)
            .sameSite("Lax")
            .build();

        SecurityContextHolder.clearContext();

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cleanCookie.toString())
            .body("Signed out successfully");
    }

}
