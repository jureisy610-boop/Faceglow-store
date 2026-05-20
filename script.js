const contenedorProductos = document.getElementById("contenedor-productos");
const contenedorInicio = document.getElementById("contenedor-inicio");
const modal = document.getElementById("modal-detalle");
const cerrarModal = document.getElementById("cerrar-modal");
const modalImagen = document.getElementById("modal-imagen");
const modalNombre = document.getElementById("modal-nombre");
const modalCategoria = document.getElementById("modal-categoria");
const modalPrecio = document.getElementById("modal-precio");
const modalDescripcion = document.getElementById("modal-descripcion");
const modalBeneficios = document.getElementById("modal-beneficios");

let productos = [];


fetch("./productos.json")
    .then(res => res.json())
    .then(data => {
        productos = data;

        if (contenedorInicio) mostrarInicio(productos);
        if (contenedorProductos) mostrarProductosCompletos(productos);
    })
    .catch(err => console.log(err));

function mostrarInicio(productos) {
    contenedorInicio.innerHTML = "";
    productos.forEach(s => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");
        tarjeta.innerHTML = `
            <img src="${s.imagen}" alt="${s.nombre}">
            <div class="tarjeta-contenido">
                <h3>${s.nombre}</h3>
                <p><strong>Categoría:</strong> ${s.categoria}</p>
                <button onclick="abrirModal(${s.id})">Ver más</button>
            </div>
        `;
        contenedorInicio.appendChild(tarjeta);
    });
}


function abrirModal(id) {
    const s = productos.find(prod => prod.id === id);
    if (!s) return;

    modalImagen.src = s.imagen;
    modalNombre.textContent = s.nombre;
    modalCategoria.textContent = "Categoría: " + s.categoria;
    modalPrecio.textContent = "Precio: " + (s.precio || "No disponible");
    modalDescripcion.textContent = s.descripcion;
    modalBeneficios.textContent = "Beneficios: " + (s.beneficios || "Sin información");

   
    let botonCompra = document.createElement("button");
    botonCompra.textContent = "Comprar";
    botonCompra.classList.add("boton-compra");
    botonCompra.onclick = () => alert(`Has seleccionado comprar: ${s.nombre}`);

   
    const botonesExistentes = modal.querySelectorAll(".boton-compra");
    botonesExistentes.forEach(b => b.remove());
    modal.querySelector(".modal-contenido").appendChild(botonCompra);

    modal.style.display = "flex";
}

cerrarModal.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };


function mostrarProductosCompletos(productos) {
    contenedorProductos.innerHTML = "";
    productos.forEach(s => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");
        tarjeta.innerHTML = `
            <img src="${s.imagen}" alt="${s.nombre}">
            <div class="tarjeta-contenido">
                <h3>${s.nombre}</h3>
                <p><strong>Categoría:</strong> ${s.categoria}</p>
                <p>${s.descripcion}</p>
                <p><strong>Beneficios:</strong> ${s.beneficios || "No disponible"}</p>
                <p><strong>Precio:</strong> ${s.precio || "No disponible"}</p>
            
                <button class="boton-compra" onclick="alert('Has seleccionado comprar: ${s.nombre}')">Comprar</button>
            </div>
        `;
        contenedorProductos.appendChild(tarjeta);
    });
}