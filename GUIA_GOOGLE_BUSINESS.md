# Guía para cumplir el requisito de Google Business Profile

## ¿Qué pide el examen?

La etapa 3 pide configurar y optimizar el Perfil de Negocio de Google para que el emprendimiento pueda aparecer en búsquedas por nombre, categoría y ubicación. Esto no significa inventar una dirección ni crear un perfil sin autorización: el propietario o administrador real del negocio debe participar.

Google indica que agregar o reclamar un Perfil de Negocio es gratuito. Para controlar la información que aparece en la Búsqueda y en Maps, la empresa debe completar el proceso de verificación.

## Pasos para el equipo

1. Confirmar con el propietario el nombre oficial del negocio, teléfono, dirección o zona de servicio, horarios, categoría y fotografías autorizadas.
2. Ingresar con la cuenta de Google del propietario a [business.google.com/add](https://business.google.com/add).
3. Buscar primero el nombre y la ciudad del negocio. Si ya existe un perfil correcto pero no está administrado por el propietario, seleccionar la opción para reclamarlo o solicitar acceso.
4. Si no existe, elegir “Agrega tu empresa a Google” y completar la información real.
5. Elegir el método de verificación que Google muestre para ese negocio. Google decide automáticamente los métodos disponibles, que pueden incluir teléfono o SMS, correo electrónico, videollamada o correo postal.
6. Esperar la revisión. Google informa que en algunos casos puede tardar hasta cinco días hábiles.
7. Cuando el propietario confirme que el perfil ya está verificado, copiar la URL pública de Google Maps o del Perfil de Negocio.
8. Pegar esa URL en `GOOGLE_PROFILE_URL` dentro de `js/script.js` y reemplazar el enlace pendiente de la sección “Encontranos en Google”.

## Qué información conviene optimizar

- Nombre exacto y consistente con las redes sociales.
- Categoría principal correcta, por ejemplo tienda de ropa o tienda de artículos deportivos, según lo que Google y el propietario determinen.
- Descripción clara, sin repetir palabras clave artificialmente.
- Teléfono y WhatsApp reales.
- Horarios actualizados.
- Dirección exacta o zona de servicio, según el modelo real del negocio.
- Fotografías propias y autorizadas del local, productos, logo y equipo.
- Enlace al sitio web de Vercel.
- Publicaciones, novedades y respuestas a reseñas, si el negocio ya tiene actividad.

## Evidencia que deben anexar al informe

- Captura del perfil mostrando el nombre y la ubicación o zona de servicio.
- Captura de la pantalla de administración o verificación, sin mostrar contraseñas ni datos privados.
- Captura de la ficha pública en Google Maps o Búsqueda.
- Captura del sitio web donde aparece el botón que enlaza al perfil.
- URL pública del perfil, si el propietario autoriza compartirla.

## Importante

No coloquen como “verificado” un perfil que todavía no existe o que el equipo no administra. En esta versión, el sitio muestra una ubicación provisional y un botón preparado: el texto y el enlace deben actualizarse cuando el propietario confirme la información.

## Fuentes oficiales consultadas

- [Cómo agregar o reclamar tu Perfil de Negocio](https://support.google.com/business/answer/2911778?hl=es-419)
- [Verifica tu empresa en Google](https://support.google.com/business/answer/7107242?hl=es-419)
