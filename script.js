function registrarUsuario() {
  const nombre = document.getElementById("nombreRegistro").value.trim();

  const correo = document.getElementById("correoRegistro").value.trim();

  const password = document.getElementById("passwordRegistro").value.trim();

  if (nombre === "" || correo === "" || password === "") {
    document.getElementById("mensajeRegistro").innerText =
      "Complete todos los campos.";

    return;
  }

  const usuario = {
    nombre,
    correo,
    password,
  };

  localStorage.setItem("usuario", JSON.stringify(usuario));

  document.getElementById("mensajeRegistro").innerText =
    "Usuario registrado correctamente.";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
}

function iniciarSesion() {
  const correo = document.getElementById("correoLogin").value.trim();

  const password = document.getElementById("passwordLogin").value.trim();

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (usuario && usuario.correo === correo && usuario.password === password) {
    localStorage.setItem("sesionActiva", "true");

    window.location.href = "tienda.html";
  } else {
    document.getElementById("mensajeLogin").innerText =
      "Correo o contraseña incorrectos.";
  }
}

if (window.location.pathname.includes("tienda.html")) {
  const sesion = localStorage.getItem("sesionActiva");

  if (sesion !== "true") {
    window.location.href = "index.html";
  }
}

function cerrarSesion() {
  localStorage.removeItem("sesionActiva");

  window.location.href = "index.html";
}

