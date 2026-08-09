import { useState } from "react";
import "./App.css";

function App() {
  const [vista, setVista] = useState("catalogo");
  const [busqueda, setBusqueda] = useState("");

  const [productos, setProductos] = useState([
    {
      id: 1,
      nombre: "Samsung Galaxy S26 Ultra",
      marca: "Samsung",
      categoria: "Dispositivo Móvil",
      precio: 7666666,
      cantidad: 4,
      codigo: "SAMS26",
    },
    {
      id: 2,
      nombre: "Redmi Note",
      marca: "Xiaomi",
      categoria: "Dispositivo Móvil",
      precio: 1250000,
      cantidad: 8,
      codigo: "XIA001",
    },
    {
      id: 3,
      nombre: "Tablet Lenovo",
      marca: "Lenovo",
      categoria: "Tablet",
      precio: 980000,
      cantidad: 5,
      codigo: "LEN001",
    },
  ]);

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    marca: "",
    categoria: "Dispositivo Móvil",
    precio: "",
    cantidad: "",
    codigo: "",
  });

  const productosFiltrados = productos.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      producto.marca.toLowerCase().includes(busqueda.toLowerCase())
  );

  const registrarProducto = (e) => {
    e.preventDefault();

    if (!nuevoProducto.nombre || !nuevoProducto.marca) {
      alert("Complete el nombre y la marca.");
      return;
    }

    setProductos([
      ...productos,
      {
        ...nuevoProducto,
        id: Date.now(),
        precio: Number(nuevoProducto.precio),
        cantidad: Number(nuevoProducto.cantidad),
      },
    ]);

    setNuevoProducto({
      nombre: "",
      marca: "",
      categoria: "Dispositivo Móvil",
      precio: "",
      cantidad: "",
      codigo: "",
    });

    setVista("catalogo");
  };

  return (
    <div className="app">

      <aside className="sidebar">
        <div className="logo">
          <h1>COLREX</h1>
          <span>STORE</span>
        </div>

        <nav>
          <button onClick={() => setVista("inicio")}>
            🏠 Inicio
          </button>

          <button onClick={() => setVista("catalogo")}>
            📦 Catálogo
          </button>

          <button onClick={() => setVista("registrar")}>
            ➕ Registrar producto
          </button>
        </nav>

        <div className="cerrar">
          🚪 Cerrar sesión
        </div>
      </aside>

      <section className="contenido">

        <header className="header">
          <div>
            <h2>COLREX-STORE</h2>
            <p>Sistema de Gestión de Productos</p>
          </div>

          <div className="usuario">
            <strong>Administrador</strong>
            <span>Usuario del sistema</span>
          </div>
        </header>

        <main>

          {vista === "inicio" && (
            <div className="bienvenida">
              <h1>Bienvenido a COLREX-STORE</h1>
              <p>
                Aplicación frontend desarrollada con React JS
                para la gestión y visualización de productos.
              </p>

              <button onClick={() => setVista("catalogo")}>
                Ver catálogo
              </button>
            </div>
          )}

          {vista === "catalogo" && (
            <section>

              <div className="titulo">
                <div>
                  <h1>Catálogo de Productos</h1>
                  <p>Seleccione un producto para continuar.</p>
                </div>

                <button
                  className="boton-verde"
                  onClick={() => setVista("registrar")}
                >
                  + Registrar producto
                </button>
              </div>

              <div className="busqueda">
                <input
                  type="text"
                  placeholder="Buscar por nombre o marca..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />

                <button>🔍 Buscar</button>
              </div>

              <div className="productos">

                {productosFiltrados.map((producto) => (

                  <article className="producto" key={producto.id}>

                    <div className="imagen-producto">
                      📱
                    </div>

                    <span className="categoria">
                      {producto.categoria}
                    </span>

                    <h2>{producto.nombre}</h2>

                    <p>
                      <strong>Marca:</strong> {producto.marca}
                    </p>

                    <p>
                      <strong>Disponibles:</strong>{" "}
                      {producto.cantidad}
                    </p>

                    <h3>
                      ${producto.precio.toLocaleString("es-CO")}
                    </h3>

                    <button
                      className="seleccionar"
                      onClick={() => setVista("registrar")}
                    >
                      Seleccionar producto
                    </button>

                  </article>

                ))}

              </div>

            </section>
          )}

          {vista === "registrar" && (
            <section className="formulario">

              <h1>Registrar producto</h1>
              <p>
                Complete la información del producto seleccionado.
              </p>

              <form onSubmit={registrarProducto}>

                <label>Nombre del producto</label>
                <input
                  value={nuevoProducto.nombre}
                  onChange={(e) =>
                    setNuevoProducto({
                      ...nuevoProducto,
                      nombre: e.target.value,
                    })
                  }
                  placeholder="Ej. Samsung Galaxy S26"
                />

                <label>Marca</label>
                <input
                  value={nuevoProducto.marca}
                  onChange={(e) =>
                    setNuevoProducto({
                      ...nuevoProducto,
                      marca: e.target.value,
                    })
                  }
                  placeholder="Ej. Samsung"
                />

                <label>Categoría</label>
                <select
                  value={nuevoProducto.categoria}
                  onChange={(e) =>
                    setNuevoProducto({
                      ...nuevoProducto,
                      categoria: e.target.value,
                    })
                  }
                >
                  <option>Dispositivo Móvil</option>
                  <option>Tablet</option>
                  <option>Accesorio</option>
                </select>

                <label>Precio</label>
                <input
                  type="number"
                  value={nuevoProducto.precio}
                  onChange={(e) =>
                    setNuevoProducto({
                      ...nuevoProducto,
                      precio: e.target.value,
                    })
                  }
                />

                <label>Cantidad</label>
                <input
                  type="number"
                  value={nuevoProducto.cantidad}
                  onChange={(e) =>
                    setNuevoProducto({
                      ...nuevoProducto,
                      cantidad: e.target.value,
                    })
                  }
                />

                <label>Código</label>
                <input
                  value={nuevoProducto.codigo}
                  onChange={(e) =>
                    setNuevoProducto({
                      ...nuevoProducto,
                      codigo: e.target.value,
                    })
                  }
                />

                <div className="acciones">

                  <button
                    type="button"
                    onClick={() => setVista("catalogo")}
                  >
                    Cancelar
                  </button>

                  <button type="submit">
                    Guardar producto
                  </button>

                </div>

              </form>

            </section>
          )}

        </main>

      </section>
    </div>
  );
}

export default App;