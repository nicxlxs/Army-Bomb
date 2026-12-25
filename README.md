# Army Bomb para Briguitte

Una army bomb virtual hecha como regalo, con todo lo que le gusta a Briguitte, y los
generadores de arte (en Python) que hicieron el ramo de tulipanes.

## Estructura

```
Army-Bomb/
├── web/                     La página (se despliega tal cual, sin build)
│   ├── index.html           Estructura
│   ├── styles.css           Estilos
│   ├── app.js               Lógica: bomba, modos, sensores, tarjetas, scroll
│   ├── site-config.js       TODO el contenido editable (textos, playlists, fotos)
│   ├── manifest.webmanifest PWA: instalable en el celular
│   ├── sw.js                Service worker
│   ├── vendor/              Librerías de terceros (Lenis, scroll suave)
│   └── assets/              Iconos, imagen de WhatsApp, video de tulipanes, fotos
├── art/                     Generadores de arte en Python
│   ├── tulip_bouquet.py     Ramo de tulipanes (imagen y video)
│   ├── daisy_bouquet.py     Versión original con margaritas
│   └── output/              Resultados generados
├── requirements.txt         Dependencias de Python (solo para art/)
└── README.md
```

## La página

No necesita instalar nada. Desde la carpeta `web`:

```bash
cd web
python -m http.server 8765
# abre http://localhost:8765
```

### Cambiar contenido

Todo está en `web/site-config.js`:

- **Playlists de Spotify:** campo `url` de cada una (vacío = tarjeta "Pronto").
- **Universos:** título, frase, etiquetas, colores y fotos.
- **Fotos:** ver `web/assets/photos/README.md`.

Los colores de la bomba (uno por integrante) están en `COLORS`, al inicio de `web/app.js`.

### Antes de publicar

`og:image` en `web/index.html` apunta a `https://army-bomb.netlify.app`. Si cambias de dominio,
actualízala para que WhatsApp siga mostrando la vista previa.

### Cómo funciona en el celular

| Función | Android (Chrome) | Notas |
|---|---|---|
| Colores y modos | Sí | |
| Pantalla completa + pantalla encendida | Sí | Wake Lock |
| Sacudir para cambiar de color | Sí | Pide permiso en iPhone |
| Música (la luz late con los graves) | Sí | Usa el micrófono; con parlante, no audífonos |
| Vibrar | Sí | No disponible en iPhone |
| Bluetooth | Simulado | Una web no puede emparejarse con una vara real |
| Instalar como app | Sí | Requiere HTTPS |

## Despliegue

Es un sitio estático: no hay build. Configuración en el proveedor:

- **Directorio de publicación:** `web`
- **Comando de build:** ninguno

Recomendado: **Netlify** (ver la conversación del PR para la comparación).

## Arte en Python

```bash
pip install -r requirements.txt
python art/tulip_bouquet.py            # imagen (abre una ventana; Esc para cerrar)
python art/tulip_bouquet.py --video    # exporta art/output/tulip_bouquet.mp4
```

Para actualizar el video de la web, copia el MP4 generado a `web/assets/tulips.mp4`.

## Flujo de trabajo (Git)

- No se trabaja sobre `main`: cada cambio va en su rama (`feat/…`, `fix/…`, `chore/…`).
- Commits atómicos con [Conventional Commits](https://www.conventionalcommits.org/es/).
- Los cambios entran a `main` por Pull Request.
