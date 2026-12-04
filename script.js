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

if (
  window.location.pathname.includes("tienda.html") ||
  window.location.pathname.includes("carrito.html")
) {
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
    categoria: "Hombre",
    stock: 8,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_810255-MCO92699926605_092025-F.webp",
  },
  {
    nombre: "Sandalias Planas De Meter Robyn Para Mujer",
    precio: 66087,
    categoria: "Mujer",
    stock: 10,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_688886-MCO76006188567_042024-F.webp",
  },
  {
    nombre: "Sandalia Para Mujer Con Tiras Evacol 0896-002",
    precio: 39900,
    categoria: "Mujer",
    stock: 6,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_719564-MCO117711567025_092026-F.webp",
  },
  {
    nombre: "Zuecos Sandalias Eva Antideslizantes Zapatos Clásico Cómodos",
    precio: 85944,
    categoria: "Hombre",
    stock: 12,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_901488-MCO110941007866_052026-F.webp",
  },
  {
    nombre: "Sandalias De Hombre Verano Playa Suela Gruesa Antideslizante",
    precio: 92886,
    categoria: "Hombre",
    stock: 9,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_766538-CBT113677956496_072026-F.webp",
  },
  {
    nombre: "Sandalia Capellada Evacol 0438-000 Para Mujer Con Suela Alta",
    precio: 120000,
    categoria: "Mujer",
    stock: 20,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_726076-MCO116219892992_092026-F.webp",
  },
  {
    nombre: "Sandalias Cómodas De Suela Blanda For Mujer Jy518",
    precio: 85864,
    categoria: "Mujer",
    stock: 15,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_810331-CBT54159134834_032023-F.webp",
  },
  {
    nombre: "Sandalias Planas Versátiles, Sandalias Deportivas For",
    precio: 94057,
    categoria: "Mujer",
    stock: 18,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_639531-CBT74565395876_022024-F.webp",
  },
  {
    nombre:
      "Sandalias Hombre Ligeras Ortopédicas Chanclas Ultra Cómodas Eva Pro",
    precio: 65079,
    categoria: "Hombre",
    stock: 14,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_729841-MCO78507717023_082024-F.webp",
  },
  {
    nombre:
      "Sandalias Ligeras Ortopédicas Unisex Chanclas Ultra Cómodas Protech",
    precio: 38285,
    categoria: "Unisex",
    stock: 12,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_801874-MCO115977108805_082026-F.webp",
  },
  {
    nombre: "Sandalias Hombre Brahma Lw1595 Camel",
    precio: 399900,
    categoria: "Hombre",
    stock: 16,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_904011-MCO106204014749_012026-F.webp",
  },
  {
    nombre: "Chanclas adidas Casual Adilette Lumia Unisex Marrón Jp9579",
    precio: 159950,
    categoria: "Unisex",
    stock: 11,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_662129-MCO81924851719_012025-F.webp",
  },
  {
    nombre: "Zuecos Reload Air Golty Unisex",
    precio: 71910,
    categoria: "Unisex",
    stock: 10,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_831416-MCO107819845829_022026-F.webp",
  },
  {
    nombre: "K Sandalias Deportivas Unisex Con Punta Cerrada",
    precio: 80304,
    categoria: "Unisex",
    stock: 22,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_613215-CBT116801025363_082026-F.webp",
  },
  {
    nombre: "Sandalias Antideslizantes Chanclas Cómodas Cloud 3d Unisex",
    precio: 31960,
    categoria: "Unisex",
    stock: 20,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_969164-MCO112080524748_062026-F.webp",
  },
  {
    nombre: "Sandalias Planas Stivi Para Niña 210255",
    precio: 69237,
    categoria: "Niños",
    stock: 8,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_744591-MCO98401339254_112025-F.webp",
  },
  {
    nombre: "Sandalias Tiburón Shark para Niño Chanclas Eva Ligeras Suaves",
    precio: 23265,
    categoria: "Niños",
    stock: 17,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_904575-MCO76831025504_062024-F.webp",
  },
  {
    nombre: "Sandalias Infantiles Para Niña Casual Y Elegantes",
    precio: 63900,
    categoria: "Niños",
    stock: 13,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_649039-MCO121054530351_112026-F.webp",
  },
  {
    nombre: "Sandalias Para Niño 201065",
    precio: 66087,
    categoria: "Niños",
    stock: 25,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_966841-MCO87576156898_072025-F.webp",
  },
  {
    nombre: "Sandalias Para Niñas Con Suela Antideslizante Y Diseño Cómod",
    precio: 36283,
    categoria: "Niños",
    stock: 15,
    imagen:
      "https://http2.mlstatic.com/D_NQ_NP_2X_993300-CBT113338135242_072026-F.webp",
  },
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

