package ec.edu.upec.printlab.model;

import jakarta.persistence.*;
import lombok.*;
import java.io.Serializable;
import java.time.LocalDateTime;

@Entity
@Table(name = "solicitudes_pedidos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SolicitudPedido implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 30)
    private String folio;

    @Column(name = "cliente_nombre", nullable = false, length = 120)
    private String clienteNombre;

    @Column(name = "cliente_telefono", nullable = false, length = 40)
    private String clienteTelefono;

    @Column(name = "cliente_email", length = 120)
    private String clienteEmail;

    @Column(name = "cliente_notas", columnDefinition = "TEXT")
    private String clienteNotas;

    @Column(name = "producto_nombre", nullable = false, length = 120)
    private String productoNombre;

    @Column(nullable = false, length = 60)
    private String material;

    @Column(nullable = false, length = 40)
    private String color;

    @Column(nullable = false)
    private Integer cantidad;

    @Column(name = "precio_total", nullable = false, length = 40)
    private String precioTotal;

    @Column(nullable = false, length = 30)
    private String estado = "PENDIENTE"; // PENDIENTE, EN_IMPRESION, COMPLETADO, CANCELADO

    @Column(name = "creado_en", updatable = false)
    private LocalDateTime creadoEn = LocalDateTime.now();

    @Column(name = "actualizado_en")
    private LocalDateTime actualizadoEn = LocalDateTime.now();

    @PreUpdate
    public void preUpdate() {
        this.actualizadoEn = LocalDateTime.now();
    }
}
