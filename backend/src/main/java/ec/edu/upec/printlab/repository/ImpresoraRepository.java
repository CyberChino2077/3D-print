package ec.edu.upec.printlab.repository;

import ec.edu.upec.printlab.model.Impresora;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ImpresoraRepository extends JpaRepository<Impresora, Long> {
    List<Impresora> findByActivaTrue();
}