if (document.getElementById("productos")) {
  mostrarProductos(productos);

  document.getElementById("contadorProductos").innerText = productos.length;
}

function mostrarProductos(lista) {
  const contenedor = document.getElementById("productos");

  if (!contenedor) return;

  contenedor.innerHTML = "";

  lista.forEach((producto) => {
    contenedor.innerHTML += `
        <div class="rounded-xl bg-white p-4 text-center shadow-md">

          <img
            class="h-56 w-full rounded-lg object-contain"
            src="${producto.imagen}"
          >

          <h3 class="mt-3 text-lg font-semibold">
            ${producto.nombre}
          </h3>

          <p class="font-bold text-[#42806b]">
            $${producto.precio.toLocaleString()}
          </p>

          <p class="text-sm text-gray-600">
            Categoría:
            ${producto.categoria}
          </p>

          <p class="text-sm text-gray-600">
            Stock:
            ${producto.stock}
          </p>

          <button
            class="mt-4 cursor-pointer rounded-md bg-green-600 px-4 py-2.5 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            onclick="
            agregarCarrito(
            '${producto.nombre}'
            )
            "
            ${producto.stock === 0 ? "disabled" : ""}
          >

            ${producto.stock === 0 ? "Sin Stock" : "Agregar al carrito"}

          </button>

        </div>
      `;
  });
}

function buscarProducto() {
  const texto = document.getElementById("buscador").value.toLowerCase();

  const filtrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(texto),
  );

  mostrarProductos(filtrados);
}

function filtrarCategoria() {
  const categoria = document.getElementById("categoria").value;

  if (categoria === "Todos") {
    mostrarProductos(productos);

    return;
  }

  const filtrados = productos.filter(
    (producto) => producto.categoria === categoria,
  );

  mostrarProductos(filtrados);
}

function agregarCarrito(nombre) {
  const producto = productos.find((p) => p.nombre === nombre);

  if (producto.stock <= 0) {
    alert("No hay más unidades disponibles.");

    return;
  }

  producto.stock--;

  carrito.push({
    nombre: producto.nombre,

    precio: producto.precio,
  });

  localStorage.setItem("carrito", JSON.stringify(carrito));

  mostrarProductos(productos);

  actualizarContador();
}

function actualizarContador() {
  const contador = document.getElementById("cantidadArticulos");

  if (contador) {
    contador.innerText = carrito.length;
  }
}

function actualizarCarrito() {
  const lista = document.getElementById("listaCarrito");

  if (!lista) return;

  lista.innerHTML = "";

  let total = 0;

  carrito.forEach((producto, index) => {
    lista.innerHTML += `
        <li class="flex items-center justify-between gap-4 py-4">

          <span>
          ${producto.nombre}

          -

          $${producto.precio.toLocaleString()}
          </span>

          <button
            class="cursor-pointer rounded-md bg-red-600 px-3 py-2 text-white transition hover:bg-red-700"
            onclick="
            eliminarProducto(
            ${index}
            )
            "
          >
            Eliminar
          </button>

        </li>
      `;

    total += producto.precio;
  });

  document.getElementById("total").innerText = total.toLocaleString();
}

function eliminarProducto(index) {
  const productoCarrito = carrito[index];

  const productoOriginal = productos.find(
    (p) => p.nombre === productoCarrito.nombre,
  );

  if (productoOriginal) {
    productoOriginal.stock++;
  }

  carrito.splice(index, 1);

  localStorage.setItem("carrito", JSON.stringify(carrito));

  actualizarCarrito();
  actualizarContador();
  mostrarProductos(productos);
}

function vaciarCarrito() {
  carrito.forEach((productoCarrito) => {
    const productoOriginal = productos.find(
      (p) => p.nombre === productoCarrito.nombre,
    );

    if (productoOriginal) {
      productoOriginal.stock++;
    }
  });

  carrito = [];

  localStorage.removeItem("carrito");

  actualizarCarrito();
  actualizarContador();
  mostrarProductos(productos);
}

actualizarContador();
actualizarCarrito();
