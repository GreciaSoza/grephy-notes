/* =====================================================================
   Grephy Notes — Visor 3D de la libreta
   ---------------------------------------------------------------------
   Abre: libreta.html?diseno=<id del diseño en contenido/disenos.js>
   Las imágenes salen de la lista "imagenes" del diseño:
     - la primera es la portada,
     - la última es la contraportada,
     - las del medio son las páginas interiores, en ese orden.
   No necesitas editar este archivo.
   ===================================================================== */
(function () {
  "use strict";

  var datos = window.GREPHY_GALERIA;
  var titulo = document.getElementById("libreta-titulo");
  var pista = document.getElementById("libreta-pista");

  /* ---------- 1. Buscar el diseño ---------- */
  if (!datos || !datos.disenos) {
    titulo.textContent = "No se pudo cargar la libreta";
    pista.textContent = "Revisa el archivo contenido/disenos.js";
    return;
  }
  var id = new URLSearchParams(location.search).get("diseno");
  var diseno = datos.disenos.filter(function (d) { return d.id === id; })[0]
            || datos.disenos.filter(function (d) { return d.explorar; })[0];
  if (!diseno) {
    titulo.textContent = "Libreta no encontrada";
    pista.innerHTML = '<a href="index.html#disenos">Ver todos los diseños</a>';
    return;
  }

  var coleccion = (datos.colecciones || []).filter(function (c) { return c.id === diseno.coleccion; })[0];
  document.title = diseno.titulo + " · Explora la libreta · Grephy Notes";
  titulo.textContent = diseno.titulo;
  document.getElementById("libreta-coleccion").textContent =
    "Libreta personalizada" + (coleccion ? " · " + coleccion.nombre : "");

  /* ---------- 2. Imágenes (con respaldo .jpg/.png/.webp) ---------- */
  var EXTENSIONES = ["webp", "png", "jpg", "jpeg"];
  function ponerImagen(img, ref) {
    var info = ref && datos.imagenes[ref.imagen];
    if (!info) return;
    var partes = info.archivo.match(/^(.*)\.([a-z0-9]+)$/i);
    var pendientes = partes ? EXTENSIONES.filter(function (x) { return x !== partes[2].toLowerCase(); }) : [];
    img.alt = info.texto || "";
    img.decoding = "async";
    img.draggable = false;
    img.addEventListener("error", function () {
      if (pendientes.length) img.src = "imagenes/disenos/" + partes[1] + "." + pendientes.shift();
    });
    img.src = "imagenes/disenos/" + info.archivo;
  }
  var fotos = diseno.imagenes || [];

  // Forma de la libreta: la de la portada (ancho / alto)
  function fijarProporcion(r) {
    if (r > 0.2 && r < 3) document.body.style.setProperty("--prop", r.toFixed(4));
  }
  var p0 = String(diseno.proporcion || "").split("/");
  if (p0.length === 2) fijarProporcion(parseFloat(p0[0]) / parseFloat(p0[1]));
  document.getElementById("libreta-portada").addEventListener("load", function () {
    if (this.naturalWidth) { fijarProporcion(this.naturalWidth / this.naturalHeight); if (typeof medir === "function") medir(); }
  });
  ponerImagen(document.getElementById("libreta-portada"), fotos[0]);
  ponerImagen(document.getElementById("libreta-contraportada"), fotos[fotos.length - 1]);

  /* ---------- 3. Elementos y ajustes ---------- */
  var pagina = document.body;
  var escena = document.getElementById("escena");
  var libreta = document.getElementById("libreta");
  var libro = document.getElementById("libro");
  var sombra = document.querySelector(".sombra-piso");
  var controles = document.getElementById("controles");
  var indicador = document.getElementById("indicador");
  var botonAnterior = document.getElementById("boton-anterior");
  var botonSiguiente = document.getElementById("boton-siguiente");
  var botonCerrar = document.getElementById("boton-cerrar");

  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var conRaton = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var T = quieto ? 0 : 1;                 // sin animaciones si el dispositivo lo pide
  var DUR_GIRO = 900 * T, DUR_RAPIDO = 500 * T, DUR_ACERCAR = 650 * T, PAUSA_CIERRE = 90 * T;

  pista.textContent = conRaton
    ? "Haz clic en la libreta para abrirla · mueve el cursor para girarla"
    : "Toca la libreta para abrirla";
  libreta.setAttribute("aria-label", "Abrir la libreta " + diseno.titulo);

  /* ---------- 4. Estado ---------- */
  var abierta = false, mostrandoLibro = false, cerrando = false;
  var vueltas = 0;            // cuántas hojas se han pasado
  var foco = "der";           // en celular: qué página se está viendo
  var doble = true;           // doble página (computadora) o una sola (celular)
  var capa = 100;             // para que la hoja que gira quede siempre encima

  /* ---------- 5. Inclinación 3D (libreta cerrada) ---------- */
  var BASE_X = 8, BASE_Y = -28;           // ángulo en reposo: se ve el canto de hojas
  var actual = { x: BASE_X, y: BASE_Y };
  var meta = { x: BASE_X, y: BASE_Y };
  var siguiendo = false;                  // ¿el cursor o el dedo la están guiando?
  var dedo = null;                        // arrastre táctil sobre la libreta cerrada
  var enfocada = false;                   // de frente a cámara (al abrir)

  function apuntar(clientX, clientY) {
    var r = escena.getBoundingClientRect();
    var px = Math.max(-1, Math.min(1, (clientX - (r.left + r.width / 2)) / (r.width / 2)));
    var py = Math.max(-1, Math.min(1, (clientY - (r.top + r.height / 2)) / (r.height / 2)));
    meta.y = BASE_Y + px * 26;
    meta.x = BASE_X - py * 12;
    siguiendo = true;
  }

  window.addEventListener("pointermove", function (e) {
    if (abierta) return;
    if (e.pointerType === "mouse") apuntar(e.clientX, e.clientY);
    else if (dedo) {
      if (Math.abs(e.clientX - dedo.x) + Math.abs(e.clientY - dedo.y) > 10) dedo.movido = true;
      apuntar(e.clientX, e.clientY);
    }
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", function () { siguiendo = false; });
  libreta.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse") dedo = { x: e.clientX, y: e.clientY, movido: false };
  });
  window.addEventListener("pointerup", function () { if (!conRaton) siguiendo = false; });

  function pintar() {
    libreta.style.setProperty("--rx", actual.x.toFixed(2) + "deg");
    libreta.style.setProperty("--ry", actual.y.toFixed(2) + "deg");
    libreta.style.setProperty("--brillo-x", ((actual.y - BASE_Y) * 1.6).toFixed(1) + "%");
    sombra.style.setProperty("--sombra-x", ((actual.y - BASE_Y) * -0.8).toFixed(1) + "px");
  }

  var inicio = performance.now();
  function cuadro(t) {
    if (enfocada) { meta.x = 0; meta.y = 0; }
    else if (!siguiendo) {
      var s = (t - inicio) / 1000;          // vaivén lento y automático
      meta.y = BASE_Y + Math.sin(s * 0.5) * 10;
      meta.x = BASE_X + Math.sin(s * 0.37) * 3;
    }
    var k = enfocada ? 0.16 : 0.08;
    actual.x += (meta.x - actual.x) * k;
    actual.y += (meta.y - actual.y) * k;
    if (!mostrandoLibro) pintar();          // con el libro abierto no hace falta mover la caja
    requestAnimationFrame(cuadro);
  }
  if (quieto) pintar(); else requestAnimationFrame(cuadro);

  /* ---------- 6. Construir las hojas ----------
     Hoja 0: portada  / interior de la portada
     Hojas:  página 1 / página 2,  página 3 / página 4 ...
     Última: interior de la contraportada / contraportada            */
  // Con "caratulasImpresas: true" (ej. opalina impresa por los dos lados),
  // la 2.ª imagen va por dentro de la portada y la penúltima por dentro
  // de la contraportada. Si no, el interior de las tapas queda liso.
  var impresas = !!diseno.caratulasImpresas && fotos.length >= 4;
  var ultima = fotos.length - 1;
  var interiores = impresas ? fotos.slice(2, -2) : fotos.slice(1, -1);
  if (interiores.length % 2) interiores.push(null);
  var hojasDatos = [{ frente: fotos[0], dorso: impresas ? fotos[1] : null, tapa: true }];
  for (var i = 0; i < interiores.length; i += 2) hojasDatos.push({ frente: interiores[i], dorso: interiores[i + 1] });
  if (fotos.length > 1) hojasDatos.push({ frente: impresas ? fotos[ultima - 1] : null, dorso: fotos[ultima], tapa: true });
  var n = hojasDatos.length;

  function crearCara(ref, lado) {
    var cara = document.createElement("div");
    cara.className = "hoja__cara hoja__cara--" + lado + (ref ? "" : " hoja__cara--vacia");
    if (ref) {
      var img = document.createElement("img");
      ponerImagen(img, ref);
      cara.appendChild(img);
    }
    var s = document.createElement("span");
    s.className = "hoja__sombra";
    cara.appendChild(s);

    // Campos resaltables (ej. "Pertenece a"): posiciones en % de la página
    (ref && ref.campos || []).forEach(function (c) {
      var campo = document.createElement("button");
      campo.type = "button";
      campo.className = "campo interactivo";
      campo.style.left = c.x + "%";
      campo.style.top = c.y + "%";
      campo.style.width = c.ancho + "%";
      campo.style.height = c.alto + "%";
      if (c.pastilla) campo.classList.add("campo--pastilla");
      campo.setAttribute("aria-label", c.texto);
      var etiqueta = document.createElement("span");
      etiqueta.className = "campo__etiqueta";
      etiqueta.textContent = c.texto;
      campo.appendChild(etiqueta);
      campo.tabIndex = -1;
      campo.addEventListener("click", function () {
        var estaba = campo.classList.contains("activo");
        cara.querySelectorAll(".campo.activo").forEach(function (x) { x.classList.remove("activo"); });
        if (!estaba) campo.classList.add("activo");
      });
      cara.appendChild(campo);
    });

    // Botón de lupa (ej. el calendario)
    if (ref && ref.zoom) {
      var lupaBoton = document.createElement("button");
      lupaBoton.type = "button";
      lupaBoton.className = "pagina__lupa interactivo";
      lupaBoton.setAttribute("aria-label", "Ampliar " + (ref.vista || "página"));
      lupaBoton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>Ampliar';
      lupaBoton.addEventListener("click", function () { abrirLupa(cara.querySelector("img"), lupaBoton); });
      lupaBoton.tabIndex = -1;
      cara.appendChild(lupaBoton);
    }
    return cara;
  }

  var hojas = hojasDatos.map(function (d, i) {
    var h = document.createElement("div");
    h.className = "hoja" + (d.tapa ? " hoja--tapa" : "");
    h.appendChild(crearCara(d.frente, "frente"));
    h.appendChild(crearCara(d.dorso, "dorso"));
    h.style.zIndex = n - i;
    // Si las hojas interiores son más angostas que la tapa (como en una
    // libreta real), la hoja se hace más angosta: tu arte nunca se recorta.
    if (!d.tapa) {
      var img = h.querySelector("img");
      if (img) img.addEventListener("load", function () {
        if (!img.naturalWidth) return;
        var r = img.naturalWidth / img.naturalHeight;
        h.style.width = "min(var(--ancho), calc(var(--alto) * " + r.toFixed(4) + "))";
      });
    }
    libro.appendChild(h);
    return h;
  });

  function izquierda() { return vueltas > 0 ? hojasDatos[vueltas - 1].dorso : null; }
  function derecha()   { return vueltas < n ? hojasDatos[vueltas].frente : null; }

  function girarHoja(i, pasar, rapido) {
    var h = hojas[i];
    clearTimeout(h._t);
    h.classList.toggle("rapido", !!rapido);
    h.classList.remove("volteando");
    void h.offsetWidth;                     // reinicia la sombra del giro
    h.classList.add("volteando");
    h.style.zIndex = ++capa;
    h.style.transform = pasar ? "rotateY(-180deg)" : "";
    h._t = setTimeout(function () {
      h.classList.remove("volteando", "rapido");
      h.style.zIndex = pasar ? i + 1 : n - i;
    }, rapido ? DUR_RAPIDO : DUR_GIRO);
  }

  function medir() {
    var ancho = libreta.offsetWidth, alto = libreta.offsetHeight;
    var disponible = escena.clientWidth - 32;
    doble = disponible >= ancho * 2;
    escena.classList.toggle("doble", doble);
    var zoom = 1;
    if (abierta) {
      zoom = doble
        ? Math.min(1.18, disponible / (ancho * 2), (window.innerHeight * 0.68) / alto)
        : Math.min(1.3, disponible / ancho, (window.innerHeight * 0.62) / alto);
      zoom = Math.max(1, zoom);
    }
    pagina.style.setProperty("--zoom", zoom.toFixed(3));
    pagina.classList.toggle("libreta-abierta", abierta);
    sombra.style.setProperty("--sombra-factor", (zoom * (abierta && doble ? 2 : 1)).toFixed(3));
  }

  function actualizar() {
    // Centrar lo que se ve
    var x;
    if (doble) x = vueltas === 0 ? -0.5 : vueltas === n ? 0.5 : 0;
    else x = foco === "der" ? -0.5 : 0.5;
    libro.style.setProperty("--x", x);
    libro.classList.toggle("hay-izq", vueltas > 0);
    libro.classList.toggle("hay-der", vueltas < n);

    // Nombre de las páginas visibles
    var vistas = doble ? [izquierda(), derecha()] : [foco === "der" ? derecha() : izquierda()];
    var texto = vistas.filter(Boolean).map(function (r) { return r.vista; }).join(" · ");
    indicador.textContent = texto || "Interior";
    botonSiguiente.disabled = doble ? vueltas >= n : (vueltas >= n && foco === "izq");

    // Solo los botones de las páginas visibles se pueden alcanzar con el teclado
    var visibles = [];
    if (vueltas > 0 && (doble || foco === "izq")) visibles.push(hojas[vueltas - 1].querySelector(".hoja__cara--dorso"));
    if (vueltas < n && (doble || foco === "der")) visibles.push(hojas[vueltas].querySelector(".hoja__cara--frente"));
    libro.querySelectorAll(".interactivo").forEach(function (b) {
      var ver = mostrandoLibro && visibles.indexOf(b.parentNode) >= 0;
      b.tabIndex = ver ? 0 : -1;
      if (!ver) b.classList.remove("activo");
    });
  }

  /* ---------- 7. Abrir, pasar y cerrar ---------- */
  function abrir() {
    if (abierta || cerrando || n < 2) return;
    abierta = true;
    enfocada = true;
    escena.classList.add("abierta");
    medir();
    pista.hidden = true;
    controles.hidden = false;
    indicador.textContent = "";

    setTimeout(function () {
      // Cambiar la caja por el libro, en la misma posición
      libro.classList.add("sin-transicion");
      vueltas = 0; foco = "der";
      actualizar();
      escena.classList.add("mostrar-libro");
      mostrandoLibro = true;
      void libro.offsetWidth;
      libro.classList.remove("sin-transicion");
      // Abrir la portada
      girarHoja(0, true);
      vueltas = 1;
      foco = izquierda() ? "izq" : "der";
      actualizar();
      botonSiguiente.focus({ preventScroll: true });
    }, DUR_ACERCAR);
  }

  function siguiente() {
    if (!abierta) return abrir();
    if (cerrando || !mostrandoLibro) return;
    if (!doble && foco === "izq" && derecha()) {
      foco = "der";
    } else if (vueltas < n) {
      girarHoja(vueltas, true);
      vueltas++;
      foco = (!doble && izquierda()) || vueltas >= n ? "izq" : "der";
    }
    actualizar();
  }

  function anterior() {
    if (!mostrandoLibro || cerrando) return;
    if (!doble && foco === "der" && izquierda()) {
      foco = "izq";
    } else if (vueltas > 1) {
      vueltas--;
      girarHoja(vueltas, false);
      foco = derecha() ? "der" : "izq";   // si la página derecha es la tapa interior, mostrar la izquierda
    } else {
      return cerrar();
    }
    actualizar();
  }

  function cerrar() {
    if (!mostrandoLibro || cerrando) return;
    cerrando = true;
    var pendientes = vueltas;
    for (var j = vueltas - 1, paso = 0; j >= 0; j--, paso++) {
      (function (indice, retraso) {
        setTimeout(function () { girarHoja(indice, false, pendientes > 1); }, retraso);
      })(j, paso * PAUSA_CIERRE);
    }
    vueltas = 0; foco = "der";
    actualizar();
    controles.hidden = true;

    var espera = Math.max(0, pendientes - 1) * PAUSA_CIERRE + (pendientes > 1 ? DUR_RAPIDO : DUR_GIRO);
    setTimeout(function () {
      escena.classList.remove("mostrar-libro");
      mostrandoLibro = false;
      pintar();
      abierta = false;
      enfocada = false;
      escena.classList.remove("abierta");
      medir();
      pista.hidden = false;
      cerrando = false;
      libreta.focus({ preventScroll: true });
    }, espera + 60 * T);
  }

  libreta.addEventListener("click", function () {
    if (dedo && dedo.movido) { dedo = null; return; }   // fue un giro con el dedo, no un toque
    dedo = null;
    abrir();
  });
  libreta.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); }
  });
  botonSiguiente.addEventListener("click", siguiente);
  botonAnterior.addEventListener("click", anterior);
  botonCerrar.addEventListener("click", cerrar);
  document.addEventListener("keydown", function (e) {
    if (!mostrandoLibro || lupa.open) return;
    if (e.key === "ArrowRight") { e.preventDefault(); siguiente(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); anterior(); }
    else if (e.key === "Escape") cerrar();
  });

  /* ---------- 8. Arrastrar la hoja (o deslizar en celular) ---------- */
  var arr = null;
  libro.addEventListener("pointerdown", function (e) {
    if (!mostrandoLibro || cerrando || e.button > 0) return;
    if (e.target.closest(".interactivo")) return;     // campos y lupa no pasan la hoja
    var r = libro.getBoundingClientRect();
    arr = { x0: e.clientX, y0: e.clientY, lado: e.clientX > r.left + r.width / 2 ? "der" : "izq",
            ancho: r.width / 2, hoja: -1, angulo: 0, movido: false };
    try { libro.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
  });

  libro.addEventListener("pointermove", function (e) {
    if (!arr) return;
    var dx = e.clientX - arr.x0, dy = e.clientY - arr.y0;
    if (!arr.movido) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      arr.movido = true;
      if (doble) {
        if (arr.lado === "der" && vueltas < n) arr.hoja = vueltas;
        else if (arr.lado === "izq" && vueltas > 0) arr.hoja = vueltas - 1;
        if (arr.hoja >= 0) {
          var h = hojas[arr.hoja];
          clearTimeout(h._t);
          h.classList.add("arrastrando");
          h.classList.remove("volteando");
          h.style.zIndex = ++capa;
        }
      }
    }
    if (arr.hoja < 0) return;
    var grados = dx / arr.ancho * 180;
    arr.angulo = arr.lado === "der"
      ? Math.max(-180, Math.min(0, grados))
      : Math.max(-180, Math.min(0, -180 + grados));
    hojas[arr.hoja].style.transform = "rotateY(" + arr.angulo.toFixed(1) + "deg)";
  });

  function soltar(e) {
    if (!arr) return;
    var a = arr; arr = null;
    if (!a.movido) {                         // fue un clic o un toque
      if (doble) { if (a.lado === "der") siguiente(); else anterior(); }
      else {
        var r = escena.getBoundingClientRect();
        if (e.clientX < r.left + r.width * 0.3) anterior(); else siguiente();
      }
      return;
    }
    if (!doble) {                            // celular: deslizar
      var dx = e.clientX - a.x0;
      if (dx < -40) siguiente(); else if (dx > 40) anterior();
      return;
    }
    if (a.hoja < 0) return;
    hojas[a.hoja].classList.remove("arrastrando");
    if (a.lado === "der") {
      if (a.angulo < -60) { girarHoja(a.hoja, true); vueltas++; }
      else girarHoja(a.hoja, false);
    } else {
      if (a.angulo > -120) {
        if (a.hoja === 0) return cerrar();
        vueltas--; girarHoja(a.hoja, false);
      } else girarHoja(a.hoja, true);
    }
    actualizar();
  }
  libro.addEventListener("pointerup", soltar);
  libro.addEventListener("pointercancel", function () {
    if (arr && arr.hoja >= 0) {
      hojas[arr.hoja].classList.remove("arrastrando");
      girarHoja(arr.hoja, arr.lado === "izq");
    }
    arr = null;
  });

  /* ---------- 9. Lupa: ver una página en grande ---------- */
  var lupa = document.getElementById("lupa");
  var lupaMarco = document.getElementById("lupa-marco");
  var lupaImagen = document.getElementById("lupa-imagen");
  var lupaNivel = document.getElementById("lupa-nivel");
  var z = { s: 1, x: 0, y: 0 };
  var ZOOM_MAX = 4;

  function limite(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function pintarLupa(suave) {
    lupaImagen.style.transition = suave && !quieto ? "transform .25s ease" : "none";
    lupaImagen.style.transform = "translate(" + z.x.toFixed(1) + "px," + z.y.toFixed(1) + "px) scale(" + z.s.toFixed(3) + ")";
    lupaNivel.textContent = Math.round(z.s * 100) + "%";
    lupaMarco.classList.toggle("ampliada", z.s > 1.01);
  }
  function encuadrar() {
    var mx = Math.max(0, (lupaImagen.offsetWidth * z.s - lupaMarco.clientWidth) / 2);
    var my = Math.max(0, (lupaImagen.offsetHeight * z.s - lupaMarco.clientHeight) / 2);
    z.x = limite(z.x, -mx, mx);
    z.y = limite(z.y, -my, my);
  }
  // Acercar manteniendo quieto el punto (px, py) medido desde el centro
  function acercar(nuevo, px, py) {
    nuevo = limite(nuevo, 1, ZOOM_MAX);
    var qx = (px - z.x) / z.s, qy = (py - z.y) / z.s;
    z.s = nuevo;
    z.x = px - qx * nuevo;
    z.y = py - qy * nuevo;
    encuadrar();
  }
  function desdeCentro(clientX, clientY) {
    var r = lupaMarco.getBoundingClientRect();
    return { x: clientX - (r.left + r.width / 2), y: clientY - (r.top + r.height / 2) };
  }
  function alternar(clientX, clientY) {
    if (z.s > 1.05) { z = { s: 1, x: 0, y: 0 }; }
    else { var p = desdeCentro(clientX, clientY); acercar(2.5, p.x, p.y); }
    pintarLupa(true);
  }

  // Tamaño inicial: la página completa cabe en pantalla
  function ajustarLupa() {
    var nw = lupaImagen.naturalWidth, nh = lupaImagen.naturalHeight;
    if (!nw || !lupa.open) return;
    var escala = Math.min((lupaMarco.clientWidth - 32) / nw, (lupaMarco.clientHeight - 24) / nh);
    lupaImagen.style.width = Math.round(nw * escala) + "px";
    lupaImagen.style.height = Math.round(nh * escala) + "px";
    encuadrar();
    pintarLupa(false);
  }
  lupaImagen.addEventListener("load", ajustarLupa);
  window.addEventListener("resize", ajustarLupa);

  function abrirLupa(img, origen) {
    if (!img) return;
    lupaImagen.src = img.currentSrc || img.src;
    lupaImagen.alt = img.alt;
    z = { s: 1, x: 0, y: 0 };
    pintarLupa(false);
    document.getElementById("lupa-pista").textContent = conRaton
      ? "Rueda del ratón o doble clic para acercar · arrastra para moverte"
      : "Pellizca o toca dos veces para acercar · arrastra para moverte";
    lupa._origen = origen;
    lupa.showModal();
    ajustarLupa();
  }
  lupa.addEventListener("close", function () {
    if (lupa._origen) lupa._origen.focus({ preventScroll: true });
  });
  document.getElementById("lupa-cerrar").addEventListener("click", function () { lupa.close(); });
  document.getElementById("lupa-mas").addEventListener("click", function () { acercar(z.s * 1.6, 0, 0); pintarLupa(true); });
  document.getElementById("lupa-menos").addEventListener("click", function () { acercar(z.s / 1.6, 0, 0); pintarLupa(true); });
  lupa.addEventListener("keydown", function (e) {
    if (e.key === "+" || e.key === "=") { acercar(z.s * 1.6, 0, 0); pintarLupa(true); }
    else if (e.key === "-") { acercar(z.s / 1.6, 0, 0); pintarLupa(true); }
  });

  lupaMarco.addEventListener("wheel", function (e) {
    e.preventDefault();
    var p = desdeCentro(e.clientX, e.clientY);
    acercar(z.s * Math.exp(-e.deltaY * 0.0015), p.x, p.y);
    pintarLupa(false);
  }, { passive: false });
  lupaMarco.addEventListener("dblclick", function (e) { alternar(e.clientX, e.clientY); });

  // Arrastrar con un dedo o el ratón; pellizcar con dos dedos
  var punteros = new Map(), pellizco = null, ultimoToque = 0;
  lupaMarco.addEventListener("pointerdown", function (e) {
    try { lupaMarco.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (punteros.size === 2) {
      var ps = Array.from(punteros.values());
      pellizco = { d: Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y), s: z.s };
    }
  });
  lupaMarco.addEventListener("pointermove", function (e) {
    var p = punteros.get(e.pointerId);
    if (!p) return;
    var dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (punteros.size === 2 && pellizco) {
      var ps = Array.from(punteros.values());
      var d = Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y);
      var c = desdeCentro((ps[0].x + ps[1].x) / 2, (ps[0].y + ps[1].y) / 2);
      acercar(pellizco.s * d / pellizco.d, c.x, c.y);
      pintarLupa(false);
    } else if (punteros.size === 1 && z.s > 1) {
      z.x += dx; z.y += dy;
      encuadrar();
      pintarLupa(false);
    }
  });
  function soltarLupa(e) {
    var p = punteros.get(e.pointerId);
    punteros.delete(e.pointerId);
    if (punteros.size < 2) pellizco = null;
    if (!p || e.pointerType === "mouse" || e.type === "pointercancel") return;
    if (Math.abs(e.clientX - p.x0) + Math.abs(e.clientY - p.y0) < 10) {   // toque doble
      var ahora = Date.now();
      if (ahora - ultimoToque < 320) { alternar(e.clientX, e.clientY); ultimoToque = 0; }
      else ultimoToque = ahora;
    }
  }
  lupaMarco.addEventListener("pointerup", soltarLupa);
  lupaMarco.addEventListener("pointercancel", soltarLupa);

  /* ---------- 9b. Ver en fotos ----------
     Lleva a la galería con la ventana de fotos de este diseño abierta. */
  ["libreta-fotos", "libreta-fotos-abierta"].forEach(function (idBoton) {
    var b = document.getElementById(idBoton);
    if (b) b.href = "index.html#diseno=" + encodeURIComponent(diseno.id);
  });

  /* ---------- 10. Pedir por WhatsApp ---------- */
  // El número viene en pedazos; el enlace real se pone solo al tocar o
  // pasar el cursor por el botón (así no queda escrito en la página).
  var numero = [].concat((window.GREPHY_CONFIG || {}).whatsapp || "").join("").replace(/\D/g, "");
  if (numero) {
    var mensajePedido = "Hola, me interesa la libreta \"" + diseno.titulo + "\"";
    ["libreta-pedir", "libreta-pedir-abierta"].forEach(function (idBoton) {
      var b = document.getElementById(idBoton);
      b.href = "#whatsapp";
      b.hidden = false;
      function armar() { b.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensajePedido); }
      ["pointerover", "pointerdown", "focus", "click"].forEach(function (tipo) {
        b.addEventListener(tipo, armar, tipo === "click" ? false : { passive: true });
      });
    });
  }

  /* ---------- 11. Decoración del fondo ----------
     Posiciones en % de la pantalla, siempre en los bordes.          */
  var decoracion = document.getElementById("decoracion");
  var CORAZON = '<svg viewBox="0 0 24 22"><path d="M12 21.2 10.3 19.7C4.4 14.4.5 10.9.5 6.6.5 3.1 3.2.5 6.6.5c1.9 0 3.8.9 5.4 2.4C13.6 1.4 15.5.5 17.4.5c3.4 0 6.1 2.6 6.1 6.1 0 4.3-3.9 7.8-9.8 13.1L12 21.2Z"/></svg>';
  var BRILLO = '<svg viewBox="0 0 24 24"><path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0Z"/></svg>';
  // Lunita de Grephy Notes (la misma forma del logo luna.svg)
  var LUNA = '<svg viewBox="0 0 64 64"><path d="M32 8 A24 24 0 1 0 54.16 41.23 A20 20 0 0 1 32 8 Z" fill="#F2C94C" stroke="#1A1A1A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/></svg>';

  var piezas = [
    // tipo, x, y, tamaño (px), duración (s), color
    ["corazon",  6, 78, 22, 11, "#FF8B8B"], ["corazon", 12, 52, 14, 13, "#F4A0B5"], ["corazon",  4, 30, 18, 12, "#D9568C"],
    ["corazon", 92, 84, 26, 12, "#FF8B8B"], ["corazon", 87, 40, 16, 14, "#F4A0B5"], ["corazon", 95, 60, 13, 10, "#D9568C"],
    ["corazon", 18, 90, 12, 15, "#F4A0B5"], ["corazon", 80, 94, 14, 13, "#FF8B8B"],
    ["luna",     9, 14, 40,  8, ""],        ["luna",    88, 22, 34,  9, ""],        ["luna",    90, 76, 24, 10, ""],
    ["brillo",  16, 22, 14, 4.2, "#F2C94C"], ["brillo",  3, 46, 10, 3.6, "#C9A2F0"], ["brillo", 20, 68, 12, 5.0, "#F2C94C"],
    ["brillo",  10, 92, 9, 3.8, "#C9A2F0"],  ["brillo", 84, 12, 12, 4.6, "#F2C94C"], ["brillo", 97, 34, 10, 3.4, "#C9A2F0"],
    ["brillo",  82, 70, 14, 5.2, "#F2C94C"], ["brillo", 93, 92, 9, 4.0, "#C9A2F0"],  ["brillo", 30, 8, 9, 4.4, "#C9A2F0"],
    ["brillo",  70, 6, 11, 3.9, "#F2C94C"],
  ];
  piezas.forEach(function (p, i) {
    var el = document.createElement("span");
    el.className = "deco deco--" + p[0];
    el.innerHTML = p[0] === "corazon" ? CORAZON : p[0] === "brillo" ? BRILLO : LUNA;
    el.style.left = p[1] + "%";
    el.style.top = p[2] + "%";
    el.style.setProperty("--tam", p[3] + "px");
    el.style.setProperty("--dur", p[4] + "s");
    el.style.setProperty("--retraso", (-(i * 1.7) % p[4]).toFixed(1) + "s");   // cada uno a su ritmo
    if (p[5]) el.style.color = p[5];
    decoracion.appendChild(el);
  });

  /* ---------- 12. Al cambiar el tamaño de la ventana ---------- */
  var esperaTamano;
  window.addEventListener("resize", function () {
    clearTimeout(esperaTamano);
    esperaTamano = setTimeout(function () {
      var antes = doble;
      medir();
      if (abierta && antes && !doble) foco = derecha() ? "der" : "izq";
      if (mostrandoLibro) actualizar();
    }, 120);
  });
  medir();

  // Preparar las páginas para que giren sin esperas
  libro.querySelectorAll("img").forEach(function (img) { if (img.decode) img.decode().catch(function () {}); });
})();
