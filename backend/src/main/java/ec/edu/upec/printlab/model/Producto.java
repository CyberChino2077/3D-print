package ec.edu.upec.printlab.model;

import jakarta.persistence.*;
import lombok.*;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "productos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Producto implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String nombre;

    @Column(nullable = false, length = 50)
    private String categoria;

    @Column(length = 60)
    private String badge;

    @Column(name = "badge_color", length = 20)
    private String badgeColor;

    @Column(name = "precio_base", nullable = false, precision = 8, scale = 2)
    private BigDecimal precioBase;

    @Column(name = "peso_gramos", nullable = false)
    private Integer pesoGramos;

    @Column(name = "tiempo_estimado", nullable = false, length = 50)
    private String tiempoEstimado;

    @Column(length = 80)
    private String dimensiones;

    @Column(columnDefinition = "TEXT")
    private String descripcion;

    @Column(columnDefinition = "TEXT")
    private String especificaciones;

    @Column(name = "icono_color", length = 20)
    private String iconoColor;

    @Column(length = 30)
    private String figura;

    @Column(nullable = false)
    private boolean activo = true;

    @Column(name = "creado_en", updatable = false)
    private LocalDateTime creadoEn = LocalDateTime.now();

    @Column(name = "actualizado_en")
    private LocalDateTime actualizadoEn = LocalDateTime.now();

    @PreUpdate
    public void preUpdate() {
        this.actualizadoEn = LocalDateTime.now();
    }
}
