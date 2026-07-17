package com.bookstore.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        .requestMatchers("/api/auth/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/books/**").permitAll()

                        .requestMatchers(HttpMethod.POST, "/api/books/*/reviews")
                        .hasRole("CUSTOMER")
                        .requestMatchers(HttpMethod.DELETE, "/api/books/*/reviews/**")
                        .hasAnyRole("CUSTOMER", "ADMIN", "MANAGER")

                        .requestMatchers(HttpMethod.POST, "/api/books/**")
                        .hasAnyAuthority("ROLE_ADMIN", "BOOK_CREATE")
                        .requestMatchers(HttpMethod.PUT, "/api/books/**")
                        .hasAnyAuthority("ROLE_ADMIN", "BOOK_UPDATE")
                        .requestMatchers(HttpMethod.DELETE, "/api/books/**")
                        .hasAnyAuthority("ROLE_ADMIN", "BOOK_DELETE")

                        .requestMatchers("/uploads/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/admin/uploads/**").hasAnyAuthority(
                                "ROLE_ADMIN",
                                        "BOOK_CREATE",
                                        "BOOK_UPDATE",
                                        "AUTHOR_CREATE",
                                        "AUTHOR_UPDATE"
                                )

                        .requestMatchers(HttpMethod.GET, "/api/authors/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/authors/**")
                        .hasAnyAuthority("ROLE_ADMIN", "AUTHOR_CREATE")
                        .requestMatchers(HttpMethod.PUT, "/api/authors/**")
                        .hasAnyAuthority("ROLE_ADMIN", "AUTHOR_UPDATE")
                        .requestMatchers(HttpMethod.DELETE, "/api/authors/**")
                        .hasAnyAuthority("ROLE_ADMIN", "AUTHOR_DELETE")

                        .requestMatchers(HttpMethod.GET, "/api/categories/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/categories/**")
                        .hasAnyAuthority("ROLE_ADMIN", "CATEGORY_CREATE")
                        .requestMatchers(HttpMethod.PUT, "/api/categories/**")
                        .hasAnyAuthority("ROLE_ADMIN", "CATEGORY_UPDATE")
                        .requestMatchers(HttpMethod.DELETE, "/api/categories/**")
                        .hasAnyAuthority("ROLE_ADMIN", "CATEGORY_DELETE")

                        .requestMatchers("/api/admin/**")
                        .hasRole("ADMIN")
                        .requestMatchers("/api/manager/**")
                        .hasAnyRole("ADMIN", "MANAGER")
                        .requestMatchers("/api/customer/profile", "/api/customer/profile/**")
                        .hasAnyRole("CUSTOMER", "ADMIN", "MANAGER")
                        .requestMatchers("/api/customer/**")
                        .hasRole("CUSTOMER")

                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of("http://localhost:5173"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setExposedHeaders(List.of("Authorization"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
