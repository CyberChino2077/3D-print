package ec.edu.upec.printlab.service;

import ec.edu.upec.printlab.dto.ProductoDTO;
import ec.edu.upec.printlab.exception.ResourceNotFoundException;
import ec.edu.upec.printlab.model.Producto;
import ec.edu.upec.printlab.repository.ProductoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductoService {

    private final ProductoRepository repository;

    @Transactional(readOnly = true)
    @Cacheable(value = "productos", key = "'all'")
    public List<ProductoDTO> listarTodos() {
        log.info("[CACHE MISS] Consultando productos activos directamente en PostgreSQL...");
        return repository.findByActivoTrue().stream()
                .map(ProductoDTO::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "productos", key = "#categoria")
    public List<ProductoDTO> listarPorCategoria(String categoria) {
        log.info("[CACHE MISS] Consultando categoría '{}' en PostgreSQL...", categoria);
        return repository.findByCategoriaAndActivoTrue(categoria).stream()
                .map(ProductoDTO::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "productos", key = "#id")
    public ProductoDTO obtenerPorId(Long id) {
        log.info("[CACHE MISS] Consultando producto id: {} en PostgreSQL...", id);
        return repository.findById(id)
                .filter(Producto::isActivo)
                .map(ProductoDTO::fromEntity)
                .orElseThrow(() -> new ResourceNotFoundException("El producto con ID " + id + " no existe o está inactivo"));
    }

    @Transactional(readOnly = true)
    public Page<ProductoDTO> listarPaginado(Pageable pageable) {
        return repository.findByActivoTrue(pageable)
                .map(ProductoDTO::fromEntity);
    }

    @Transactional
    @CacheEvict(value = "productos", allEntries = true)
    public ProductoDTO crear(ProductoDTO dto) {
        log.info("[CACHE EVICT] Limpiando caché de productos en Redis tras creación de nuevo producto...");
        Producto entidad = dto.toEntity();
        Producto guardado = repository.save(entidad);
        return ProductoDTO.fromEntity(guardado);
    }

    @Transactional
    @CacheEvict(value = "productos", allEntries = true)
    public ProductoDTO actualizar(Long id, ProductoDTO dto) {
        log.info("[CACHE EVICT] Limpiando caché de productos en Redis tras actualización de producto ID: {}", id);
        Producto existente = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado para actualizar: " + id));

        existente.setNombre(dto.getNombre());
        existente.setCategoria(dto.getCategoria());
        existente.setBadge(dto.getBadge());
        existente.setBadgeColor(dto.getBadgeColor());
        existente.setPrecioBase(dto.getPrecioBase());
        existente.setPesoGramos(dto.getPesoGramos());
        existente.setTiempoEstimado(dto.getTiempoEstimado());
        existente.setDimensiones(dto.getDimensiones());
        existente.setDescripcion(dto.getDescripcion());
        existente.setEspecificaciones(dto.getEspecificaciones());
        existente.setIconoColor(dto.getIconoColor());
        existente.setFigura(dto.getFigura());

        Producto actualizado = repository.save(existente);
        return ProductoDTO.fromEntity(actualizado);
    }

    @Transactional
    @CacheEvict(value = "productos", allEntries = true)
    public void eliminarLogico(Long id) {
        log.info("[CACHE EVICT] Limpiando caché de productos en Redis tras eliminación lógica del producto ID: {}", id);
        Producto existente = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado para eliminar: " + id));
        existente.setActivo(false);
        repository.save(existente);
    }
}
