# PrintLab 3D - Web de Impresión 3D con Supabase y GitHub

Aplicación web interactiva para emprendimiento de impresión 3D con estética inspirada en Bambu Lab, catálogo dinámico, calculadora de cotizaciones, envío de pedidos a WhatsApp (`0960582877`), modo Administrador y persistencia real en la nube mediante **Supabase (PostgreSQL)**.

---

## 🗄️ Paso 1: Conectar con Supabase (Base de Datos en la Nube)

1. Crea una cuenta gratuita en **[supabase.com](https://supabase.com/)** y crea un nuevo proyecto (ej. `printlab-3d`).
2. En el menú izquierdo de Supabase, entra a **SQL Editor** $\to$ **New query**.
3. Abre el archivo [`supabase_schema.sql`](./supabase_schema.sql) de este proyecto, copia todo su contenido, pégalo en el editor SQL y haz clic en **Run**.
   - Esto creará automáticamente las 4 tablas (`productos`, `impresoras`, `solicitudes`, `configuracion`), sus políticas de acceso y los datos iniciales.
4. Ve a **Project Settings** (ícono de engranaje) $\to$ **API** y copia:
   - **Project URL** (ej: `https://xyzabc.supabase.co`)
   - **Project API keys $\to$ `anon` `public`**
5. Abre el archivo [`supabase-config.js`](./supabase-config.js) y pega ambos valores:
   ```javascript
   window.SUPABASE_CONFIG = {
     url: "https://TU_PROYECTO.supabase.co",
     anonKey: "TU_ANON_PUBLIC_KEY"
   };
   ```

> 💡 **Tip:** También puedes probar la conexión en vivo entrando al **Panel Admin $\to$ ⚙️ Configuración & Seguridad** dentro de la página web y pegando allí tu URL y Anon Key.

---

## 🚀 Paso 2: Subir a GitHub y Publicar Gratis (GitHub Pages o Vercel)

1. Crea un repositorio vacío en **[github.com/new](https://github.com/new)** (por ejemplo `printlab-3d`).
2. Ejecuta estos comandos en la carpeta del proyecto:
   ```bash
   git add .
   git commit -m "feat: Conexion a Supabase y preparacion para GitHub"
   git remote set-url origin https://github.com/TU_USUARIO/printlab-3d.git
   git push -u origin main
   ```
3. **Para tener tu enlace público en internet:**
   - **En GitHub Pages:** En tu repositorio de GitHub ve a **Settings $\to$ Pages**, en *Branch* selecciona `main` (`/ (root)`) y guarda. En 1 minuto tendrás `https://TU_USUARIO.github.io/printlab-3d/`.
   - **En Vercel:** Entra a [vercel.com](https://vercel.com), haz clic en **Add New Project**, importa tu repositorio `printlab-3d` y presiona **Deploy**.
