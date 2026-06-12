// Variables globales
var carrito = [];
var categoriaActiva = 'todos';

// Datos de productos
var productos = [
    {
        id: 1,
        nombre: 'Guitarra Eléctrica Stratocaster',
        precio: 799.99,
        categoria: 'cuerdas',
        descripcion: 'Guitarra eléctrica de alta calidad con pickups premium',
        imagen: 'images/SCGuitar.jpg', 
        descuento: 10
    },
    {
        id: 2,
        nombre: 'Piano Digital Premium',
        precio: 1299.99,
        categoria: 'teclas',
        descripcion: '88 teclas contrapesadas con sonidos realistas',
        imagen: 'images/PianoDigi.jpg',     
    },
    {
        id: 3,
        nombre: 'Batería Acústica Profesional',
        precio: 1000.00,
        categoria: 'percusion',
        descripcion: 'Set completo con platillos de bronce',
        imagen: 'images/Bateria.jpg',   
        descuento: 1
    },
    {
        id: 4,
        nombre: 'Flauta Trasversa YFL222',
        precio: 580,
        categoria: 'viento',
        descripcion: 'La flauta traversa Yamaha YFL-222 es una flauta con platos cerrados, llaves desalineadas, no cuenta con el mecanismo de mi.',
        imagen: 'images/Flauta.jpg',   
        descuento: 25
    },
    {
        id: 5,
        nombre: 'Bajo Electrico 5 Cuerdas Jazz Bass',
        precio: 1460.50,
        categoria: 'cuerdas',
        descripcion: 'Bajo Electrico 5 Cuerdas Jazz Bass Sunburst Deluxe Activo',
        imagen: 'images/Bass.jpg', 
        descuento: 10
    },
    
];

// Función 1: Mostrar categorías
function mostrarCategorias() {
    var categorias = ['todos', 'cuerdas', 'teclas', 'percusion', 'viento'];
    var contenedor = document.getElementById('categorias');
    contenedor.innerHTML = '';

    for(var i = 0; i < categorias.length; i++) {
        var boton = document.createElement('button');
        var categoria = categorias[i];
        
        boton.innerHTML = categoria.charAt(0).toUpperCase() + categoria.slice(1);
        boton.className = categoriaActiva === categoria ? 
            'px-4 py-2 rounded-full bg-blue-600 text-white' : 
            'px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300';
        
        // Usar una función anónima para preservar el valor de categoria
        boton.onclick = (function(cat) {
            return function() {
                cambiarCategoria(cat);
            }
        })(categoria);

        contenedor.appendChild(boton);
    }
}

// Función 2: Mostrar productos
function mostrarProductos() {
    var contenedor = document.getElementById('contenedorProductos');
    contenedor.innerHTML = '';

    for(var i = 0; i < productos.length; i++) {
        var producto = productos[i];
        
        if(categoriaActiva === 'todos' || producto.categoria === categoriaActiva) {
            var divProducto = document.createElement('div');
            divProducto.className = 'bg-white rounded-lg shadow-lg overflow-hidden';
            
            var precioFinal = producto.descuento ? 
                producto.precio * (1 - producto.descuento / 100) : 
                producto.precio;

            var contenidoProducto = 
                '<div class="relative">' +
                    '<img src="' + producto.imagen + '" alt="' + producto.nombre + '" class="w-full h-64 object-cover">' +
                    (producto.descuento ? 
                        '<div class="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded">-' + 
                        producto.descuento + '%</div>' : '') +
                '</div>' +
                '<div class="p-4">' +
                    '<h3 class="text-xl font-bold mb-2">' + producto.nombre + '</h3>' +
                    '<p class="text-gray-600 mb-4">' + producto.descripcion + '</p>' +
                    '<div class="flex items-center justify-between">' +
                        '<div>' +
                            (producto.descuento ? 
                                '<span class="text-gray-400 line-through">$' + producto.precio + '</span>' +
                                '<span class="text-2xl font-bold ml-2">$' + precioFinal.toFixed(2) + '</span>' :
                                '<span class="text-2xl font-bold">$' + producto.precio + '</span>') +
                        '</div>' +
                        '<button onclick="agregarAlCarrito(' + producto.id + ')" ' +
                            'class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">' +
                            'Agregar' +
                        '</button>' +
                    '</div>' +
                '</div>';

            divProducto.innerHTML = contenidoProducto;
            contenedor.appendChild(divProducto);
        }
    }
}

// Función 3: Agregar al carrito
function agregarAlCarrito(id) {
    for(var i = 0; i < productos.length; i++) {
        if(productos[i].id === id) {
            carrito.push(productos[i]);
            break;
        }
    }
    actualizarCarrito();
    mostrarModalCarrito();
}

// Función 4: Actualizar carrito
function actualizarCarrito() {
    var contador = document.getElementById('contadorCarrito');
    contador.innerHTML = carrito.length;
    contador.className = carrito.length > 0 ? 
        'absolute -top-2 -right-2 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center' : 
        'hidden';
}

// Función 5: Mostrar modal del carrito
function mostrarModalCarrito() {
    var modal = document.getElementById('modalCarrito');
    var contenido = document.getElementById('contenidoCarrito');
    var total = 0;
    
    contenido.innerHTML = '';

    if(carrito.length === 0) {
        contenido.innerHTML = '<p>No hay productos en el carrito</p>';
    } else {
        for(var i = 0; i < carrito.length; i++) {
            var item = carrito[i];
            var precioItem = item.descuento ? 
                item.precio * (1 - item.descuento / 100) : 
                item.precio;
            
            total += precioItem;

            var itemDiv = document.createElement('div');
            itemDiv.className = 'flex items-center gap-4 mb-4 pb-4 border-b';
            itemDiv.innerHTML = 
                '<img src="' + item.imagen + '" alt="' + item.nombre + '" class="w-20 h-20 object-cover rounded">' +
                '<div class="flex-1">' +
                    '<h3 class="font-bold">' + item.nombre + '</h3>' +
                    '<p class="text-gray-600">$' + precioItem.toFixed(2) + '</p>' +
                '</div>';
            
            contenido.appendChild(itemDiv);
        }

        var totalDiv = document.createElement('div');
        totalDiv.className = 'mt-6';
        totalDiv.innerHTML = 
            '<div class="flex justify-between mb-4">' +
                '<span class="font-bold">Total:</span>' +
                '<span class="font-bold">$' + total.toFixed(2) + '</span>' +
            '</div>' +
            '<button class="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">' +
                'Proceder al pago' +
            '</button>';
        
        contenido.appendChild(totalDiv);
    }

    modal.className = modal.className.replace('hidden', 'block');
}

// Función 6: Cambiar categoría
function cambiarCategoria(categoria) {
    categoriaActiva = categoria;
    mostrarCategorias();
    mostrarProductos();
}

// Event Listeners básicos
window.onload = function() {
    // Inicializar la página
    mostrarCategorias();
    mostrarProductos();
    
    // Botón del menú móvil
    document.getElementById('btnMenu').onclick = function() {
        var menuMovil = document.getElementById('menuMovil');
        if(menuMovil.className.indexOf('hidden') > -1) {
            menuMovil.className = menuMovil.className.replace('hidden', 'block');
        } else {
            menuMovil.className = menuMovil.className.replace('block', 'hidden');
        }
    };

    // Botón del carrito
    document.getElementById('btnCarrito').onclick = mostrarModalCarrito;

    // Botón cerrar carrito
    document.getElementById('btnCerrarCarrito').onclick = function() {
        document.getElementById('modalCarrito').className = 
            document.getElementById('modalCarrito').className.replace('block', 'hidden');
    };
};