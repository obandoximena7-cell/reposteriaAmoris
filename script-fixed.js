class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    add(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }

    remove(id) {
        if (!this.head) return;
        if (this.head.data.id == id) {
            this.head = this.head.next;
            this.size--;
            return;
        }
        let current = this.head;
        while (current.next) {
            if (current.next.data.id == id) {
                current.next = current.next.next;
                this.size--;
                return;
            }
            current = current.next;
        }
    }

    clear() {
        this.head = null;
        this.size = 0;
    }

    toArray() {
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.data);
            current = current.next;
        }
        return arr;
    }
}

const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const elementosCategorias = document.getElementById('contenedor-productos');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const procesarCompraBtn = document.getElementById('procesar-compra');
const checkoutPanel = document.getElementById('checkout-panel');
const checkoutTotal = document.getElementById('checkout-total');
const checkoutForm = document.getElementById('checkout-form');
const metodoSeleccionado = document.getElementById('metodo-seleccionado');
const camposTarjeta = document.getElementById('campos-tarjeta');
const camposNequi = document.getElementById('campos-nequi');
const camposDaviplata = document.getElementById('campos-daviplata');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');

const cart = new LinkedList();

cargaEventListeners();
cargarCarritoLocalStorage();

function cargaEventListeners() {
    if (elementos1) {
        elementos1.addEventListener('click', comprarElemento);
    }
    if (elementosCategorias) {
        elementosCategorias.addEventListener('click', comprarElemento);
    }
    if (carrito) {
        carrito.addEventListener('click', eliminarElemento);
    }
    if (vaciarCarritoBtn) {
        vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    }
    if (procesarCompraBtn) {
        procesarCompraBtn.addEventListener('click', abrirCheckout);
    }
    if (openCartBtn) {
        openCartBtn.addEventListener('click', abrirDrawer);
    }
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', cerrarDrawer);
    }
    if (cartOverlay) {
        cartOverlay.addEventListener('click', cerrarDrawer);
    }
    if (metodoSeleccionado) {
        metodoSeleccionado.addEventListener('change', togglePaymentFields);
    }
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
}

function abrirDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.add('open');
    if (cartOverlay) cartOverlay.classList.add('active');
}

function cerrarDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.remove('open');
    if (cartOverlay) cartOverlay.classList.remove('active');
}

function abrirCheckout(e) {
    e.preventDefault();
    if (cart.size === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de continuar.');
        return;
    }
    if (checkoutPanel) {
        checkoutPanel.style.display = 'block';
    }
    actualizarCheckoutTotal();
    abrirDrawer();
}

function togglePaymentFields(e) {
    const valor = e.target.value;
    if (!camposTarjeta || !camposNequi || !camposDaviplata) return;

    camposTarjeta.style.display = 'none';
    camposNequi.style.display = 'none';
    camposDaviplata.style.display = 'none';

    if (valor === 'tarjeta') {
        camposTarjeta.style.display = 'block';
    } else if (valor === 'nequi') {
        camposNequi.style.display = 'block';
    } else if (valor === 'daviplata') {
        camposDaviplata.style.display = 'block';
    }
}

function actualizarCheckoutTotal() {
    if (!checkoutTotal) return;
    let total = 0;
    cart.toArray().forEach(item => {
        const precioLimpio = parseFloat(item.precio.replace('$', '').replace(/\./g, '')) || 0;
        total += precioLimpio;
    });
    checkoutTotal.textContent = `$${total.toLocaleString('es-CO')}`;
    return total;
}

