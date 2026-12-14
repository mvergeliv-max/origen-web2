# Web de Origen Fisio

Web estática hecha con Astro, en catalán (idioma principal), español e inglés. Pensada para publicarse en Cloudflare.

## Direcciones de cada idioma
- Català: `/`, `/tarifes/`, `/equip/`
- Español: `/es/`, `/es/tarifas/`, `/es/equipo/`
- English: `/en/`, `/en/pricing/`, `/en/team/`

## Probarla en tu ordenador
1. Instala Node.js (versión LTS) desde nodejs.org.
2. En esta carpeta ejecuta `npm install` y después `npm run dev`.
3. Abre la dirección que aparece (normalmente http://localhost:4321).

## Publicarla en Cloudflare
1. Crea un repositorio en GitHub y sube esta carpeta.
2. En Cloudflare: Workers y Pages, Crear aplicación, Importar un repositorio.
3. Comando de compilación: `npx astro build`. Comando de despliegue: `npx wrangler deploy`.
4. Cada cambio guardado en GitHub se publica solo.

## Editar precios y equipo con el editor visual
1. Entra en pagescms.org con tu cuenta de GitHub y elige el repositorio.
2. "Precios": cambia el precio una sola vez y se actualiza en los tres idiomas.
3. "Equipo": añade o quita personas, sube su fotografía y escribe su cargo y descripción en cada idioma.
4. Al guardar, la web se actualiza sola en uno o dos minutos.

Consejo para las fotos: formato vertical (proporción 4:5), de menos de 1 MB cada una.

## Pendiente
- Sustituir los textos entre corchetes por los datos reales.
- Cambiar el número de WhatsApp en `src/components/Inicio.astro` y el dominio en `astro.config.mjs`.
- Revisar las traducciones (especialmente el catalán) y editar los textos en `src/i18n/ui.ts`.
- Añadir aviso legal, política de privacidad y de cookies, y el sistema de reservas.
