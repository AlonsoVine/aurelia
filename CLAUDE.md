# Aurelia (web pública) — guía para la IA que mantenga este repositorio

Repo `AlonsoVine/aurelia`: **solo la página de presentación** de Aurelia, publicada en GitHub Pages con el
dominio `aurelia.alonsovine.com` (`CNAME`). **No contiene el código de la app**, que vive en
`AlonsoVine/aurelia-app`.

## Cómo se publica

- `.github/workflows/pages.yml` publica en cada push a `main`: copia esta web y construye **Aurelia de bolsillo**
  desde `aurelia-app` (`bolsillo/construir.mjs` → `dist-bolsillo/`), que queda servida en **`/app/`**.
- Por eso `/app/` no está en este repo (el enlace simbólico `app` local solo sirve para la vista previa y está en
  `.gitignore`). No la copies aquí: se regenera en cada despliegue.
- Los botones «Instalar en el móvil» enlazan a `/app/`. Si cambia esa ruta, cambia el flujo y los enlaces a la vez.

## La página

- Un único `index.html` con **CSS y JS inline, vanilla**: sin librerías, sin CDN, sin peticiones a terceros.
  Fuentes en local (`fuentes/`, Cinzel y Alegreya Sans, OFL), capturas en `capturas/*.webp` (390×844 @2x),
  `og.png` 1200×630, favicon `favicon.svg` (el icono de la app).
- Estética de la marca: pórfido (`#22121a`, `#2c1822`, `#3a2130`) con vetas doradas, oro viejo (`#c9a45c`,
  `#e3c98e`, degradado `#f0d89c → #c9a45c → #8a6a2e`), hueso (`#efe6d6`, `#bcae98`) y pátina (`#86b5a2`).
  Títulos en Cinzel, texto en Alegreya Sans. El laurel y la «A» son los de la app.
- Piezas interactivas: la corona del hero (mismo trazado que `Corona.jsx` de la app; se dora al marcar los
  hábitos de ejemplo), la columna de rangos con su deslizador de XP, las pestañas iPhone/Android y el botón de
  copiar el `docker-compose.yml`.
- Todo en español de España. Responsive, accesible (aria, foco visible, contraste) y con `prefers-reduced-motion`.

## Reglas

- **Fidelidad al código de la app**: rangos y umbrales de XP, XP por acción, virtudes y coronas salen de
  `servidor/progreso.mjs` de `aurelia-app`. Si cambian allí, cámbialos aquí (constantes `RANGOS` y `CORONAS`
  del script y la lista `.edicto__lista`).
- **Privacidad**: ni un dato personal del dueño (pesos, medidas, fechas, nombres de máquinas o de redes privadas).
  Nada apunta a servidores del dueño: solo a GitHub y a `/app/`. Las capturas usan datos de ejemplo inventados.
- Para rehacer capturas: arranca la app con datos de ejemplo en una carpeta temporal (`AURELIA_DATOS=<tmp>`,
  `AURELIA_IA=no`), siembra datos inventados por su API y captura a 390×844 con `deviceScaleFactor` 2; guárdalas
  en webp (calidad ~80).
- Antes de publicar: revisión visual a 375 px y 1440 px, sin desbordes horizontales y sin errores de consola.
