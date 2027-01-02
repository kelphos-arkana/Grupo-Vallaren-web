# Configuración de Supabase — Grupo Vallaren

## Estado
La integración inicial añade el cliente de Supabase, el esquema SQL y las reglas RLS.
No se conecta a ningún proyecto hasta configurar las variables locales. No hay claves
ni contraseñas guardadas en GitHub.

## 1. Crear el proyecto
1. Entra a https://supabase.com/dashboard.
2. Crea un proyecto en el plan Free.
3. Guarda la contraseña de base de datos en un gestor seguro; no la compartas.
4. En Project Settings > API copia Project URL y la clave publishable (o anon legacy).

## 2. Configurar el sitio local
1. Copia `.env.example` como `.env.local`.
2. Sustituye los valores de ejemplo por Project URL y la clave publishable/anon.
3. No copies la contraseña de base de datos ni la service_role/secret key al frontend.
4. Ejecuta `npm.cmd install` y después `npm.cmd run build`.

## 3. Crear tablas y políticas
En Supabase abre SQL Editor, pega el contenido completo de `supabase/schema.sql`
y ejecútalo una sola vez.

## 4. Primer administrador
No habilites registro público. Crea/invita únicamente la cuenta propietaria desde
Authentication > Users. El rol admin debe asignarse a app_metadata.role = "admin"
desde un entorno de confianza; nunca desde el navegador ni desde datos editables
por el usuario. Hasta asignar ese rol, el acceso a tablas privadas se deniega.

## Importante
- El formulario público aún debe conectarse a la tabla requests y a Storage.
- El panel de administración aún debe implementar gestión visual de productos,
  categorías, solicitudes y cotizaciones.
- Las claves publicables pueden estar en el frontend; las claves secretas y
  service_role nunca deben incluirse en el repositorio ni en variables VITE_.
- El plan Free tiene límites y no incluye copias de seguridad automáticas.
