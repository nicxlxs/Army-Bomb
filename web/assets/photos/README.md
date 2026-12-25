# Fotos de cada universo

Una carpeta por universo. Pon las fotos dentro, numeradas: `1.jpg`, `2.jpg`, `3.jpg`…

| Carpeta | Universo |
|---|---|
| `jungkook/` | Jungkook (BTS) |
| `humbe/` | HUMBE |
| `koori/` | Kōri no Jōheki |
| `kusuriya/` | Kusuriya no Hitorigoto |
| `todoke/` | Kimi ni Todoke |
| `ponyo/` | Ponyo |
| `valorant/` | Valorant |

## Formato recomendado

- **JPG o WebP** para fotos normales. **PNG** solo si la imagen tiene fondo transparente.
- Lado largo de **1600 px o más**, y no más de ~1 MB por foto.
- Vertical o cuadrada se ve mejor (el marco es 4:5).
- Si las mandas por WhatsApp, envíalas **como documento** para que no las comprima.

## Cómo se activan

Después de copiar las fotos, lístalas en `web/site-config.js`, en el campo `photos` del universo:

```js
photos: ["assets/photos/jungkook/1.jpg", "assets/photos/jungkook/2.jpg"]
```

Mientras `photos` esté vacío, la página muestra marcos de relleno.

## Valorant

Valorant es la excepción: muestra una pila por jugadora, con su nickname en el marco.
Se configura en `players` dentro de `web/site-config.js` (nombre, agente y fotos de cada una).
