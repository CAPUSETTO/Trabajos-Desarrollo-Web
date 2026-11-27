let contenedor = document.querySelector(".productos");

const productos = [
    {
        id: 1,
        nombre: "Espresso",
        descripcion: "Intenso y aromático, preparado con granos de Colombia.",
        precio: 2500,
        categoria: "Cafés",
        nuevo: false,
        stock: 40,
        imagen: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        nombre: "Cappuccino",
        descripcion: "Espresso, leche vaporizada y una suave capa de espuma.",
        precio: 3800,
        categoria: "Cafés",
        nuevo: false,
        stock: 30,
        imagen: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        nombre: "Latte",
        descripcion: "Mucha leche cremosa con un toque de café.",
        precio: 4200,
        categoria: "Cafés",
        nuevo: true,
        stock: 25,
        imagen: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        nombre: "Medialunas",
        descripcion: "Recién horneadas, de manteca y bien doradas.",
        precio: 1500,
        categoria: "Pastelería",
        nuevo: false,
        stock: 50,
        imagen: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        nombre: "Torta de chocolate",
        descripcion: "Bizcocho húmedo con ganache de chocolate amargo.",
        precio: 5500,
        categoria: "Pastelería",
        nuevo: true,
        stock: 8,
        imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 6,
        nombre: "Café frío",
        descripcion: "Cold brew de 12 horas servido con hielo.",
        precio: 4500,
        categoria: "Bebidas frías",
        nuevo: true,
        stock: 12,
        imagen: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80"
    }
];

productos.forEach(e => {
    let { nombre, descripcion, precio, categoria, nuevo, stock, imagen } = e;

    // Si el producto es nuevo, se agrega una etiqueta extra
    let etiquetaNuevo = "";
    if (nuevo) {
        etiquetaNuevo = `<p class="producto-nuevo">NUEVO</p>`;
    }

    // Si queda poco stock, se avisa
    let textoStock = `${stock} disponibles`;
    if (stock < 10) {
        textoStock = `¡Últimas ${stock}!`;
    }

    contenedor.innerHTML += `
        <div class="tarjeta-producto">
            <div class="imagen-contenedor">
                <img src="${imagen}" alt="${nombre}">
                ${etiquetaNuevo}
                <p class="producto-categoria">${categoria}</p>
            </div>
            <div class="producto-info">
                <h2>${nombre}</h2>
                <p class="producto-descripcion">${descripcion}</p>
                <div class="producto-detalles">
                    <p class="producto-precio">
                        ${precio.toLocaleString("es-AR", {
                            style: "currency",
                            currency: "ARS",
                            maximumFractionDigits: 0
                        })}
                    </p>
                    <p class="producto-stock">${textoStock}</p>
                </div>
                <button class="btn btn-fade">Pedir</button>
            </div>
        </div>
    `;
});
