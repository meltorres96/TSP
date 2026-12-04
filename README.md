# TSP
## Estilos (Tailwind CSS)

El proyecto usa Tailwind con el CSS ya compilado en `tailwind.css`, así que funciona abriendo `index.html` sin internet ni instalar nada.

Si cambias clases en los HTML o en `script.js`, regenera el CSS:

```
npm i -D tailwindcss@3.4.17
npx tailwindcss -i input.css -o tailwind.css --minify
```