const productos = [
  {
    nombre: "Sandalias Bavaro Para Hombre 199852",
    precio: 62937,
    descripcion: "Sandalias para hombre, modelo Bavaro 199852.",
    categoria: "Hombre",
    stock: 8,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_810255-MCO92699926605_092025-F.webp",
  },
  {
    nombre: "Sandalias Planas De Meter Robyn Para Mujer",
    precio: 66087,
    descripcion: "Sandalias planas de meter para mujer, modelo Robyn.",
    categoria: "Mujer",
    stock: 10,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_688886-MCO76006188567_042024-F.webp",
  },
  {
    nombre: "Sandalia Para Mujer Con Tiras Evacol 0896-002",
    precio: 39900,
    descripcion: "Sandalia para mujer con tiras, referencia Evacol 0896-002.",
    categoria: "Mujer",
    stock: 6,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_719564-MCO117711567025_092026-F.webp",
  },
  {
    nombre: "Zuecos Sandalias Eva Antideslizantes Zapatos Clásico Cómodos",
    precio: 85944,
    descripcion: "Zuecos tipo sandalia en EVA para hombre, antideslizantes y cómodos, de estilo clásico.",
    categoria: "Hombre",
    stock: 12,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_901488-MCO110941007866_052026-F.webp",
  },
  {
    nombre: "Sandalias De Hombre Verano Playa Suela Gruesa Antideslizante",
    precio: 92886,
    descripcion: "Sandalias de verano para hombre, ideales para la playa, con suela gruesa antideslizante.",
    categoria: "Hombre",
    stock: 9,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_766538-CBT113677956496_072026-F.webp",
  },
  {
    nombre: "Sandalia Capellada Evacol 0438-000 Para Mujer Con Suela Alta",
    precio: 120000,
    descripcion: "Sandalia para mujer con suela alta, referencia Evacol 0438-000.",
    categoria: "Mujer",
    stock: 20,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_726076-MCO116219892992_092026-F.webp",
  },
  {
    nombre: "Sandalias Cómodas De Suela Blanda For Mujer Jy518",
    precio: 85864,
    descripcion: "Sandalias cómodas para mujer con suela blanda, referencia Jy518.",
    categoria: "Mujer",
    stock: 15,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_810331-CBT54159134834_032023-F.webp",
  },
  {
    nombre: "Sandalias Planas Versátiles, Sandalias Deportivas For",
    precio: 94057,
    descripcion: "Sandalias planas versátiles de estilo deportivo para mujer.",
    categoria: "Mujer",
    stock: 18,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_639531-CBT74565395876_022024-F.webp",
  },
  {
    nombre:
      "Sandalias Hombre Ligeras Ortopédicas Chanclas Ultra Cómodas Eva Pro",
    precio: 65079,
    descripcion: "Sandalias Hombre Ligeras Ortopédicas Chanclas Ultra Cómodas Eva Pro.",
    categoria: "Hombre",
    stock: 14,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_729841-MCO78507717023_082024-F.webp",
  },
  {
    nombre:
      "Sandalias Ligeras Ortopédicas Unisex Chanclas Ultra Cómodas Protech",
    precio: 38285,
    descripcion: "Sandalias Ligeras Ortopédicas Unisex Chanclas Ultra Cómodas Protech.",
    categoria: "Unisex",
    stock: 12,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_801874-MCO115977108805_082026-F.webp",
  },
  {
    nombre: "Sandalias Hombre Brahma Lw1595 Camel",
    precio: 399900,
    descripcion: "Sandalias para hombre Brahma, referencia Lw1595, color camel.",
    categoria: "Hombre",
    stock: 16,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_904011-MCO106204014749_012026-F.webp",
  },
  {
    nombre: "Chanclas adidas Casual Adilette Lumia Unisex Marrón Jp9579",
    precio: 159950,
    descripcion: "Chanclas adidas Adilette Lumia unisex, color marrón, referencia Jp9579.",
    categoria: "Unisex",
    stock: 11,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_662129-MCO81924851719_012025-F.webp",
  },
  {
    nombre: "Zuecos Reload Air Golty Unisex",
    precio: 71910,
    descripcion: "Zuecos Reload Air Golty para hombre y mujer.",
    categoria: "Unisex",
    stock: 10,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_831416-MCO107819845829_022026-F.webp",
  },
  {
    nombre: "K Sandalias Deportivas Unisex Con Punta Cerrada",
    precio: 80304,
    descripcion: "Sandalias deportivas unisex con punta cerrada.",
    categoria: "Unisex",
    stock: 22,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_613215-CBT116801025363_082026-F.webp",
  },
  {
    nombre: "Sandalias Antideslizantes Chanclas Cómodas Cloud 3d Unisex",
    precio: 31960,
    descripcion: "Sandalias unisex antideslizantes tipo chancla, modelo Cloud 3D.",
    categoria: "Unisex",
    stock: 20,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_969164-MCO112080524748_062026-F.webp",
  },
  {
    nombre: "Sandalias Planas Stivi Para Niña 210255",
    precio: 69237,
    descripcion: "Sandalias planas Stivi para niña, referencia 210255.",
    categoria: "Niños",
    stock: 8,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_744591-MCO98401339254_112025-F.webp",
  },
  {
    nombre: "Sandalias Tiburón Shark para Niño Chanclas Eva Ligeras Suaves",
    precio: 23265,
    descripcion: "Sandalias tiburón Shark para niño, chanclas en EVA ligeras y suaves.",
    categoria: "Niños",
    stock: 17,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_904575-MCO76831025504_062024-F.webp",
  },
  {
    nombre: "Sandalias Infantiles Para Niña Casual Y Elegantes",
    precio: 63900,
    descripcion: "Sandalias infantiles para niña, de estilo casual y elegante.",
    categoria: "Niños",
    stock: 13,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_649039-MCO121054530351_112026-F.webp",
  },
  {
    nombre: "Sandalias Para Niño 201065",
    precio: 66087,
    descripcion: "Sandalias para niño, referencia 201065.",
    categoria: "Niños",
    stock: 25,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_966841-MCO87576156898_072025-F.webp",
  },
  {
    nombre: "Sandalias Para Niñas Con Suela Antideslizante Y Diseño Cómod",
    precio: 36283,
    descripcion: "Sandalias para niñas con suela antideslizante y diseño cómodo.",
    categoria: "Niños",
    stock: 15,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_993300-CBT113338135242_072026-F.webp",
  },
];

