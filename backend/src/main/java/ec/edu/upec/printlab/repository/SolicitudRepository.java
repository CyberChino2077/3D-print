package ec.edu.upec.printlab.repository;

import ec.edu.upec.printlab.model.SolicitudPedido;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SolicitudRepository extends JpaRepository<SolicitudPedido, Long> {

    Optional<SolicitudPedido> findByFolio(String folio);

    List<SolicitudPedido> findAllByOrderByCreadoEnDesc();

    List<SolicitudPedido> findByEstadoOrderByCreadoEnDesc(String estado);

    long countByEstado(String estado);

    @Query("SELECT s FROM SolicitudPedido s WHERE " +
           "LOWER(s.clienteNombre) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
           "LOWER(s.folio) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
           "LOWER(s.clienteTelefono) LIKE LOWER(CONCAT('%', :filtro, '%')) " +
           "ORDER BY s.creadoEn DESC")
    List<SolicitudPedido> buscarPorFiltro(@Param("filtro") String filtro);
}
