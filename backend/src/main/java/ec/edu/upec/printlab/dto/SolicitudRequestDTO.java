package ec.edu.upec.printlab.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SolicitudRequestDTO {

    @NotBlank(message = "El nombre del cliente es obligatorio")
    @Size(min = 2, max = 120, message = "El nombre debe tener entre 2 y 120 caracteres")
    private String clienteNombre;

    @NotBlank(message = "El teléfono o WhatsApp de contacto es obligatorio")
    private String clienteTelefono;

    @Email(message = "El formato de correo no es válido")
    private String clienteEmail;

    private String clienteNotas;

    @NotBlank(message = "El producto solicitado es obligatorio")
    private String productoNombre;

    @NotBlank(message = "El material es obligatorio")
    private String material;

    @NotBlank(message = "El color es obligatorio")
    private String color;

    @NotNull(message = "La cantidad es obligatoria")
    @Min(value = 1, message = "La cantidad mínima es 1")
    @Max(value = 500, message = "La cantidad máxima es 500")
    private Integer cantidad;

    @NotBlank(message = "El precio total estimado es obligatorio")
    private String precioTotal;
}
