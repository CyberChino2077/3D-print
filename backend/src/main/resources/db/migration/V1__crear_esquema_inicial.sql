-- ==============================================================================
-- V1__crear_esquema_inicial.sql
-- Creación de tablas, secuencias, llaves foráneas e índices optimizados
-- ==============================================================================

-- 1. Tabla de Usuarios (Autenticación y Seguridad)
CREATE TABLE usuarios (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(60) NOT NULL UNIQUE,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(30) NOT NULL DEFAULT 'ROLE_ADMIN',
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_usuarios_username ON usuarios(username);

-- 2. Tabla de Productos del Catálogo 3D
CREATE TABLE productos (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    categoria VARCHAR(50) NOT NULL, -- hogar, gadgets, oficina, repuestos
    badge VARCHAR(60),
    badge_color VARCHAR(20) DEFAULT '#00ae42',
    precio_base NUMERIC(8, 2) NOT NULL,
    peso_gramos INT NOT NULL,
    tiempo_estimado VARCHAR(50) NOT NULL,
    dimensiones VARCHAR(80),
    descripcion TEXT,
    especificaciones TEXT,
    icono_color VARCHAR(20) DEFAULT '#00ae42',
    figura VARCHAR(30) DEFAULT 'default',
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_productos_categoria ON productos(categoria);
CREATE INDEX idx_productos_activo ON productos(activo);

-- 3. Tabla de Impresoras y Equipamiento 3D
CREATE TABLE impresoras (
    id BIGSERIAL PRIMARY KEY,
    modelo VARCHAR(100) NOT NULL,
    tagline VARCHAR(160),
    volumen_construccion VARCHAR(80) NOT NULL,
    caracteristicas TEXT NOT NULL, -- Separadas por saltos de línea o JSON
    uso_recomendado TEXT,
    activa BOOLEAN NOT NULL DEFAULT TRUE,
    creada_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_impresoras_activa ON impresoras(activa);

-- 4. Tabla de Solicitudes de Pedido de Clientes
CREATE TABLE solicitudes_pedidos (
    id BIGSERIAL PRIMARY KEY,
    folio VARCHAR(30) NOT NULL UNIQUE,
    cliente_nombre VARCHAR(120) NOT NULL,
    cliente_telefono VARCHAR(40) NOT NULL,
    cliente_email VARCHAR(120),
    cliente_notas TEXT,
    producto_nombre VARCHAR(120) NOT NULL,
    material VARCHAR(60) NOT NULL, -- PLA, PETG, TPU
    color VARCHAR(40) NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    precio_total VARCHAR(40) NOT NULL,
    estado VARCHAR(30) NOT NULL DEFAULT 'PENDIENTE', -- PENDIENTE, EN_IMPRESION, COMPLETADO, CANCELADO
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_solicitudes_folio ON solicitudes_pedidos(folio);
CREATE INDEX idx_solicitudes_estado ON solicitudes_pedidos(estado);
CREATE INDEX idx_solicitudes_creado_en ON solicitudes_pedidos(creado_en DESC);