function handleCheckoutSubmit(e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre-titular').value.trim();
    const metodo = metodoSeleccionado ? metodoSeleccionado.value : 'tarjeta';

    if (!nombre) {
        alert('⚠️ Por favor ingresa el nombre del titular.');
        return;
    }

    if (metodo === 'tarjeta') {
        const numeroTarjeta = document.getElementById('numero-tarjeta').value.trim();
        const fechaExp = document.getElementById('fecha-exp').value.trim();
        const cvv = document.getElementById('codigo-cvv').value.trim();

        if (!numeroTarjeta || numeroTarjeta.length < 13) {
            alert('⚠️ Por favor ingresa un número de tarjeta válido.');
            return;
        }
        if (!fechaExp) {
            alert('⚠️ Por favor ingresa la fecha de expiración.');
            return;
        }
        if (!cvv || cvv.length < 3) {
            alert('⚠️ Por favor ingresa un CVV válido.');
            return;
        }
    } else if (metodo === 'nequi') {
        const numeroNequi = document.getElementById('numero-nequi').value.trim();
        const pinNequi = document.getElementById('pin-nequi').value.trim();

        if (!numeroNequi || numeroNequi.length < 10) {
            alert('⚠️ Por favor ingresa un número de celular Nequi válido.');
            return;
        }
        if (!pinNequi || pinNequi.length < 4) {
            alert('⚠️ Por favor ingresa un PIN Nequi válido.');
            return;
        }
    } else if (metodo === 'daviplata') {
        const numeroDaviplata = document.getElementById('numero-daviplata').value.trim();
        const pinDaviplata = document.getElementById('pin-daviplata').value.trim();

        if (!numeroDaviplata || numeroDaviplata.length < 10) {
            alert('⚠️ Por favor ingresa un número de celular Daviplata válido.');
            return;
        }
        if (!pinDaviplata || pinDaviplata.length < 4) {
            alert('⚠️ Por favor ingresa un PIN Daviplata válido.');
            return;
        }
    }

    const total = actualizarCheckoutTotal();
    alert(`¡Pago Procesado con Éxito! ✅\nGracias ${nombre}, tu pago usando ${metodo.toUpperCase()} por un total de $${total.toLocaleString('es-CO')} fue aprobado.`);

    cart.clear();
    actualizarCarrito();
    if (checkoutPanel) checkoutPanel.style.display = 'none';
    localStorage.removeItem('productosCarrito');
}


function comprarElemento(e) {
    if (!e.target.classList.contains('agregar-carrito')) return;
    e.preventDefault();

    const elemento = e.target.closest('.product') || e.target.closest('.card');
    if (!elemento) return;
    leerDatosElemento(elemento);
}

function leerDatosElemento(elemento) {
    const elementoPrecio = elemento.querySelector('.precio') || elemento.querySelector('.price-tag');
    const elementoTitulo = elemento.querySelector('h3') || elemento.querySelector('h1');
    const enlace = elemento.querySelector('a.agregar-carrito');

    const infoElemento = {
        imagen: elemento.querySelector('img') ? elemento.querySelector('img').src : '',
        titulo: elementoTitulo ? elementoTitulo.textContent.trim() : 'Producto',
        precio: elementoPrecio ? elementoPrecio.textContent.trim() : '$0',
        id: enlace ? enlace.getAttribute('data-id') : Date.now().toString()
    };

    cart.add(infoElemento);
    actualizarCarrito();
}

function actualizarCarrito() {
    if (!lista) return;
    lista.innerHTML = '';
    const items = cart.toArray();
    items.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${item.imagen}" width="100"></td>
            <td>${item.titulo}</td>
            <td>${item.precio}</td>
            <td><a href="#" class="borrar" data-id="${item.id}">x</a></td>
        `;
        lista.appendChild(row);
    });
    localStorage.setItem('productosCarrito', JSON.stringify(items));
    actualizarCheckoutTotal();
    if (cart.size === 0 && checkoutPanel) {
        checkoutPanel.style.display = 'none';
    }
}

function eliminarElemento(e) {
    if (!e.target.classList.contains('borrar')) return;
    e.preventDefault();
    const id = e.target.getAttribute('data-id');
    cart.remove(id);
    actualizarCarrito();
}

function vaciarCarrito(e) {
    if (e) e.preventDefault();
    cart.clear();
    actualizarCarrito();
}

function cargarCarritoLocalStorage() {
    if (!lista) return;
    const productosGuardados = localStorage.getItem('productosCarrito');
    if (!productosGuardados) return;

    const items = JSON.parse(productosGuardados);
    items.forEach(item => cart.add(item));
    actualizarCarrito();
}

const slides = document.querySelectorAll('.carrusel-item');
if (slides.length > 0) {
    let currentIndex = 0;
    const intervalTime = 4000;
    const nextSlide = () => {
        slides[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].classList.add('active');
    };
    setInterval(nextSlide, intervalTime);
}
