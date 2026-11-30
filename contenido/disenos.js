/* =====================================================================
   Grephy Notes — Lista de diseños de la galería
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para añadir, quitar
   o cambiar diseños. No hace falta tocar index.html ni app.js.

   Tiene tres partes:
     1. COLECCIONES → los grupos que aparecen como filtros.
     2. IMÁGENES    → cada archivo de imagen se registra UNA sola vez.
     3. DISEÑOS     → cada diseño usa una o varias imágenes de la lista.
                      La misma imagen puede usarse en varios diseños
                      sin copiar el archivo.

   Consejos:
     - Cada libreta tiene su propia carpeta dentro de imagenes/disenos/
       (ej: imagenes/disenos/sailor-moon/) con las páginas numeradas en
       orden: 01-portada, 02-..., y la última es la contraportada.
     - Los "id" van en minúsculas, sin espacios ni acentos (ej: "sailor-moon").
     - Respeta las comas y las comillas: cada bloque termina en "},".
     - Los diseños se muestran en el mismo orden en que están aquí.
   ===================================================================== */

window.GREPHY_GALERIA = {

  /* -------------------------------------------------------------------
     1. COLECCIONES
     ------------------------------------------------------------------- */
  colecciones: [
    { id: "originales", nombre: "Originales Grephy" },
    { id: "anime",   nombre: "Anime" },
    { id: "floral",  nombre: "Floral" },
    { id: "alegre",  nombre: "Alegre" },
    { id: "bocetos", nombre: "Bocetos" },
    { id: "empresariales", nombre: "Empresariales" },
  ],

  /* -------------------------------------------------------------------
     2. IMÁGENES (biblioteca)
        id      → nombre corto para usarla en los diseños
        archivo → carpeta/archivo dentro de imagenes/disenos/
                  (ej: "sailor-moon/01-portada.webp")
        texto   → descripción breve (la leen los lectores de pantalla y Google)
     ------------------------------------------------------------------- */
  imagenes: {
    "diario-portada":       { archivo: "diario-grephy/01-portada.webp",        texto: "Portada de El diario de Grephy, con el personaje de Grephy sonriente entre corazones rosados" },
    "diario-pertenece":     { archivo: "diario-grephy/03-pertenece-a.png",       texto: "Página «Pertenece a» con espacio para nombre y teléfono, Grephy y su conejito" },
    "diario-rayada":        { archivo: "diario-grephy/04-hoja-rayada.png",     texto: "Hoja rayada con espacio para la fecha, corazones y Grephy en marca de agua" },
    "diario-corazones":     { archivo: "diario-grephy/02-hoja-de-corazones.png",  texto: "Página decorada con corazones rosados" },
    "diario-conejito":      { archivo: "diario-grephy/06-contraportada.webp",       texto: "Contraportada con el conejito de Grephy con alas y boina entre corazones y el código de Instagram grephy.stock" },
    "diario-celebrando":    { archivo: "diario-grephy/05-grephy-celebrando.webp",     texto: "Interior de la contraportada con Grephy celebrando y los códigos de Instagram grephy.stock y grephytsukino" },

    "sailor-portada":      { archivo: "sailor-moon/01-portada.webp",          texto: "Portada con el logo Grephy Notes e ilustración de Sailor Moon entre estrellas de colores y flores amarillas" },
    "sailor-pertenece":    { archivo: "sailor-moon/02-pertenece-a.png",         texto: "Página «Pertenece a» con espacio para nombre y teléfono, estrellas rosadas y el conejito de Grephy" },
    "sailor-cuadriculada": { archivo: "sailor-moon/03-hoja-cuadriculada.png", texto: "Hoja cuadriculada con espacio para la fecha, un conejito amarillo y un lápiz" },
    "sailor-flores":       { archivo: "sailor-moon/04-hoja-lisa.png",       texto: "Hoja lisa con flores amarillas y puntos verdes en las esquinas" },
    "sailor-conejito":     { archivo: "sailor-moon/05-hoja-con-conejito.png",     texto: "Hoja lisa con flores amarillas y el conejito de Grephy con boina" },
    "sailor-contraportada":{ archivo: "sailor-moon/06-contraportada.png",     texto: "Contraportada con el personaje de Grephy entre estrellas de colores y el logo GREPHY" },

    "dandadan-tapa":        { archivo: "dan-da-dan/01-portada.png",               texto: "Portada de la libreta Dan Da Dan con el logo Grephy Notes y Okarun y Momo dibujados en líneas sobre un degradado amarillo y rosado" },
    "dandadan-portada":     { archivo: "dan-da-dan/02-pagina-de-titulo.webp",           texto: "Página de título «Dan Da Dan Libreta» con Okarun y Momo en estilo chibi, fondo de burbujas de colores, ovnis y corazones" },
    "dandadan-pertenece":   { archivo: "dan-da-dan/03-pertenece-a.webp",         texto: "Página «Pertenece a» con espacio para nombre y teléfono, con gatos de fondo" },
    "dandadan-calendario":  { archivo: "dan-da-dan/04-calendario.webp",        texto: "Página de calendario 2025 con los doce meses en colores pastel" },
    "dandadan-rayada":      { archivo: "dan-da-dan/05-hoja-rayada.png",        texto: "Hoja rayada con marco naranja, ovnis, corazones y los personajes en marca de agua" },
    "dandadan-lisa":        { archivo: "dan-da-dan/06-hoja-lisa.png",          texto: "Hoja lisa con marco naranja, ovnis, corazones y los personajes en marca de agua" },
    "dandadan-gatos":       { archivo: "dan-da-dan/07-ilustracion-gatos.webp", texto: "Página ilustrada con dos gatos bailando y el logo Dan Da Dan" },
    "dandadan-turbo":       { archivo: "dan-da-dan/08-ilustracion-turbo.webp", texto: "Página ilustrada con un gato en tonos rosa y turquesa y el logo Dan Da Dan" },
    "dandadan-trasera":     { archivo: "dan-da-dan/09-pagina-de-grephy.webp",     texto: "Página final con el personaje de Grephy, su conejito y el logo GREPHY entre burbujas de colores, ovnis y corazones" },
    "dandadan-tapa-tras":   { archivo: "dan-da-dan/10-contraportada.png",       texto: "Contraportada de la libreta Dan Da Dan con Grephy, su conejito y el logo GREPHY sobre un corazón rojo y un degradado amarillo y rosado" },

    "emp-portada":        { archivo: "libreta-empresarial/01-portada.png",          texto: "Portada de una libreta empresarial: cuadros verdes, líneas de circuito, el logo GREPHY y un recuadro para el logo de tu empresa" },
    "emp-pertenece":      { archivo: "libreta-empresarial/02-pertenece-a.png",      texto: "Página «Pertenece a» con espacios para nombre, contacto y correo electrónico, un recuadro para tu logo y una paleta de pickleball" },
    "emp-decorada":       { archivo: "libreta-empresarial/03-pagina-decorada.png",  texto: "Página decorada con cuadros verdes, líneas de circuito y una paleta de pickleball" },
    "emp-calendario":     { archivo: "libreta-empresarial/04-calendario.png",       texto: "Calendario 2025 con los doce meses, cuadros verdes, líneas de circuito y una paleta de pickleball en marca de agua" },
    "emp-eventos":        { archivo: "libreta-empresarial/05-eventos.png",          texto: "Página de eventos de abril a julio con notas sujetas con clip y un recuadro para tu logo" },
    "emp-logo":           { archivo: "libreta-empresarial/06-pagina-para-logo.png", texto: "Página con líneas de circuito, cuadros verdes y un recuadro grande para el logo de tu empresa" },
    "emp-rayada":         { archivo: "libreta-empresarial/07-hoja-rayada.png",      texto: "Hoja rayada con espacio para título y fecha, una paleta de pickleball y un recuadro pequeño para tu logo" },
    "emp-notas":          { archivo: "libreta-empresarial/08-notas.png",            texto: "Página de notas con secciones No olvidar, Importante, Recordar y Pendientes, y un recuadro pequeño para tu logo" },
    "emp-grephy":         { archivo: "libreta-empresarial/09-pagina-de-grephy.png", texto: "Página con el personaje de Grephy, su conejito y el logo GREPHY entre cuadros verdes y líneas de circuito" },
    "emp-contraportada":  { archivo: "libreta-empresarial/10-contraportada.png",    texto: "Contraportada de la libreta empresarial: cuadros verdes, líneas de circuito, un recuadro para tu logo y el código de Instagram grephy.stock" },
  },

  /* -------------------------------------------------------------------
     3. DISEÑOS
        titulo      → nombre del diseño
        descripcion → texto que aparece al abrirlo
        coleccion   → id de una colección de la lista de arriba
        anio        → año en que lo creaste
        etiquetas   → palabras clave (las que quieras)
        imagenes    → lista de fotos; la primera es la portada del diseño
                      vista: Frontal, Trasera, Detalle, En uso, Variante...
        proporcion  → (opcional) forma del recuadro mientras falta la imagen
     ------------------------------------------------------------------- */
  disenos: [
    {
      id: "diario-grephy",
      titulo: "El diario de Grephy",
      descripcion: "Libreta original de Grephy Notes, con el personaje de Grephy entre corazones rosados. Las carátulas son de opalina impresa por los dos lados: por dentro de la portada hay corazones y por dentro de la contraportada Grephy te invita a seguirla en Instagram. Trae página «Pertenece a» y hojas rayadas con espacio para la fecha. En la contraportada, el conejito de Grephy con alas.",
      coleccion: "originales",
      anio: 2026,
      etiquetas: ["original", "grephy", "corazones", "rayada", "diario"],
      imagenes: [
        { imagen: "diario-portada",       vista: "Portada" },
        { imagen: "diario-corazones",     vista: "Hoja de corazones" },
        { imagen: "diario-pertenece",     vista: "Pertenece a",
          // Recuadros que brillan en la libreta 3D (posición en % de la página)
          campos: [
            { texto: "Aquí va tu nombre",   x: 18.2, y: 32.7, ancho: 63.4, alto: 10.6, pastilla: true },
            { texto: "Aquí va tu teléfono", x: 18.2, y: 57.7, ancho: 63.4, alto: 10.6, pastilla: true },
          ] },
        { imagen: "diario-rayada",        vista: "Hoja rayada" },
        { imagen: "diario-celebrando",    vista: "Grephy celebrando" },
        { imagen: "diario-conejito",      vista: "Contraportada" },
      ],
      proporcion: "1545/2000",
      explorar: true,   // se puede ver en 3D en libreta.html
      // Opalina impresa por los dos lados: la 2.ª imagen va por dentro de
      // la portada y la penúltima por dentro de la contraportada.
      caratulasImpresas: true,
    },
    {
      id: "sailor-moon",
      titulo: "Sailor Moon",
      descripcion: "Libreta con portada de Sailor Moon entre estrellas de colores y flores amarillas, con el logo Grephy Notes. Por dentro trae página «Pertenece a», hojas cuadriculadas con espacio para la fecha y hojas lisas con flores y el conejito de Grephy. En la contraportada aparece el personaje de Grephy.",
      coleccion: "anime",
      anio: 2026,
      etiquetas: ["anime", "sailor moon", "cuadriculada", "flores"],
      imagenes: [
        { imagen: "sailor-portada",       vista: "Portada" },
        { imagen: "sailor-pertenece",     vista: "Pertenece a",
          // Recuadros que brillan en la libreta 3D (posición en % de la página)
          campos: [
            { texto: "Aquí va tu nombre",   x: 17.6, y: 31.4, ancho: 67.3, alto: 11.5, pastilla: true },
            { texto: "Aquí va tu teléfono", x: 16.6, y: 58.8, ancho: 67.2, alto: 11.4, pastilla: true },
          ] },
        { imagen: "sailor-cuadriculada",  vista: "Hoja cuadriculada", zoom: true },
        { imagen: "sailor-flores",        vista: "Hoja lisa" },
        { imagen: "sailor-conejito",      vista: "Hoja con conejito" },
        { imagen: "sailor-contraportada", vista: "Contraportada" },
      ],
      proporcion: "1545/2000",
      explorar: true,   // se puede ver en 3D en libreta.html
    },
    {
      id: "dan-da-dan",
      titulo: "Dan Da Dan",
      descripcion: "Libreta con portada de Okarun y Momo dibujados en líneas sobre un degradado amarillo y rosado, con el logo Grephy Notes. Por dentro trae página de título con los personajes en estilo chibi, página «Pertenece a», calendario, hojas rayadas y lisas con marco de ovnis y corazones, y páginas ilustradas con los gatos de la serie. En la contraportada aparece Grephy con su conejito sobre un corazón rojo.",
      coleccion: "anime",
      anio: 2026,
      etiquetas: ["anime", "dan da dan", "ovnis", "rayada", "calendario"],
      imagenes: [
        { imagen: "dandadan-tapa",       vista: "Portada" },
        { imagen: "dandadan-portada",    vista: "Página de título" },
        { imagen: "dandadan-pertenece",  vista: "Pertenece a",
          // Recuadros que brillan en la libreta 3D (posición en % de la página)
          campos: [
            { texto: "Aquí va tu nombre",   x: 26.9, y: 36.4, ancho: 53.4, alto: 11.4 },
            { texto: "Aquí va tu teléfono", x: 27.5, y: 62.2, ancho: 53.7, alto: 11.5 },
          ] },
        { imagen: "dandadan-calendario", vista: "Calendario", zoom: true },   // botón "Ampliar"
        { imagen: "dandadan-rayada",     vista: "Hoja rayada" },
        { imagen: "dandadan-lisa",       vista: "Hoja lisa" },
        { imagen: "dandadan-gatos",      vista: "Ilustración" },
        { imagen: "dandadan-turbo",      vista: "Ilustración" },
        { imagen: "dandadan-trasera",    vista: "Página de Grephy" },
        { imagen: "dandadan-tapa-tras",  vista: "Contraportada" },
      ],
      proporcion: "27/40",
      explorar: true,   // se puede ver en 3D en libreta.html
    },
    {
      id: "libreta-empresarial",
      titulo: "Libreta empresarial",
      descripcion: "Libreta diseñada para empresas, con tu logo y los colores de tu marca. Este ejemplo, en verdes con líneas de circuito y paletas de pickleball, trae página «Pertenece a» con nombre, contacto y correo, calendario, página de eventos por mes, hojas rayadas con fecha y una página de notas con No olvidar, Importante, Recordar y Pendientes. Los recuadros «Tu logo aquí» muestran dónde va tu marca.",
      coleccion: "empresariales",
      anio: 2025,
      etiquetas: ["empresarial", "logo", "marca", "calendario", "rayada"],
      imagenes: [
        { imagen: "emp-portada",       vista: "Portada" },
        { imagen: "emp-pertenece",     vista: "Pertenece a",
          // Recuadros que brillan en la libreta 3D (posición en % de la página)
          campos: [
            { texto: "Aquí va tu nombre",   x: 15.9, y: 29.0, ancho: 68.3, alto: 6.9, pastilla: true },
            { texto: "Aquí va tu teléfono", x: 15.9, y: 46.9, ancho: 68.3, alto: 6.9, pastilla: true },
            { texto: "Aquí va tu correo",   x: 15.9, y: 64.7, ancho: 68.3, alto: 6.9, pastilla: true },
          ] },
        { imagen: "emp-decorada",      vista: "Página decorada" },
        { imagen: "emp-calendario",    vista: "Calendario", zoom: true },
        { imagen: "emp-eventos",       vista: "Eventos" },
        { imagen: "emp-logo",          vista: "Página para tu logo" },
        { imagen: "emp-rayada",        vista: "Hoja rayada" },
        { imagen: "emp-notas",         vista: "Notas" },
        { imagen: "emp-grephy",        vista: "Página de Grephy" },
        { imagen: "emp-contraportada", vista: "Contraportada" },
      ],
      proporcion: "1333/2000",
      explorar: true,   // se puede ver en 3D en libreta.html
    },
  ],
};
