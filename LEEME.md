# Mapa interactivo del fundo

## Publicarlo (necesario para GPS, instalación y uso sin conexión)
La carpeta `mapa-fundo-sitio` (o `dist/`) es un sitio estático. Súbela a cualquier alojamiento con HTTPS:
Netlify (https://app.netlify.com/drop, arrastrando la carpeta), Cloudflare Pages o GitHub Pages.
Abrir `index.html` con doble clic no funciona.

Quien tenga la dirección podrá ver las imágenes del fundo. Los marcadores no se publican:
quedan solo en cada dispositivo. Para pasarlos a otro, usa Exportar / Importar.

## Instalar en Android
Abre la dirección en Chrome, espera a que el menú (☰) diga "Mapa guardado: funciona sin conexión",
y en el menú ⋮ de Chrome elige "Agregar a la pantalla principal" o "Instalar app".

## Uso
- Marcadores: toca el mapa (o el botón del pin y luego el mapa).
- Caminos: toca un camino, ponle nombre y guarda. Mientras está abierto, toca otros tramos para sumarlos o quitarlos.
- Copias: menú ☰ → Exportar copia. Hazlo periódicamente; borrar los datos de Chrome borra los marcadores.
- La copia y los datos dependen de la dirección del sitio: si cambias de dirección, exporta antes.

## Calibrar el GPS
Menú ☰ → Calibrar GPS. Marca un punto en el mapa e ingresa sus coordenadas reales
(desde Google Maps, o "Usar mi ubicación" estando en ese lugar, con precisión de 10 m o mejor).
Usa 3 o 4 puntos repartidos en esquinas opuestas; con 3 o más se muestra el error de cada uno.
El ajuste es de traslación, giro y escala: supone que la imagen es una vista vertical sin deformaciones.
La brújula depende del teléfono.

## Desarrollo
    npm install
    npm run dev      # http://localhost:5173
    npm test
    npm run build    # genera dist/
    npm run preview  # http://localhost:4173
    node scripts/e2e.cjs <carpeta-capturas>   # requiere Playwright y `npm run preview`

## Imágenes y capas
En `fuentes/` van tus tres imágenes originales (3456 × 3818 px, alineadas), no incluidas en el zip para que pese menos:
`fundo.png`, `trazados.png` y `fundo_con_trazados.png`.
`pip install pillow numpy scipy scikit-image opencv-python-headless && python3 scripts/prepare_assets.py`
regenera las capas, los iconos y los tramos (`src/data/segments.json`). El mapa ilustrado sale de la foto
(tonos de vegetación y suelo, aproximados) y de los trazados (caminos, sin agregar ninguno).

Si cambias los trazados, los caminos ya nombrados conservan solo los tramos que no hayan cambiado.
Si cambias el encuadre o tamaño de las imágenes, hay que rehacer marcadores y calibración.

La foto incluye la marca de Google Maps; sus condiciones limitan guardar y redistribuir esas imágenes.
Si el uso deja de ser interno, conviene reemplazarla por una foto propia (por ejemplo, de dron).

## Estructura
`src/App.tsx` estado e interacción · `src/components/` mapa y paneles · `src/lib/` datos, GPS, calibración, copias.
Una capa nueva de imagen se agrega en `LAYERS` (MapView) y en `VIEWS` (App).
