package ec.edu.upec.printlab.model;

import jakarta.persistence.*;
import lombok.*;
import java.io.Serializable;
import java.time.LocalDateTime;

@Entity
@Table(name = "impresoras")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Impresora implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String modelo;

    @Column(length = 160)
    private String tagline;

    @Column(name = "volumen_construccion", nullable = false, length = 80)
    private String volumenConstruccion;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String caracteristicas;

    @Column(name = "uso_recomendado", columnDefinition = "TEXT")
    private String usoRecomendado;

    @Column(nullable = false)
    private boolean activa = true;

    @Column(name = "creada_en", updatable = false)
    private LocalDateTime creadaEn = LocalDateTime.now();
}
