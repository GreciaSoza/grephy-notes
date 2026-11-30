/* =====================================================================
   Grephy Notes — Funcionamiento de la página
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Menú en celular ---------- */
  var boton = document.querySelector(".menu__boton");
  var enlaces = document.getElementById("menu-enlaces");

  if (boton && enlaces) {
    boton.addEventListener("click", function () {
      var abierto = enlaces.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
      boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    // Al tocar una sección, se cierra el menú
    enlaces.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        enlaces.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
        boton.setAttribute("aria-label", "Abrir menú");
      }
    });
  }

  /* ---------- Imágenes pendientes ----------
     1. Si no encuentra la imagen con su extensión, prueba sola las
        demás (.jpg, .png, .webp, .jpeg). Así da igual en qué formato
        la descargues de Canva, mientras el nombre sea el correcto.
     2. Si no existe en ningún formato, se oculta y queda visible el
        recuadro "Imagen pendiente".
     3. Mientras pruebas la página en tu computadora, el recuadro
        muestra además el nombre exacto del archivo que espera.        */
  var EXTENSIONES = ["jpg", "png", "webp", "jpeg"];
  var enPruebas = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  function vigilarImagen(img) {
    var original = img.getAttribute("src") || "";
    var partes = original.match(/^(.*)\.([a-z0-9]+)$/i);
    var pendientes = partes
      ? EXTENSIONES.filter(function (x) { return x !== partes[2].toLowerCase(); })
      : [];

    function marcar() {
      img.classList.add("imagen-rota");
      var marco = img.closest(".marco-imagen");
      if (enPruebas && marco && !marco.hasAttribute("data-archivo")) {
        var base = marco.getAttribute("data-pendiente") || "Imagen pendiente";
        marco.setAttribute("data-archivo", original);
        marco.setAttribute("data-pendiente", base + "\n\n" + original);
      }
    }

    function siguiente() {
      if (pendientes.length) {
        img.src = partes[1] + "." + pendientes.shift();
      } else {
        marcar();
      }
    }

    // Cuando la imagen carga, se quita el aviso "pendiente" de su recuadro
    // (importante en imágenes con fondo transparente, como el avatar)
    function cargada() {
      img.classList.remove("imagen-rota");
      var marco = img.closest(".marco-imagen");
      if (marco) marco.classList.add("cargada");
    }

    img.addEventListener("error", siguiente);
    img.addEventListener("load", cargada);
    if (img.complete && img.naturalWidth > 0) cargada();
    else if (img.complete && original) siguiente();
  }
  document.querySelectorAll(".marco-imagen img").forEach(vigilarImagen);

  /* =================================================================
     GALERÍA DE DISEÑOS
     Lee contenido/disenos.js y construye el mosaico, los filtros,
     la vista por colección y la ventana de detalle.
     ================================================================= */
  var datos = window.GREPHY_GALERIA || { colecciones: [], imagenes: {}, disenos: [] };
  var CARPETA = "imagenes/disenos/";

  var galeria   = document.getElementById("galeria");
  var filtrosEl = document.getElementById("galeria-filtros");
  var detalle   = document.getElementById("detalle");

  var estado = { coleccion: "todas", vista: "mosaico", visibles: [], actual: -1 };

  /* ---------- Utilidades ---------- */
  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }

  function nombreColeccion(id) {
    for (var i = 0; i < datos.colecciones.length; i++) {
      if (datos.colecciones[i].id === id) return datos.colecciones[i].nombre;
    }
    return id || "";
  }

  // Busca una imagen de la biblioteca por su id
  function imagenDe(ref) {
    var img = datos.imagenes[ref && ref.imagen];
    if (!img) {
      console.warn("Grephy Notes: la imagen '" + (ref && ref.imagen) + "' no está registrada en contenido/disenos.js");
      return { src: "", texto: "" };
    }
    return { src: CARPETA + img.archivo, texto: img.texto || "" };
  }

  // Crea un recuadro con su imagen. Cuando la imagen carga, el recuadro
  // toma la forma real de la imagen (nunca se recorta el arte).
  function marcoConImagen(ref, proporcion, extraClase) {
    var marco = crear("div", "marco-imagen" + (extraClase ? " " + extraClase : ""));
    marco.style.setProperty("--proporcion", proporcion || "3/4");
    var info = imagenDe(ref);
    if (info.src) {
      var img = crear("img");
      img.src = info.src;
      img.alt = info.texto;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("load", function () {
        if (img.naturalWidth) marco.style.setProperty("--proporcion", img.naturalWidth + "/" + img.naturalHeight);
        marco.classList.add("cargada");
      });
      marco.appendChild(img);
      vigilarImagen(img);
    }
    return marco;
  }

  /* ---------- Tarjeta de un diseño ---------- */
  // Con explorar: true, la tarjeta abre directo la libreta 3D y la vista
  // de fotos queda como opción (botón "Ver fotos"). Sin 3D, abre las fotos.
  function tarjeta(diseno) {
    var caja = crear("div", "obra");
    var fotos = diseno.imagenes ? diseno.imagenes.length : 0;
    var principal;

    if (diseno.explorar) {
      principal = crear("a", "obra__enlace");
      principal.href = "libreta.html?diseno=" + encodeURIComponent(diseno.id);
      principal.setAttribute("aria-label", "Ver " + diseno.titulo + " en 3D");
    } else {
      principal = crear("button", "obra__enlace obra__enlace--fotos");
      principal.type = "button";
      principal.setAttribute("aria-label", "Ver fotos de " + diseno.titulo);
      principal.addEventListener("click", function () { abrirDetalle(diseno.id); });
    }

    var marco = marcoConImagen(diseno.imagenes && diseno.imagenes[0], diseno.proporcion);
    marco.setAttribute("data-pendiente", diseno.titulo + "\n(imagen pendiente)");
    principal.appendChild(marco);

    var pie = crear("span", "obra__pie");
    pie.appendChild(crear("span", "obra__titulo", diseno.titulo));
    pie.appendChild(crear("span", "obra__coleccion", nombreColeccion(diseno.coleccion)));
    principal.appendChild(pie);

    if (diseno.explorar) {
      // En celular se acorta a "✦ 3D" (el texto largo se oculta por CSS)
      var insignia = crear("span", "obra__3d", "✦ ");
      insignia.appendChild(crear("span", "obra__largo", "Ver en "));
      insignia.appendChild(document.createTextNode("3D"));
      principal.appendChild(insignia);
    }
    caja.appendChild(principal);

    if (diseno.explorar && fotos) {
      var verFotos = crear("button", "obra__fotos", "📷 ");
      verFotos.appendChild(crear("span", "obra__largo", "Ver "));
      verFotos.appendChild(document.createTextNode("fotos"));
      verFotos.type = "button";
      verFotos.setAttribute("aria-label", "Ver las " + fotos + " fotos de " + diseno.titulo);
      verFotos.addEventListener("click", function () { abrirDetalle(diseno.id); });
      caja.appendChild(verFotos);
    } else if (fotos > 1) {
      principal.appendChild(crear("span", "obra__cantidad", fotos + " fotos"));
    }
    return caja;
  }

  /* ---------- Filtros por colección ---------- */
  function pintarFiltros() {
    filtrosEl.innerHTML = "";
    var opciones = [{ id: "todas", nombre: "Todas" }].concat(datos.colecciones);
    opciones.forEach(function (c) {
      // Solo se muestran colecciones que tengan al menos un diseño
      if (c.id !== "todas" && !datos.disenos.some(function (d) { return d.coleccion === c.id; })) return;
      var b = crear("button", "filtro" + (estado.coleccion === c.id ? " activo" : ""), c.nombre);
      b.type = "button";
      b.setAttribute("aria-pressed", estado.coleccion === c.id ? "true" : "false");
      b.addEventListener("click", function () {
        estado.coleccion = c.id;
        pintarFiltros();
        pintarGaleria();
      });
      filtrosEl.appendChild(b);
    });
  }

  /* ---------- Mosaico o vista por colección ---------- */
  function pintarGaleria() {
    galeria.innerHTML = "";

    estado.visibles = datos.disenos.filter(function (d) {
      return estado.coleccion === "todas" || d.coleccion === estado.coleccion;
    });

    if (!estado.visibles.length) {
      galeria.appendChild(crear("p", "centrado", "Todavía no hay diseños en esta colección."));
      return;
    }

    if (estado.vista === "mosaico") {
      var mosaico = crear("div", "galeria");
      estado.visibles.forEach(function (d) { mosaico.appendChild(tarjeta(d)); });
      galeria.appendChild(mosaico);
      return;
    }

    // Vista por colección: un bloque por cada colección
    var ordenados = [];
    datos.colecciones.forEach(function (c) {
      var deEsta = estado.visibles.filter(function (d) { return d.coleccion === c.id; });
      if (!deEsta.length) return;
      ordenados = ordenados.concat(deEsta);

      var bloque = crear("section", "coleccion");
      var cabecera = crear("div", "coleccion__cabecera");
      cabecera.appendChild(crear("h3", "coleccion__titulo", c.nombre));
      cabecera.appendChild(crear("span", "coleccion__cuenta", deEsta.length + (deEsta.length === 1 ? " diseño" : " diseños")));
      bloque.appendChild(cabecera);

      var fila = crear("div", "coleccion__fila");
      deEsta.forEach(function (d) { fila.appendChild(tarjeta(d)); });
      bloque.appendChild(fila);
      galeria.appendChild(bloque);
    });
    // Las flechas del detalle siguen el orden en pantalla
    estado.visibles = ordenados;
  }

  /* ---------- Cambiar entre Mosaico y Por colección ---------- */
  document.querySelectorAll(".vista-boton").forEach(function (b) {
    b.addEventListener("click", function () {
      estado.vista = b.getAttribute("data-vista");
      document.querySelectorAll(".vista-boton").forEach(function (o) {
        var activo = o === b;
        o.classList.toggle("activo", activo);
        o.setAttribute("aria-pressed", activo ? "true" : "false");
      });
      pintarGaleria();
    });
  });

  /* =================================================================
     VENTANA DE DETALLE
     ================================================================= */
  function porId(id) {
    for (var i = 0; i < datos.disenos.length; i++) if (datos.disenos[i].id === id) return datos.disenos[i];
    return null;
  }

  function mostrarFoto(diseno, indice) {
    var principal = document.getElementById("detalle-principal");
    var ref = diseno.imagenes[indice];
    var info = imagenDe(ref);

    principal.innerHTML = "";
    principal.classList.remove("cargada");
    principal.removeAttribute("data-archivo");
    function fijarForma(ancho, alto) {
      principal.style.setProperty("--proporcion", ancho + "/" + alto);
      principal.style.setProperty("--proporcion-num", String(ancho / alto));
    }
    var partes = String(diseno.proporcion || "3/4").split("/");
    fijarForma(parseFloat(partes[0]) || 3, parseFloat(partes[1]) || 4);
    principal.setAttribute("data-pendiente", (ref && ref.vista ? ref.vista + " — " : "") + "imagen pendiente");

    if (info.src) {
      var img = crear("img");
      img.src = info.src;
      img.alt = info.texto;
      img.addEventListener("load", function () {
        if (img.naturalWidth) fijarForma(img.naturalWidth, img.naturalHeight);
        principal.classList.add("cargada");
      });
      principal.appendChild(img);
      vigilarImagen(img);
    }

    document.querySelectorAll("#detalle-miniaturas .miniatura").forEach(function (m, i) {
      m.classList.toggle("activo", i === indice);
      m.setAttribute("aria-current", i === indice ? "true" : "false");
    });
  }

  function abrirDetalle(id) {
    var diseno = porId(id);
    if (!diseno || !detalle) return;

    estado.actual = estado.visibles.indexOf(diseno);

    document.getElementById("detalle-coleccion").textContent = nombreColeccion(diseno.coleccion);
    document.getElementById("detalle-titulo").textContent = diseno.titulo;
    document.getElementById("detalle-anio").textContent = diseno.anio ? String(diseno.anio) : "";
    document.getElementById("detalle-descripcion").textContent = diseno.descripcion || "";

    var etiquetas = document.getElementById("detalle-etiquetas");
    etiquetas.innerHTML = "";
    (diseno.etiquetas || []).forEach(function (t) { etiquetas.appendChild(crear("span", "etiqueta", t)); });

    // Miniaturas (solo si hay más de una foto)
    var miniaturas = document.getElementById("detalle-miniaturas");
    miniaturas.innerHTML = "";
    var fotos = diseno.imagenes || [];
    if (fotos.length > 1) {
      fotos.forEach(function (ref, i) {
        var m = crear("button", "miniatura");
        m.type = "button";
        m.setAttribute("aria-label", "Ver foto: " + (ref.vista || "foto " + (i + 1)));
        m.appendChild(marcoConImagen(ref, "1/1"));
        m.appendChild(crear("span", "miniatura__vista", ref.vista || ""));
        m.addEventListener("click", function () { mostrarFoto(diseno, i); });
        miniaturas.appendChild(m);
      });
    }
    mostrarFoto(diseno, 0);

    // Botón para abrir la libreta en 3D (solo si el diseño tiene explorar: true)
    var explorar = document.getElementById("detalle-explorar");
    if (explorar) {
      explorar.hidden = !diseno.explorar;
      explorar.href = "libreta.html?diseno=" + encodeURIComponent(diseno.id);
    }

    // Botón de pedido: lleva el nombre del diseño en el mensaje
    var pedir = document.getElementById("detalle-pedir");
    pedir.setAttribute("data-whatsapp", "Hola, me interesa el diseño \"" + diseno.titulo + "\"");
    document.dispatchEvent(new CustomEvent("grephy:whatsapp-actualizado"));

    // Flechas: solo si hay más de un diseño visible
    var hayVarios = estado.visibles.length > 1 && estado.actual !== -1;
    detalle.querySelectorAll(".detalle__flecha").forEach(function (f) { f.hidden = !hayVarios; });

    if (!detalle.open) detalle.showModal();
    document.body.classList.add("sin-scroll");

    // Enlace para compartir este diseño: index.html#diseno=sailor-moon
    history.replaceState(null, "", "#diseno=" + encodeURIComponent(diseno.id));
  }

  function cerrarDetalle() {
    if (detalle.open) detalle.close();
  }

  function moverDetalle(paso) {
    if (estado.actual === -1 || !estado.visibles.length) return;
    var n = estado.visibles.length;
    var siguiente = (estado.actual + paso + n) % n;
    abrirDetalle(estado.visibles[siguiente].id);
  }

  if (detalle) {
    detalle.addEventListener("close", function () {
      document.body.classList.remove("sin-scroll");
      history.replaceState(null, "", location.pathname + location.search + "#disenos");
    });

    // Cerrar con la X o tocando fuera de la ventana
    detalle.addEventListener("click", function (e) {
      if (e.target.closest("[data-cerrar]") || e.target === detalle) cerrarDetalle();
      var flecha = e.target.closest("[data-mover]");
      if (flecha) moverDetalle(parseInt(flecha.getAttribute("data-mover"), 10));
    });

    // Flechas del teclado para pasar de diseño (Esc cierra solo)
    detalle.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") moverDetalle(1);
      if (e.key === "ArrowLeft") moverDetalle(-1);
    });

    // Deslizar con el dedo en el celular
    var inicioX = null;
    detalle.addEventListener("touchstart", function (e) { inicioX = e.touches[0].clientX; }, { passive: true });
    detalle.addEventListener("touchend", function (e) {
      if (inicioX === null) return;
      var dx = e.changedTouches[0].clientX - inicioX;
      if (Math.abs(dx) > 60) moverDetalle(dx < 0 ? 1 : -1);
      inicioX = null;
    });
  }

  /* ---------- Arranque ---------- */
  if (galeria && filtrosEl && !window.GREPHY_GALERIA) {
    // contenido/disenos.js tiene un error (casi siempre una coma o comilla)
    galeria.innerHTML = "";
    galeria.appendChild(crear("p", "centrado aviso-galeria", enPruebas
      ? "⚠️ No se pudo leer contenido/disenos.js. Revisa que no falte ni sobre una coma o una comilla en lo último que cambiaste."
      : "Pronto verás aquí nuestros diseños."));
  } else if (galeria && filtrosEl) {
    pintarFiltros();
    pintarGaleria();

    // Si alguien abre un enlace compartido (#diseno=...), se abre ese diseño
    var coincidencia = location.hash.match(/^#diseno=(.+)$/);
    if (coincidencia) abrirDetalle(decodeURIComponent(coincidencia[1]));
  }

  /* =================================================================
     WHATSAPP, EMAIL E INSTAGRAM
     Todos los datos salen de contenido/config.js
     ================================================================= */
  var config = window.GREPHY_CONFIG || {};
  // El número viene en pedazos (o como texto); se unen y se dejan solo dígitos
  var numero = [].concat(config.whatsapp || "").join("").replace(/\D/g, "");
  var email = String(config.email || "").trim();
  var instagram = String(config.instagram || "").trim().replace(/^@/, "");

  function enlaceWhatsApp(mensaje) {
    return "https://wa.me/" + numero + (mensaje ? "?text=" + encodeURIComponent(mensaje) : "");
  }

  function avisoFalta(dato) {
    alert("Falta configurar " + dato + " en el archivo contenido/config.js");
  }

  // Cada elemento con data-whatsapp="mensaje" es un botón al chat.
  // El enlace real (con el número) se pone SOLO cuando alguien pasa el
  // cursor, toca o enfoca el botón: así el número no queda escrito en la
  // página para los programas que rastrean números.
  function armar(el) {
    if (numero) el.href = enlaceWhatsApp(el.getAttribute("data-whatsapp"));
  }
  function actualizarWhatsApp() {
    document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
      el.href = "#whatsapp";
      el.target = "_blank";
      el.rel = "noopener";
    });
  }
  actualizarWhatsApp();
  ["pointerover", "pointerdown", "focusin", "click"].forEach(function (tipo) {
    document.addEventListener(tipo, function (e) {
      var el = e.target.closest && e.target.closest("[data-whatsapp]");
      if (el) armar(el);
    }, { capture: true, passive: tipo !== "click" });
  });
  // La ventana de detalle avisa cuando cambia de diseño
  document.addEventListener("grephy:whatsapp-actualizado", actualizarWhatsApp);

  // Enlaces de email e Instagram
  // El email abre un menú pequeño: Gmail, la app de correo o copiar la
  // dirección. Así funciona aunque la computadora no tenga una app de
  // correo configurada (en ese caso "mailto:" no hace nada).
  var asunto = config.asuntoEmail || "";
  document.querySelectorAll('[data-enlace="email"]').forEach(function (el) {
    if (!email) return;
    el.href = "mailto:" + email + "?subject=" + encodeURIComponent(asunto);
    el.setAttribute("aria-haspopup", "true");
    el.setAttribute("aria-expanded", "false");

    var menu = document.createElement("div");
    menu.className = "correo-menu";
    menu.hidden = true;
    menu.innerHTML =
      '<p class="correo-menu__direccion"></p>' +
      '<a class="correo-menu__opcion" target="_blank" rel="noopener" data-correo="gmail">Escribir desde Gmail</a>' +
      '<a class="correo-menu__opcion" data-correo="app">Abrir mi app de correo</a>' +
      '<button type="button" class="correo-menu__opcion" data-correo="copiar">Copiar el correo</button>';
    menu.querySelector(".correo-menu__direccion").textContent = email;
    menu.querySelector('[data-correo="gmail"]').href =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email) + "&su=" + encodeURIComponent(asunto);
    menu.querySelector('[data-correo="app"]').href = el.href;
    el.insertAdjacentElement("afterend", menu);
    el.parentNode.classList.add("correo-contenedor");

    function cerrar() { menu.hidden = true; el.setAttribute("aria-expanded", "false"); }
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var abrir = menu.hidden;
      menu.hidden = !abrir;
      el.setAttribute("aria-expanded", abrir ? "true" : "false");
      if (abrir) menu.querySelector(".correo-menu__opcion").focus({ preventScroll: true });
    });
    menu.addEventListener("click", function (e) {
      var opcion = e.target.closest("[data-correo]");
      if (!opcion) return;
      if (opcion.getAttribute("data-correo") === "copiar") {
        var listo = function () {
          opcion.textContent = "¡Copiado! ✓";
          setTimeout(function () { opcion.textContent = "Copiar el correo"; cerrar(); }, 1600);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(listo, function () { prompt("Copia el correo:", email); });
        } else {
          prompt("Copia el correo:", email);   // respaldo si el navegador no deja copiar
        }
      } else {
        setTimeout(cerrar, 300);
      }
    });
    document.addEventListener("click", function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !el.contains(e.target)) cerrar();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { cerrar(); el.focus(); }
    });
  });
  document.querySelectorAll('[data-enlace="instagram"]').forEach(function (el) {
    if (instagram) el.href = "https://www.instagram.com/" + encodeURIComponent(instagram) + "/";
  });

  // Si falta algún dato, el botón avisa en vez de no hacer nada
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-whatsapp], [data-enlace]");
    if (!el) return;
    var tipo = el.hasAttribute("data-whatsapp") ? "whatsapp" : el.getAttribute("data-enlace");
    var falta =
      (tipo === "whatsapp" && !numero) ||
      (tipo === "email" && !email) ||
      (tipo === "instagram" && !instagram);
    if (falta) {
      e.preventDefault();
      avisoFalta(tipo === "whatsapp" ? "tu número de WhatsApp" : tipo === "email" ? "tu email" : "tu usuario de Instagram");
    }
  });

  /* =================================================================
     FORMULARIO DE CONTACTO → se envía como mensaje de WhatsApp
     ================================================================= */
  var formulario = document.getElementById("formulario-contacto");
  if (formulario) {
    var aviso = document.getElementById("formulario-aviso");
    var conservarAviso = false;

    function mostrarAviso(texto, tipo) {
      aviso.textContent = texto;
      aviso.className = "formulario__aviso" + (tipo ? " " + tipo : "");
    }

    formulario.addEventListener("submit", function (e) {
      e.preventDefault();

      var campos = {
        nombre:   formulario.elements.nombre,
        contacto: formulario.elements.contacto,
        consulta: formulario.elements.consulta,
      };
      var primeroVacio = null;
      Object.keys(campos).forEach(function (k) {
        var vacio = !campos[k].value.trim();
        campos[k].classList.toggle("campo-error", vacio);
        campos[k].setAttribute("aria-invalid", vacio ? "true" : "false");
        if (vacio && !primeroVacio) primeroVacio = campos[k];
      });

      if (primeroVacio) {
        mostrarAviso("Por favor completa todos los campos.", "error");
        primeroVacio.focus();
        return;
      }
      if (!numero) {
        mostrarAviso("Falta configurar el número de WhatsApp en contenido/config.js", "error");
        return;
      }

      var mensaje =
        "Hola, soy " + campos.nombre.value.trim() + ".\n" +
        "Mi contacto: " + campos.contacto.value.trim() + "\n\n" +
        campos.consulta.value.trim();

      window.open(enlaceWhatsApp(mensaje), "_blank", "noopener");
      conservarAviso = true;
      formulario.reset();
      conservarAviso = false;
      mostrarAviso("¡Listo! Se abrió WhatsApp con tu mensaje. Solo falta tocar «Enviar» allí.", "exito");
    });

    // Al escribir, se quita la marca de error de ese campo
    formulario.addEventListener("input", function (e) {
      if (e.target.classList.contains("campo-error") && e.target.value.trim()) {
        e.target.classList.remove("campo-error");
        e.target.setAttribute("aria-invalid", "false");
      }
    });

    // Cancelar: limpia el formulario y los avisos
    formulario.addEventListener("reset", function (e) {
      if (conservarAviso) return;   // al limpiar después de enviar, se conserva el aviso de éxito
      mostrarAviso("", "");
      formulario.querySelectorAll(".campo-error").forEach(function (c) { c.classList.remove("campo-error"); });
    });
  }

  /* ---------- Año actual en el pie de página ---------- */
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();
})();
