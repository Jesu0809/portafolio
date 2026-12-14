# Portafolio · Jesús Nuncira

Sitio personal en Angular 22 (signals, sin librerías de UI), en inglés y español con un botón.

**En vivo:** https://jesu0809.github.io/ · copia en mi servidor: https://homelab.tail7257ae.ts.net/portafolio/

- Contenido separado del diseño: `src/app/datos.ts` (español) y `src/app/datos-en.ts` (inglés) con la misma forma.
- El CV en PDF es la misma página impresa (`@media print`), así nunca quedan desactualizados por separado.
- `publicar.sh` compila dos versiones: una para el servidor (`/portafolio/`) y otra para GitHub Pages (`/`).

```bash
npm install
npx ng serve      # http://localhost:4200
./publicar.sh     # compila y publica en el servidor y en GitHub Pages
```
