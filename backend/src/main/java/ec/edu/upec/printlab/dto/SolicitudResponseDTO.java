package ec.edu.upec.printlab.dto;

import ec.edu.upec.printlab.model.SolicitudPedido;
import lombok.*;

import java.io.Serializable;
import java.time.format.DateTimeFormatter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SolicitudResponseDTO implements Serializable {

    private Long id;
    private String folio;
    private String fecha;
    private String clienteNombre;
    private String clienteTelefono;
    private String clienteEmail;
    private String clienteNotas;
    private String productoNombre;
    private String material;
    private String color;
    private Integer cantidad;
    private String precioTotal;
    private String estado;

    public static SolicitudResponseDTO fromEntity(SolicitudPedido s) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
        String formattedDate = s.getCreadoEn() != null ? s.getCreadoEn().format(formatter) : "";

        return SolicitudResponseDTO.builder()
                .id(s.getId())
                .folio(s.getFolio())
                .fecha(formattedDate)
                .clienteNombre(s.getClienteNombre())
                .clienteTelefono(s.getClienteTelefono())
                .clienteEmail(s.getClienteEmail())
                .clienteNotas(s.getClienteNotas())
                .productoNombre(s.getProductoNombre())
                .material(s.getMaterial())
                .color(s.getColor())
                .cantidad(s.getCantidad())
                .precioTotal(s.getPrecioTotal())
                .estado(s.getEstado())
                .build();
    }
}
