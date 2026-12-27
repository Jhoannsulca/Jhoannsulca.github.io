# Portfolio de Jhoann Sulca

Código de [jhoannsulca.github.io](https://jhoannsulca.github.io/), mi portfolio como desarrollador y QA. Está hecho con [Astro](https://astro.build/) y Tailwind CSS.

![Vista del portfolio](public/compartir.jpg)

## Ejecutarlo en tu máquina

Necesitas Node.js 22.

```bash
npm ci
npm run dev
```

Después abre http://localhost:4321.

Para comprobar la versión final antes de publicarla, ejecuta `npm run build` y luego `npm run preview`.

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Nombre, portada, menú y redes sociales | `src/data/site-config.ts` |
| "Acerca de" y "Contacto" | `src/content/pages/` |
| Proyectos | `src/content/projects/`, un archivo `.md` por proyecto |
| Artículos del blog | `src/content/blog/`, un archivo `.md` por artículo |
| Imágenes | `public/` |

Un proyecto aparece en la portada si tiene `isFeatured: true`. Se ordenan por `publishDate`, del más reciente al más antiguo.

El blog está oculto porque aún no tiene artículos. Al publicar el primero, agrega el enlace al menú en `site-config.ts`.

Si borras un artículo o un proyecto y sigue apareciendo en tu máquina, elimina la carpeta `node_modules/.astro`.

## Publicar cambios

1. Crea una rama y haz ahí los cambios.
2. Abre un pull request hacia `main`.
3. Al fusionarlo, GitHub Actions publica el sitio.

## Créditos y licencia

Basado en la plantilla [Dante](https://github.com/JustGoodUI/dante-astro-theme), de Just Good UI. Se distribuye con la licencia [GPL-3.0](LICENSE).
