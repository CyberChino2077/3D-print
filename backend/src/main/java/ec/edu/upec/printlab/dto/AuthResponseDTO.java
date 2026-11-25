package ec.edu.upec.printlab.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponseDTO {

    private String token;
    private String tokenType;
    private String username;
    private String rol;
    private long expiresInMs;
}
