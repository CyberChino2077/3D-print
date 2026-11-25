package ec.edu.upec.printlab.dto;

import ec.edu.upec.printlab.model.Impresora;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.io.Serializable;
import java.util.Arrays;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ImpresoraDTO implements Serializable {

    private Long id;

    @NotBlank(message = "El modelo de impresora es obligatorio")
    private String modelo;

    private String tagline;

    @NotBlank(message = "El volumen de construcción es obligatorio")
    private String volumenConstruccion;

    private List<String> caracteristicas;
    private String usoRecomendado;
    private Boolean activa;

    public static ImpresoraDTO fromEntity(Impresora imp) {
        List<String> feats = imp.getCaracteristicas() != null 
            ? Arrays.asList(imp.getCaracteristicas().split("\\r?\\n")) 
            : List.of();

        return ImpresoraDTO.builder()
                .id(imp.getId())
                .modelo(imp.getModelo())
                .tagline(imp.getTagline())
                .volumenConstruccion(imp.getVolumenConstruccion())
                .caracteristicas(feats)
                .usoRecomendado(imp.getUsoRecomendado())
                .activa(imp.isActiva())
                .build();
    }

    public Impresora toEntity() {
        String featsJoined = this.caracteristicas != null 
            ? String.join("\n", this.caracteristicas) 
            : "";

        return Impresora.builder()
                .id(this.id)
                .modelo(this.modelo)
                .tagline(this.tagline)
                .volumenConstruccion(this.volumenConstruccion)
                .caracteristicas(featsJoined)
                .usoRecomendado(this.usoRecomendado)
                .activa(this.activa != null ? this.activa : true)
                .build();
    }
}
