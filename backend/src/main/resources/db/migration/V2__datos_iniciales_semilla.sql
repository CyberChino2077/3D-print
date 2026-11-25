-- ==============================================================================
-- V2__datos_iniciales_semilla.sql
-- Inserción de usuario administrador inicial, catálogo base e impresoras
-- ==============================================================================

-- 1. Usuario Administrador Inicial
-- Password: "admin123" hasheada con BCrypt (10 rounds)
INSERT INTO usuarios (username, email, password_hash, rol, activo)
VALUES (
    'admin',
    'admin@printlab.upec.edu.ec',
    '$2a$10$D8Wp3e34v1b4v2b7b5c8euwN6yR.jU2x4a7c9y0x1z2a3b4c5d6e.', -- admin123
    'ROLE_ADMIN',
    true
) ON CONFLICT (username) DO NOTHING;

-- 2. Productos Iniciales del Catálogo
INSERT INTO productos (nombre, categoria, badge, badge_color, precio_base, peso_gramos, tiempo_estimado, dimensiones, descripcion, especificaciones, icono_color, figura, activo)
VALUES
(
    'Maceta Geométrica Minimalista',
    'hogar',
    'Hogar & Deco',
    '#10b981',
    3.50,
    45,
    '1h 45m',
    '9 x 9 x 8.5 cm',
    'Maceta moderna de líneas poligonales para cactus, suculentas o plantas pequeñas de interior. Disponible en variedad de colores.',
    'Diseño estético con paredes reforzadas y orificio de drenaje opcional.',
    '#10b981',
    'pot',
    true
),
(
    'Soporte Plegable para Móvil y Tablet',
    'gadgets',
    'Accesorios',
    '#3b82f6',
    2.50,
    28,
    '1h 10m',
    '12 x 7 x 1.5 cm',
    'Soporte portátil de ángulo ajustable. Ideal para videollamadas, ver contenido en streaming o sostener tu celular en el escritorio.',
    'Estructura liviana y compacta, fácil de guardar en cualquier bolsillo o mochila.',
    '#3b82f6',
    'stand',
    true
),
(
    'Llaveros Personalizados con Nombre',
    'gadgets',
    'Personalizable',
    '#8b5cf6',
    1.50,
    14,
    '30m',
    '5 x 3 x 0.4 cm',
    'Llaveros con nombres, logotipos, formas temáticas o personajes sencillos. Perfectos para regalos, eventos o identificación de llaves.',
    'Texto en relieve con excelente definición y argolla metálica compatible.',
    '#8b5cf6',
    'token',
    true
),
(
    'Clips Organizadores de Cables',
    'oficina',
    'Organización',
    '#f59e0b',
    1.00,
    12,
    '25m',
    '3.5 x 2 x 1.8 cm',
    'Pack de clips modulares para fijar en el borde de tu mesa o pared. Mantienen tus cables de carga ordenados y sin enredos.',
    'Diseño con ranura flexible a presión para cables USB, Lightning y Tipo-C.',
    '#f59e0b',
    'clip',
    true
),
(
    'Gancho de Mesa para Auriculares',
    'oficina',
    'Escritorio',
    '#06b6d4',
    2.80,
    32,
    '1h 15m',
    '7.5 x 4 x 5 cm',
    'Soporte resistente para colgar tus auriculares bajo el escritorio o en estanterías, liberando espacio útil en tu mesa de trabajo.',
    'Superficie de apoyo curvada para evitar marcas en la diadema de los audífonos.',
    '#06b6d4',
    'assist',
    true
),
(
    'Repuestos y Bisagras a Medida',
    'repuestos',
    'Utilidad',
    '#ea580c',
    3.00,
    35,
    '1h 20m',
    '7 x 4 x 2 cm',
    'Piezas prácticas de reemplazo como manijas, tapas, perillas o bisagras mecánicas para reparar objetos y muebles cotidianos.',
    'Impresión en filamento de alta resistencia con 4 perímetros para máxima solidez.',
    '#ea580c',
    'hinge',
    true
);

-- 3. Impresoras Iniciales
INSERT INTO impresoras (modelo, tagline, volumen_construccion, caracteristicas, uso_recomendado, activa)
VALUES
(
    'Bambu Lab A1 Mini',
    'La más rápida y compacta para piezas medianas',
    '180 × 180 × 180 mm',
    'Velocidad de hasta 500 mm/s con aceleración de 10,000 mm/s²
Nivelación de cama 100% automática sin calibración manual
Control activo de vibraciones para bordes perfectos',
    'Ideal para: Soportes, llaveros, clips y accesorios móviles.',
    true
),
(
    'Bambu Lab A1',
    'Mayor tamaño de impresión para proyectos grandes',
    '256 × 256 × 256 mm',
    'Sensor inteligente de filamento y reanudación por corte
Boquillas intercambiables de 0.2 mm a 0.8 mm
Excelente rendimiento con PLA, PETG y TPU',
    'Ideal para: Macetas, ganchos de carga pesada y organizadores.',
    true
),
(
    'Sistema Multicolor AMS',
    'Impresión en múltiples colores simultáneos',
    'Integración modular con A1 / A1 Mini',
    'Hasta 4 colores o materiales en la misma pieza
Cambio automático de bobina sin intervención humana
Textos, logotipos y patrones integrados en la pieza',
    'Ideal para: Llaveros con nombres destacados y logos de empresas.',
    true
);

-- 4. Solicitud de Demostración
INSERT INTO solicitudes_pedidos (folio, cliente_nombre, cliente_telefono, cliente_email, cliente_notas, producto_nombre, material, color, cantidad, precio_total, estado)
VALUES (
    'PL-1001',
    'Carlos Méndez',
    '+52 55 4123 8900',
    'carlos.mendez@example.com',
    'Por favor en color negro mate con nombre CARLOS grabado.',
    'Soporte Plegable para Móvil y Tablet',
    'PETG Resistente',
    'Negro Mate',
    2,
    '$5.75 USD',
    'PENDIENTE'
);
