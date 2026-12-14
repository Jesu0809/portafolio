# Portafolio de Jesús Nuncira

Sitio personal hecho en Angular 22. Publicado en
https://homelab.tail7257ae.ts.net/portafolio/ desde el servidor de la casa
(el nginx de MoneyBack lo sirve en `/portafolio/`).

- Los textos están en `src/app/datos.ts`: para cambiar un proyecto o un cargo
  no hace falta tocar el HTML.
- Las fotos van en `public/img/`.
- `./publicar.sh` compila y publica. La carpeta `juego/` del servidor (Night
  Shift en WebGL, ~90 MB) no está en este repositorio y el script no la toca.
- "Descargar CV en PDF" usa la impresión del navegador con estilos propios.
