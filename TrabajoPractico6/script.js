let objeto = document.querySelector(".principal");



const productos = [
    {
        id: 1,
        nombre: "Auriculares inalámbricos",
        descripcion: "Auriculares Bluetooth con sonido de alta calidad.",
        precio: 45999,
        categoria: "Electrónica",
        stock: 15,
        imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        nombre: "Zapatillas deportivas",
        descripcion: "Zapatillas cómodas ideales para entrenar o caminar.",
        precio: 78999,
        categoria: "Calzado",
        stock: 10,
        imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        nombre: "Reloj minimalista",
        descripcion: "Reloj de diseño elegante para cualquier ocasión.",
        precio: 52999,
        categoria: "Accesorios",
        stock: 8,
        imagen: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        nombre: "Mochila urbana",
        descripcion: "Mochila resistente con amplio espacio de almacenamiento.",
        precio: 38999,
        categoria: "Accesorios",
        stock: 20,
        imagen: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        nombre: "Cámara fotográfica",
        descripcion: "Cámara ideal para capturar tus mejores momentos.",
        precio: 299999,
        categoria: "Electrónica",
        stock: 5,
        imagen: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 6,
        nombre: "Anteojos de sol",
        descripcion: "Anteojos modernos con un diseño versátil.",
        precio: 24999,
        categoria: "Accesorios",
        stock: 12,
        imagen: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 7,
        nombre: "Perfume",
        descripcion: "Fragancia elegante para uso diario.",
        precio: 64999,
        categoria: "Perfumería",
        stock: 7,
        imagen: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 8,
        nombre: "Camiseta básica",
        descripcion: "Camiseta de algodón con un estilo casual.",
        precio: 15999,
        categoria: "Indumentaria",
        stock: 25,
        imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 9,
        nombre: "Taza de cerámica",
        descripcion: "Taza minimalista ideal para café o té.",
        precio: 8999,
        categoria: "Hogar",
        stock: 30,
        imagen: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 10,
        nombre: "Cámara instantánea",
        descripcion: "Capturá e imprimí tus fotografías al instante.",
        precio: 119999,
        categoria: "Electrónica",
        stock: 6,
        imagen: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 11,
        nombre: "Botella reutilizable",
        descripcion: "Botella práctica para llevar al gimnasio o al trabajo.",
        precio: 12999,
        categoria: "Deportes",
        stock: 18,
        imagen: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 12,
        nombre: "Mochila para notebook",
        descripcion: "Mochila funcional para transportar tu computadora.",
        precio: 49999,
        categoria: "Tecnología",
        stock: 9,
        imagen: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80"
    }
];


productos.forEach(e => {
    let {nombre,descripcion,precio,categoria,stock,imagen} = e;
    if (stock < 10 ){
        objeto.innerHTML +=`
            <div class="tarjeta-producto">

                <div class="imagen-contenedor">

                    <img class="producto-imagen" src="${imagen}" alt="${nombre}">

                    <p class="producto-categoria">${categoria}</p>

                </div>

                <div class="producto-info">

                    <h3 class="producto-nombre">${nombre}</h3>

                    <p class="producto-descripcion">${descripcion}</p>

                    <div class="producto-detalles">

                        <p class="producto-precio">

                            ${precio.toLocaleString("es-AR", {

                                style: "currency",

                                currency: "ARS",

                                maximumFractionDigits: 0

                            })}

                        </p>

                        <p class="producto-stock">${stock} disponibles</p>

                    </div>

                    <button class="btn-comprar">Comprar</button>

                </div>

            </div>
        `
    }
})