const normalizar = (t) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const formato = (n) => "$" + n.toLocaleString("es-CO");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let vendidos = JSON.parse(localStorage.getItem("vendidos")) || {};

function enCarrito(nombre) {
  return carrito
    .filter((c) => c.nombre === nombre)
    .reduce((suma, c) => suma + (c.cantidad || 1), 0);
}

function disponible(producto) {
  return Math.max(
    0,
    producto.stock - (vendidos[producto.nombre] || 0) - enCarrito(producto.nombre),
  );
}

function refrescarProductos() {
  if (document.getElementById("productos")) aplicarFiltros();
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarProductos(lista) {
  const contenedor = document.getElementById("productos");

  if (!contenedor) return;

  document.getElementById("contadorProductos").innerText = lista.length;

  if (lista.length === 0) {
    contenedor.innerHTML =
      '<p class="col-span-full py-10 text-center text-gray-500">No se encontraron productos con esos filtros.</p>';
    return;
  }

  contenedor.innerHTML = lista
    .map((producto) => {
      const i = productos.indexOf(producto);
      const hay = disponible(producto);

      return `
        <div class="flex flex-col rounded-xl bg-white p-4 text-center shadow-md">
          <img
            class="h-56 w-full cursor-pointer rounded-lg object-contain transition hover:scale-105"
            src="${producto.imagen}"
            alt="${producto.nombre}"
            title="Ver detalle"
            onclick="abrirDetalle(${i})"
          >
          <h3 class="mt-3 text-lg font-semibold">${producto.nombre}</h3>
          <p class="font-bold text-[#42806b]">${formato(producto.precio)}</p>
          <p class="text-sm text-gray-600">Categoría: ${producto.categoria}</p>
          <p class="text-sm text-gray-600">Stock: ${hay}</p>
          <div class="mt-auto flex items-center justify-center gap-2 pt-4">
            <input
              id="cant-${i}"
              type="number"
              min="1"
              max="${hay}"
              value="1"
              ${hay === 0 ? "disabled" : ""}
              class="w-16 rounded-md border border-gray-300 p-2 text-center disabled:bg-gray-100"
            >
            <button
              class="cursor-pointer rounded-md bg-green-600 px-4 py-2.5 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              onclick="agregarCarrito(${i}, document.getElementById('cant-${i}').value)"
              ${hay === 0 ? "disabled" : ""}
            >
              ${hay === 0 ? "Sin stock" : "Agregar"}
            </button>
          </div>
        </div>`;
    })
    .join("");
}

function aplicarFiltros() {
  const texto = normalizar(document.getElementById("buscador").value.trim());
  const categoria = document.getElementById("categoria").value;
  const min = parseFloat(document.getElementById("precioMin").value);
  const max = parseFloat(document.getElementById("precioMax").value);
  const soloStock = document.getElementById("soloStock").checked;
  const orden = document.getElementById("orden").value;

  let filtrados = productos.filter(
    (p) =>
      normalizar(p.nombre).includes(texto) &&
      (categoria === "Todos" || p.categoria === categoria) &&
      (isNaN(min) || p.precio >= min) &&
      (isNaN(max) || p.precio <= max) &&
      (!soloStock || disponible(p) > 0),
  );

  if (orden === "asc") filtrados.sort((a, b) => a.precio - b.precio);
  if (orden === "desc") filtrados.sort((a, b) => b.precio - a.precio);

  document
    .getElementById("puntoBuscar")
    .classList.toggle("hidden", texto === "");
  document
    .getElementById("puntoFiltros")
    .classList.toggle(
      "hidden",
      categoria === "Todos" &&
        isNaN(min) &&
        isNaN(max) &&
        !soloStock &&
        orden === "",
    );

  mostrarProductos(filtrados);
}

function limpiarFiltros() {
  document.getElementById("buscador").value = "";
  document.getElementById("categoria").value = "Todos";
  document.getElementById("precioMin").value = "";
  document.getElementById("precioMax").value = "";
  document.getElementById("soloStock").checked = false;
  document.getElementById("orden").value = "";
  aplicarFiltros();
}

function toggleBusqueda() {
  const input = document.getElementById("buscador");
  const oculto = input.classList.toggle("hidden");

  if (!oculto) input.focus();
}

function toggleFiltros(evento) {
  evento.stopPropagation();
  document.getElementById("panelFiltros").classList.toggle("hidden");
}

document.addEventListener("click", () => {
  const panel = document.getElementById("panelFiltros");

  if (panel) panel.classList.add("hidden");
});

function abrirDetalle(i) {
  const p = productos[i];
  const hay = disponible(p);

  document.getElementById("detalleImagen").src = p.imagen;
  document.getElementById("detalleNombre").innerText = p.nombre;
  document.getElementById("detalleDescripcion").innerText = p.descripcion;
  document.getElementById("detallePrecio").innerText = formato(p.precio);
  document.getElementById("detalleCategoria").innerText = p.categoria;
  document.getElementById("detalleStock").innerText = hay;
  document.getElementById("detalleCantidad").value = 1;
  document.getElementById("detalleCantidad").max = hay;
  document.getElementById("detalleCantidad").disabled = hay === 0;
  document.getElementById("detalleAgregar").disabled = hay === 0;
  document.getElementById("detalleAgregar").onclick = () => {
    agregarCarrito(i, document.getElementById("detalleCantidad").value);
    cerrarDrawer("modalDetalle");
  };
  actualizarBotonesCantidad();

  abrirDrawer("modalDetalle");
}

function cambiarCantidad(delta) {
  const input = document.getElementById("detalleCantidad");
  const max = parseInt(input.max, 10) || 1;
  const actual = parseInt(input.value, 10) || 1;

  input.value = Math.min(max, Math.max(1, actual + delta));
  actualizarBotonesCantidad();
}

function actualizarBotonesCantidad() {
  const input = document.getElementById("detalleCantidad");
  const max = parseInt(input.max, 10) || 0;
  const valor = parseInt(input.value, 10) || 1;

  document.getElementById("detalleMenos").disabled = max === 0 || valor <= 1;
  document.getElementById("detalleMas").disabled = max === 0 || valor >= max;
}

function abrirDrawer(id) {
  // un solo drawer abierto a la vez
  ["modalDetalle", "modalCarrito"].forEach((otro) => {
    if (otro !== id) cerrarDrawer(otro);
  });

  const raiz = document.getElementById(id);
  raiz.classList.remove("invisible");
  // forzar un frame para que la transición de entrada se anime
  requestAnimationFrame(() => {
    raiz.children[0].classList.remove("opacity-0");
    raiz.children[1].classList.remove("translate-x-full");
  });
}

function cerrarDrawer(id) {
  const raiz = document.getElementById(id);

  if (!raiz || raiz.classList.contains("invisible")) return;

  raiz.children[0].classList.add("opacity-0");
  raiz.children[1].classList.add("translate-x-full");
  setTimeout(() => raiz.classList.add("invisible"), 300);
}

function abrirCarrito() {
  document.getElementById("compraExitosa").classList.add("hidden");
  actualizarCarrito();
  abrirDrawer("modalCarrito");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarDrawer("modalDetalle");
    cerrarDrawer("modalCarrito");
  }
});

