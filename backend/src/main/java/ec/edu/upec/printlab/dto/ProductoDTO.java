package ec.edu.upec.printlab.dto;

import ec.edu.upec.printlab.model.Producto;
import jakarta.validation.constraints.*;
import lombok.*;

import java.io.Serializable;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductoDTO implements Serializable {

    private Long id;

    @NotBlank(message = "El nombre del producto no puede estar vacío")
    @Size(min = 3, max = 120, message = "El nombre debe tener entre 3 y 120 caracteres")
    private String nombre;

    @NotBlank(message = "La categoría es obligatoria")
    private String categoria;

    private String badge;
    private String badgeColor;

    @NotNull(message = "El precio base es obligatorio")
    @DecimalMin(value = "0.50", message = "El precio mínimo es de 0.50 USD")
    private BigDecimal precioBase;

    @NotNull(message = "El peso en gramos es obligatorio")
    @Min(value = 1, message = "El peso debe ser al menos de 1 gramo")
    private Integer pesoGramos;

    @NotBlank(message = "El tiempo estimado es obligatorio")
    private String tiempoEstimado;

    private String dimensiones;
    private String descripcion;
    private String especificaciones;
    private String iconoColor;
    private String figura;
    private Boolean activo;

    public static ProductoDTO fromEntity(Producto p) {
        return ProductoDTO.builder()
                .id(p.getId())
                .nombre(p.getNombre())
                .categoria(p.getCategoria())
                .badge(p.getBadge())
                .badgeColor(p.getBadgeColor())
                .precioBase(p.getPrecioBase())
                .pesoGramos(p.getPesoGramos())
                .tiempoEstimado(p.getTiempoEstimado())
                .dimensiones(p.getDimensiones())
                .descripcion(p.getDescripcion())
                .especificaciones(p.getEspecificaciones())
                .iconoColor(p.getIconoColor())
                .figura(p.getFigura())
                .activo(p.isActivo())
                .build();
    }

    public Producto toEntity() {
        return Producto.builder()
                .id(this.id)
                .nombre(this.nombre)
                .categoria(this.categoria)
                .badge(this.badge != null ? this.badge : this.categoria.toUpperCase())
                .badgeColor(this.badgeColor != null ? this.badgeColor : "#00ae42")
                .precioBase(this.precioBase)
                .pesoGramos(this.pesoGramos)
                .tiempoEstimado(this.tiempoEstimado)
                .dimensiones(this.dimensiones)
                .descripcion(this.descripcion)
                .especificaciones(this.especificaciones)
                .iconoColor(this.iconoColor != null ? this.iconoColor : "#00ae42")
                .figura(this.figura != null ? this.figura : "default")
                .activo(this.activo != null ? this.activo : true)
                .build();
    }
}
