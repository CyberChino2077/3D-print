-- ==============================================================================
-- PrintLab 3D - Esquema de Base de Datos para Supabase (PostgreSQL)
-- Instrucciones:
--   1. Entra a tu proyecto en https://supabase.com
--   2. Ve al menú izquierdo -> "SQL Editor" -> "New query"
--   3. Pega todo este archivo y haz clic en "Run"
-- ==============================================================================

-- 1. Tabla de Productos del Catálogo
CREATE TABLE IF NOT EXISTS public.productos (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    badge TEXT,
    badge_color TEXT DEFAULT '#00ae42',
    weight INTEGER NOT NULL DEFAULT 30,
    time TEXT NOT NULL DEFAULT '1h 00m',
    price_base NUMERIC(10, 2) NOT NULL DEFAULT 2.50,
    description TEXT,
    icon_color TEXT DEFAULT '#00ae42',
    shape TEXT DEFAULT 'default',
    dimensions TEXT,
    specs TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabla de Impresoras y Equipos 3D
CREATE TABLE IF NOT EXISTS public.impresoras (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    tagline TEXT,
    volume TEXT NOT NULL,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    usage TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabla de Solicitudes / Pedidos de Clientes
CREATE TABLE IF NOT EXISTS public.solicitudes (
    id TEXT PRIMARY KEY,
    date TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    customer_notes TEXT,
    product_name TEXT NOT NULL,
    material TEXT NOT NULL,
    color TEXT NOT NULL,
    qty INTEGER NOT NULL DEFAULT 1,
    total_price TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pendiente',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Tabla de Configuración General (ej. contraseña de administrador)
CREATE TABLE IF NOT EXISTS public.configuracion (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para consultas rápidas
CREATE INDEX IF NOT EXISTS idx_productos_category ON public.productos(category);
CREATE INDEX IF NOT EXISTS idx_solicitudes_created_at ON public.solicitudes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_solicitudes_status ON public.solicitudes(status);

-- ==============================================================================
-- Seguridad RLS (Row Level Security) y Permisos de Rol
-- Habilita acceso público controlado con la anon/publishable key para el sitio web
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.productos TO anon, authenticated;
GRANT ALL ON TABLE public.impresoras TO anon, authenticated;
GRANT ALL ON TABLE public.solicitudes TO anon, authenticated;
GRANT ALL ON TABLE public.configuracion TO anon, authenticated;

ALTER TABLE public.productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.impresoras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solicitudes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.configuracion ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Acceso completo productos" ON public.productos;
CREATE POLICY "Acceso completo productos" ON public.productos
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Acceso completo impresoras" ON public.impresoras;
CREATE POLICY "Acceso completo impresoras" ON public.impresoras
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Acceso completo solicitudes" ON public.solicitudes;
CREATE POLICY "Acceso completo solicitudes" ON public.solicitudes
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Acceso completo configuracion" ON public.configuracion;
CREATE POLICY "Acceso completo configuracion" ON public.configuracion
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- ==============================================================================
-- Datos Iniciales (Semilla)
-- ==============================================================================
INSERT INTO public.configuracion (key, value)
VALUES ('admin_password', 'admin123')
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.productos (id, name, category, badge, badge_color, weight, time, price_base, description, icon_color, shape, dimensions, specs)
VALUES
('maceta-auto', 'Maceta Geométrica Minimalista', 'hogar', 'Hogar & Deco', '#10b981', 45, '1h 45m', 3.50, 'Maceta moderna de líneas poligonales para cactus, suculentas o plantas pequeñas de interior. Disponible en variedad de colores.', '#10b981', 'pot', '9 x 9 x 8.5 cm', 'Diseño estético con paredes reforzadas y orificio de drenaje opcional.'),
('soporte-ergonomico', 'Soporte Plegable para Móvil y Tablet', 'gadgets', 'Accesorios', '#3b82f6', 28, '1h 10m', 2.50, 'Soporte portátil de ángulo ajustable. Ideal para videollamadas, ver contenido en streaming o sostener tu celular en el escritorio.', '#3b82f6', 'stand', '12 x 7 x 1.5 cm', 'Estructura liviana y compacta, fácil de guardar en cualquier bolsillo o mochila.'),
('kit-llaveros', 'Llaveros Personalizados con Nombre', 'gadgets', 'Personalizable', '#8b5cf6', 14, '30m', 1.50, 'Llaveros con nombres, logotipos, formas temáticas o personajes sencillos. Perfectos para regalos, eventos o identificación de llaves.', '#8b5cf6', 'token', '5 x 3 x 0.4 cm', 'Texto en relieve con excelente definición y argolla metálica compatible.'),
('organizador-cables', 'Clips Organizadores de Cables', 'oficina', 'Organización', '#f59e0b', 12, '25m', 1.00, 'Pack de clips modulares para fijar en el borde de tu mesa o pared. Mantienen tus cables de carga ordenados y sin enredos.', '#f59e0b', 'clip', '3.5 x 2 x 1.8 cm', 'Diseño con ranura flexible a presión para cables USB, Lightning y Tipo-C.'),
('soporte-auriculares', 'Gancho de Mesa para Auriculares', 'oficina', 'Escritorio', '#06b6d4', 32, '1h 15m', 2.80, 'Soporte resistente para colgar tus auriculares bajo el escritorio o en estanterías, liberando espacio útil en tu mesa de trabajo.', '#06b6d4', 'assist', '7.5 x 4 x 5 cm', 'Superficie de apoyo curvada para evitar marcas en la diadema de los audífonos.'),
('repuesto-bisagra', 'Repuestos y Bisagras a Medida', 'repuestos', 'Utilidad', '#ea580c', 35, '1h 20m', 3.00, 'Piezas prácticas de reemplazo como manijas, tapas, perillas o bisagras mecánicas para reparar objetos y muebles cotidianos.', '#ea580c', 'hinge', '7 x 4 x 2 cm', 'Impresión en filamento de alta resistencia con 4 perímetros para máxima solidez.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.impresoras (id, name, tagline, volume, features, usage)
VALUES
('printer-a1mini', 'Bambu Lab A1 Mini', 'La más rápida y compacta para piezas medianas', '180 × 180 × 180 mm', '["Velocidad de hasta 500 mm/s con aceleración de 10,000 mm/s²", "Nivelación de cama 100% automática sin calibración manual", "Control activo de vibraciones para bordes perfectos"]'::jsonb, 'Ideal para: Soportes, llaveros, clips y accesorios móviles.'),
('printer-a1', 'Bambu Lab A1', 'Mayor tamaño de impresión para proyectos grandes', '256 × 256 × 256 mm', '["Sensor inteligente de filamento y reanudación por corte", "Boquillas intercambiables de 0.2 mm a 0.8 mm", "Excelente rendimiento con PLA, PETG y TPU"]'::jsonb, 'Ideal para: Macetas, ganchos de carga pesada y organizadores.'),
('printer-ams', 'Sistema Multicolor AMS', 'Impresión en múltiples colores simultáneos', 'Integración modular con A1 / A1 Mini', '["Hasta 4 colores o materiales en la misma pieza", "Cambio automático de bobina sin intervención humana", "Textos, logotipos y patrones integrados en la pieza"]'::jsonb, 'Ideal para: Llaveros con nombres destacados y logos de empresas.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.solicitudes (id, date, customer_name, customer_phone, customer_email, customer_notes, product_name, material, color, qty, total_price, status)
VALUES
('PL-1001', '04/12/2026 10:00', 'Carlos Méndez', '+593 99 123 4567', 'carlos.mendez@example.com', 'Por favor en color negro mate con nombre CARLOS grabado.', 'Soporte Plegable para Móvil y Tablet', 'PETG Resistente', 'Negro Mate', 2, '$5.75 USD', 'Pendiente')
ON CONFLICT (id) DO NOTHING;