function agregarCarrito(i, cantidad) {
  const producto = productos[i];
  cantidad = parseInt(cantidad, 10);

  if (isNaN(cantidad) || cantidad < 1) {
    alert("Indica una cantidad válida (mínimo 1).");
    return;
  }

  if (cantidad > disponible(producto)) {
    alert("Solo hay " + disponible(producto) + " unidades disponibles.");
    return;
  }

  const linea = carrito.find((c) => c.nombre === producto.nombre);

  if (linea) {
    linea.cantidad = (linea.cantidad || 1) + cantidad;
  } else {
    carrito.push({
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad,
    });
  }

  guardarCarrito();
  actualizarContador();
  actualizarCarrito();
  aplicarFiltros();
}

function actualizarContador() {
  const contador = document.getElementById("cantidadArticulos");

  if (contador) {
    contador.innerText = carrito.reduce((s, c) => s + (c.cantidad || 1), 0);
  }
}

function actualizarCarrito() {
  const lista = document.getElementById("listaCarrito");

  if (!lista) return;

  const vacio = carrito.length === 0;
  document.getElementById("carritoVacio").classList.toggle("hidden", !vacio);
  document.getElementById("accionesCarrito").classList.toggle("hidden", vacio);

  let total = 0;
  let unidades = 0;

  lista.innerHTML = carrito
    .map((c, index) => {
      const cantidad = c.cantidad || 1;
      total += c.precio * cantidad;
      unidades += cantidad;

      const original = productos.find((p) => p.nombre === c.nombre);
      const imagen = original ? original.imagen : "";

      return `
        <li class="flex items-center gap-4 py-4">
          <img
            class="h-16 w-16 shrink-0 rounded-lg border border-gray-200 object-contain"
            src="${imagen}"
            alt="${c.nombre}"
          >
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-medium leading-snug">${c.nombre}</span>
            <span class="block text-sm text-gray-500">
              ${cantidad} × ${formato(c.precio)} = ${formato(c.precio * cantidad)}
            </span>
          </span>
          <button
            class="cursor-pointer rounded-md bg-red-600 px-3 py-2 text-sm text-white transition hover:bg-red-700"
            onclick="eliminarProducto(${index})"
          >
            Eliminar
          </button>
        </li>`;
    })
    .join("");

  document.getElementById("total").innerText = total.toLocaleString("es-CO");
  document.getElementById("unidadesCarrito").innerText = unidades;
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  actualizarCarrito();
  actualizarContador();
  refrescarProductos();
}

