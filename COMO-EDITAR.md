# Grephy Notes — Cómo editar y publicar tu página

Esta guía explica cómo cambiar el contenido de tu página y cómo publicarla en internet.
No necesitas saber programar: casi todo se hace copiando imágenes en una carpeta
o cambiando unas líneas de texto.

> **Para editar los archivos** puedes usar el Bloc de notas de Windows, aunque
> es más cómodo **Visual Studio Code** (gratis, code.visualstudio.com), porque
> colorea el texto y te avisa si falta una coma o una comilla.

---

## Índice

1. [Ver la página en tu computadora](#1-ver-la-página-en-tu-computadora)
2. [Qué hay en cada carpeta](#2-qué-hay-en-cada-carpeta)
3. [Cambiar tu WhatsApp, email o Instagram](#3-cambiar-tu-whatsapp-email-o-instagram)
4. [Poner o cambiar imágenes de la marca](#4-poner-o-cambiar-imágenes-de-la-marca)
5. [Añadir, cambiar o quitar diseños de la galería](#5-añadir-cambiar-o-quitar-diseños-de-la-galería)
6. [Cambiar textos de la página](#6-cambiar-textos-de-la-página)
7. [Cambiar colores](#7-cambiar-colores)
8. [Publicar la página en internet (gratis)](#8-publicar-la-página-en-internet-gratis)
9. [Actualizar la página ya publicada](#9-actualizar-la-página-ya-publicada)
10. [Si algo no funciona](#10-si-algo-no-funciona)

---

## 1. Ver la página en tu computadora

1. Abre la carpeta `C:\WebProyect`.
2. Haz **doble clic en `index.html`**. Se abre en tu navegador (Chrome, Edge…).
3. Cada vez que cambies algo, guarda el archivo y **recarga la página** con `F5`.
   Si no ves el cambio, recarga con `Ctrl + F5` (borra la copia guardada del navegador).

Necesitas internet solo para las tipografías. Sin internet, la página funciona igual
pero con letras de respaldo.

---

## 2. Qué hay en cada carpeta

```
WebProyect/
├── index.html            ← la página (estructura y textos)
├── COMO-EDITAR.md        ← esta guía
├── guia-estilo.html      ← muestra de colores y botones (solo para revisar)
├── css/estilos.css       ← colores, tipografías y diseño
├── js/app.js             ← funcionamiento (galería, WhatsApp, menú)
├── contenido/
│   ├── config.js         ← ✏️ tu WhatsApp, email e Instagram
│   └── disenos.js        ← ✏️ los diseños de la galería
└── imagenes/
    ├── marca/            ← ✏️ avatar, libreta de portada, fotos, fondo, luna
    └── disenos/          ← ✏️ tus ilustraciones y fotos de libretas
```

Lo marcado con ✏️ es lo que vas a editar normalmente.
**No hace falta tocar `js/app.js`.**

---

## 3. Cambiar tu WhatsApp, email o Instagram

Abre `contenido/config.js` y cambia lo que está entre comillas:

```js
whatsapp: ["505", "8635", "1694"],
email: "grephysoza@gmail.com",
instagram: "grephy.stock",
```

- **WhatsApp:** con el código de país (505 = Nicaragua), **escrito en pedazos**
  entre comillas y separados por comas. La página los une sola. Así los programas
  que buscan números en internet no lo encuentran. Ejemplo: el número
  `505 1234 5678` se escribe `["505", "1234", "5678"]`.
  (Ojo: quien te escriba por WhatsApp siempre verá tu número en el chat.)
- **Instagram:** solo el usuario, con o sin `@`.

Al guardar, cambian **todos** los botones de la página a la vez.
Si dejas un dato vacío (`""`), el botón muestra un aviso en lugar de no hacer nada.

---

## 4. Poner o cambiar imágenes de la marca

Copia tus imágenes en `imagenes/marca/` con **exactamente** estos nombres:

| Nombre del archivo | Dónde aparece |
|---|---|
| `avatar-oficial` | Misión y Contáctanos ✅ *ya está puesto* |
| `libreta-portada` | Portada, al lado de GREPHY NOTES ✅ *ya está puesta* (al tocarla abre "El diario de Grephy" en 3D) |
| `nosotros-1` | Acerca de nosotros (foto grande) |
| `nosotros-2` | Acerca de nosotros (foto pequeña) |
| `servicio-separadores` | Servicios: Separadores ✅ *ya está puesta* |
| `servicio-llaveros` | Servicios: Llaveros personalizados ✅ *ya está puesta* |
| `fondo-floral` | Fondo de las secciones rosadas |
| `luna.svg` | Menú, pie de página e ícono de la pestaña |

- La extensión puede ser **.jpg, .png o .webp**: la página encuentra el formato sola.
- Para **reemplazar** una imagen, copia la nueva con el mismo nombre encima de la anterior.
- Mientras pruebas en tu computadora, cada recuadro vacío muestra el nombre del archivo
  que espera. Los visitantes de la página publicada solo ven "Imagen pendiente".
- En `imagenes/marca/LEEME.txt` tienes los tamaños recomendados.

**Avatar oficial:** la página lo muestra siempre tal cual: sin recortes, filtros
ni cambios de color o de proporción.

---

## 5. Añadir, cambiar o quitar diseños de la galería

Todo se hace en `contenido/disenos.js`, que tiene tres partes.

### Paso 1 — Crea la carpeta de la libreta
Cada libreta tiene su propia carpeta en `imagenes/disenos/`, con las páginas
**numeradas en el orden real de la libreta**:

```
imagenes/disenos/libreta-gatitos/
├── 01-portada.jpg          ← la 01 siempre es la portada
├── 02-pertenece-a.png
├── 03-hoja-rayada.png
└── 04-contraportada.png    ← la última siempre es la contraportada
```

- Carpeta en minúsculas, sin espacios ni acentos.
- Números de dos cifras (`01`, `02`…). Lo que va después del número es solo para ti.

### Paso 2 — Regístrala en `imagenes`
```js
imagenes: {
  ...
  "gatitos": { archivo: "libreta-gatitos/01-portada.jpg", texto: "Libreta con ilustración de gatitos" },
},
```
- `"gatitos"` es un nombre corto que tú inventas para usarla después.
- `texto` describe la imagen (lo leen los lectores de pantalla y Google).

### Paso 3 — Añade el diseño en `disenos`
```js
disenos: [
  ...
  {
    id: "libreta-gatitos",
    titulo: "Libreta gatitos",
    descripcion: "Libreta con ilustración original de gatitos jugando.",
    coleccion: "alegre",
    anio: 2026,
    etiquetas: ["gatos", "tierno"],
    imagenes: [
      { imagen: "gatitos", vista: "Frontal" },
    ],
  },
],
```

| Campo | Qué es |
|---|---|
| `id` | Nombre único, en minúsculas y sin espacios. Se usa en el enlace para compartir: `…#diseno=libreta-gatitos` |
| `titulo` | Nombre que se ve en la galería y en el mensaje de WhatsApp |
| `coleccion` | El `id` de una colección de la lista `colecciones` |
| `imagenes` | Una o varias fotos. **La primera** es la que se ve en el mosaico |
| `vista` | Frontal, Trasera, Detalle, En uso, Variante… (lo que quieras) |

### Varias fotos de un mismo diseño
```js
imagenes: [
  { imagen: "gatitos",         vista: "Frontal" },
  { imagen: "gatitos-trasera", vista: "Trasera" },
  { imagen: "gatitos-uso",     vista: "En uso" },
],
```

### Usar la misma imagen en varios diseños
Regístrala **una sola vez** en `imagenes` y escribe su nombre en todos los diseños
que quieras. No copies el archivo dos veces.

### Crear una colección nueva
```js
colecciones: [
  ...
  { id: "navidad", nombre: "Navidad" },
],
```
Una colección sin diseños no aparece en los filtros.

### Quitar un diseño
Borra su bloque completo, desde `{` hasta `},`.

### ⚠️ Cuidado con las comas y las comillas
- Cada bloque termina en `},` (con coma).
- Los textos van entre comillas `"…"`. Si tu texto lleva comillas, usa comillas
  simples dentro: `"Libreta 'especial'"`.
- Si después de un cambio la galería muestra **"⚠️ No se pudo leer contenido/disenos.js"**,
  falta o sobra una coma o una comilla. Revisa lo último que cambiaste.
  (Los visitantes de la página publicada verían "Pronto verás aquí nuestros diseños".)

**Tip:** el diseño "Sailor Moon" que ya está en `disenos.js` te sirve de modelo.
Copia su bloque completo, pégalo debajo y cambia los datos.

### Libreta en 3D (para hojear como un libro)
Funciona mejor con los diseños **planos** de cada página (PNG o WebP, todos del
mismo tamaño), como la libreta "Dan Da Dan".

1. En el diseño, pon las imágenes en orden: **portada primero, contraportada al
   final** y las páginas interiores en medio.
2. Añade `explorar: true,` al diseño. En la galería aparecerá la etiqueta
   **"✦ Ver en 3D"** y el botón **"Explorar la libreta en 3D"**.
3. Opcional, en cada página de la lista `imagenes`:
   - `zoom: true` → pone el botón **Ampliar** (por ejemplo, para un calendario).
   - `campos: [ { texto: "Aquí va tu nombre", x: 27, y: 36, ancho: 53, alto: 11 } ]`
     → recuadros que brillan. `x`, `y`, `ancho` y `alto` son porcentajes de la
     página. Copia los de "Dan Da Dan" y ajústalos.

4. Si las carátulas están impresas **por los dos lados** (por ejemplo, opalina),
   añade `caratulasImpresas: true,`. Entonces la **2.ª imagen** va por dentro de
   la portada y la **penúltima** por dentro de la contraportada. Sin esta línea,
   el interior de las tapas se ve liso.

La libreta 3D se abre en `libreta.html?diseno=id-del-diseno`.

---

## 6. Cambiar textos de la página

Los textos fijos están en `index.html`. Abre el archivo, busca el texto con `Ctrl + F`,
cámbialo y guarda. **Cambia solo el texto, no lo que está entre `<` y `>`.**

| Para cambiar… | Busca en `index.html` |
|---|---|
| Subtítulo de portada | `Libretas personalizadas` |
| Texto de "Acerca de nosotros" | `Nuestra pasión por crear` |
| Texto de la misión | `Queremos inspirar` |
| Textos de los servicios | `Tu diseño favorito`, `Calendarios ilustrados`, `Separadores con brillo`, `Lleva a tu personaje` |
| Mensajes de WhatsApp de los botones | `data-whatsapp="` |
| Pie de página | `hechas con pasión y cuidado` |

Ejemplo de mensaje de WhatsApp de un botón:
```html
data-whatsapp="Hola, me interesa un pedido por lotes"
```

---

## 7. Cambiar colores

Abre `css/estilos.css`. Al principio está la paleta:

```css
--frambuesa:   #A8205A;  /* títulos */
--malva:       #9C3D6A;  /* textos */
--rosa-niebla: #FBEAF0;  /* fondo */
--lila:        #E4B8E8;  /* botón "Conócenos" */
...
```

Cambia el código de color (por ejemplo `#A8205A`) y se actualiza en toda la página.
Puedes elegir colores en Canva o en htmlcolorcodes.com.
Abre `guia-estilo.html` para ver todos los colores y botones juntos.

---

## 8. Publicar la página en internet (gratis)

La opción más fácil es **Netlify Drop**. No necesitas instalar nada.

### Antes de publicar
- Revisa en tu computadora que todo se vea bien.
- `guia-estilo.html` también se publica, pero está marcada para que Google
  no la muestre en sus resultados. Si prefieres que no esté en internet,
  sácala de la carpeta antes de arrastrarla. No afecta a la página principal.

### Publicar por primera vez
1. Entra a **app.netlify.com/drop**.
2. Crea una cuenta gratis (puedes entrar con tu correo de Google).
3. **Arrastra la carpeta `WebProyect` completa** al recuadro de la página.
4. En unos segundos te da una dirección como `https://nombre-raro-123.netlify.app`.
5. Para un nombre más bonito: **Site configuration → Site details → Change site name** →
   escribe `grephynotes` → tu página queda en **`https://grephynotes.netlify.app`**.

### Vista previa con imagen al compartir (recomendado)
Cuando ya tengas tu dirección, haz que al compartir el enlace por WhatsApp o
Instagram salga tu avatar. Abre `index.html` y, debajo de la línea que dice
`og:locale`, añade (cambiando la dirección por la tuya):

```html
<meta property="og:url" content="https://grephynotes.netlify.app/">
<meta property="og:image" content="https://grephynotes.netlify.app/imagenes/marca/avatar-oficial.webp">
```

Luego vuelve a publicar (sección 9).
WhatsApp guarda las vistas previas un tiempo, así que el cambio puede tardar en verse.

### Dominio propio (opcional)
Si quieres `grephynotes.com`, se compra en Namecheap, Porkbun o Cloudflare
(unos $10–15 al año) y se conecta en Netlify en **Domain management → Add a domain**.
Netlify te guía paso a paso y el certificado de seguridad (https) es gratis.

### Otras opciones gratuitas
- **GitHub Pages:** subes la carpeta a un repositorio de GitHub.
- **Vercel:** parecido a Netlify.

---

## 9. Actualizar la página ya publicada

Cada vez que cambies algo (imágenes, diseños, textos):

1. Prueba el cambio en tu computadora (doble clic en `index.html`).
2. Entra a **app.netlify.com** → tu sitio → pestaña **Deploys**.
3. **Arrastra otra vez la carpeta `WebProyect` completa** al recuadro de Deploys.
4. En segundos la página en internet queda actualizada, con la misma dirección.

> Arrastra siempre **la carpeta completa**, no solo el archivo que cambiaste.

---

## 10. Si algo no funciona

| Problema | Solución |
|---|---|
| No veo mi cambio | Recarga con `Ctrl + F5` |
| La imagen no aparece | Revisa que el nombre sea exacto: minúsculas, sin espacios ni acentos, con guiones. El recuadro vacío te muestra el nombre que espera |
| La galería dice "⚠️ No se pudo leer contenido/disenos.js" | Falta o sobra una coma o una comilla en `contenido/disenos.js` |
| Un diseño no aparece | Revisa que su `coleccion` exista en la lista `colecciones` y que el filtro elegido sea "Todas" |
| Un botón de WhatsApp muestra un aviso | Falta tu número en `contenido/config.js` |
| Las letras se ven distintas | No hay internet, y las tipografías vienen de Google Fonts |
| El formulario no envía nada | Es normal: abre WhatsApp con el mensaje y la persona debe tocar «Enviar» allí |

**Truco:** antes de hacer un cambio grande, copia la carpeta `WebProyect` completa
como respaldo (por ejemplo `WebProyect-respaldo`). Si algo sale mal, vuelves a la copia.