function vaciarCarrito() {
  carrito = [];
  localStorage.removeItem("carrito");
  actualizarCarrito();
  actualizarContador();
  refrescarProductos();
}



function comprar() {
  if (carrito.length === 0) return;

  const formulario = document.getElementById("formularioCompra");
  const acciones = document.getElementById("accionesCarrito");
  const mensaje = document.getElementById("compraExitosa");

  mensaje.classList.add("hidden");
  formulario.classList.remove("hidden");
  acciones.classList.add("hidden");

  formulario.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function cancelarCompra() {
  document.getElementById("formularioCompra").classList.add("hidden");
  document.getElementById("accionesCarrito").classList.remove("hidden");
}

function confirmarCompra(evento) {
  evento.preventDefault();

  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  const nombre = document.getElementById("nombreCompra").value.trim();
  const telefono = document.getElementById("telefonoCompra").value.trim();
  const direccion = document.getElementById("direccionCompra").value.trim();
  const ciudad = document.getElementById("ciudadCompra").value.trim();
  const correo = document.getElementById("correoCompra").value.trim();

  if (!nombre || !telefono || !direccion || !ciudad || !correo) {
    alert("Completa todos los datos del comprador.");
    return;
  }

  const unidades = carrito.reduce(
    (suma, item) => suma + item.cantidad, 0
  );

  const total = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad, 0
  );

  // Verificar existencias antes de confirmar
  for (const item of carrito) {
    const producto = productos.find(p => p.nombre === item.nombre);
    const vendido = vendidos[item.nombre] || 0;

    if (!producto || item.cantidad > producto.stock - vendido) {
      alert("No hay existencias suficientes de " + item.nombre);
      return;
    }
  }

  const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

  const pedido = {
    numero: Date.now(),
    fecha: new Date().toLocaleString("es-CO"),
    comprador: {
      nombre,
      telefono,
      direccion,
      ciudad,
      correo
    },
    productos: carrito.map(item => ({ ...item })),
    unidades,
    total,
    estado: "Confirmado"
  };

  pedidos.push(pedido);

  carrito.forEach(item => {
    vendidos[item.nombre] =
      (vendidos[item.nombre] || 0) + item.cantidad;
  });

  localStorage.setItem("pedidos", JSON.stringify(pedidos));
  localStorage.setItem("vendidos", JSON.stringify(vendidos));

  carrito = [];
  guardarCarrito();

  document.getElementById("formularioCompra").classList.add("hidden");
  document.getElementById("accionesCarrito").classList.add("hidden");

  document.getElementById("resumenCompra").innerText =
    "Pedido #" + pedido.numero +
    " | " + unidades +
    " artículo(s) por un total de " + formato(total) + ".";

  document.getElementById("compraExitosa").classList.remove("hidden");

  actualizarContador();
  actualizarCarrito();
  refrescarProductos();

  document.getElementById("formCompra").reset();
}

document.getElementById("formCompra").addEventListener(
  "submit",
  confirmarCompra
);


function cancelarCompra() {
  document.getElementById("formularioCompra").classList.add("hidden");
  document.getElementById("accionesCarrito").classList.remove("hidden");
}

function confirmarCompra(evento) {
  evento.preventDefault();

  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  const nombre = document.getElementById("nombreCompra").value.trim();
  const telefono = document.getElementById("telefonoCompra").value.trim();
  const direccion = document.getElementById("direccionCompra").value.trim();
  const ciudad = document.getElementById("ciudadCompra").value.trim();
  const correo = document.getElementById("correoCompra").value.trim();

  if (!nombre || !telefono || !direccion || !ciudad || !correo) {
    alert("Completa todos los datos del comprador.");
    return;
  }

  const unidades = carrito.reduce(
    (suma, producto) => suma + producto.cantidad,
    0
  );

  const total = carrito.reduce(
    (suma, producto) => suma + producto.precio * producto.cantidad,
    0
  );

  // Verificar existencias antes de confirmar
  for (const item of carrito) {
    const producto = productos.find(p => p.nombre === item.nombre);
    const vendido = vendidos[item.nombre] || 0;

    if (!producto || item.cantidad > producto.stock - vendido) {
      alert("No hay existencias suficientes de " + item.nombre);
      return;
    }
  }

  // Crear registro del pedido
  const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

  const pedido = {
    numero: Date.now(),
    fecha: new Date().toLocaleString("es-CO"),
    comprador: {
      nombre,
      telefono,
      direccion,
      ciudad,
      correo
    },
    productos: carrito.map(item => ({ ...item })),
    unidades,
    total,
    estado: "Confirmado"
  };

  pedidos.push(pedido);

  // Actualizar pedidos y existencias
  carrito.forEach(item => {
    vendidos[item.nombre] =
      (vendidos[item.nombre] || 0) + item.cantidad;
  });

  localStorage.setItem("pedidos", JSON.stringify(pedidos));
  localStorage.setItem("vendidos", JSON.stringify(vendidos));

  // Limpiar carrito
  carrito = [];
  guardarCarrito();

  document.getElementById("formularioCompra").classList.add("hidden");
  document.getElementById("accionesCarrito").classList.add("hidden");

  document.getElementById("resumenCompra").innerText =
    "Pedido #" + pedido.numero +
    " | " + unidades +
    " artículo(s) por un total de " + formato(total) + ".";

  document.getElementById("compraExitosa").classList.remove("hidden");

  actualizarContador();
  actualizarCarrito();
  refrescarProductos();

  // Limpiar formulario
  document.getElementById("formCompra").reset();
}

// Conectar el formulario con la función de confirmación
const formularioPedido = document.getElementById("formCompra");

if (formularioPedido) {
  formularioPedido.addEventListener("submit", confirmarCompra);
}


actualizarContador();
actualizarCarrito();
aplicarFiltros();