import { useState, useEffect } from "react"
import Header from "./components/Header"
import Buscador from "./components/Buscador"
import FiltroCategoria from "./components/FiltroCategoria"
import ListaProductos from "./components/ListaProductos"
import Carrito from "./components/Carrito"

const productosIniciales = [
    // Ropa
    { id: 1, nombre: "Camisa Casual", precio: 149.99, categoria: "Ropa", imagen: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&q=80" },
    { id: 2, nombre: "Jeans Clásico", precio: 299.99, categoria: "Ropa", imagen: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=80" },
    { id: 3, nombre: "Zapatillas Nike", precio: 459.99, categoria: "Ropa", imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80" },

    // Electrodomésticos
    { id: 4, nombre: "Microondas Samsung", precio: 899.99, categoria: "Electrodomésticos", imagen: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80" },
    { id: 5, nombre: "Lavadora LG 18kg", precio: 3499.99, categoria: "Electrodomésticos", imagen: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=300&q=80" },
    { id: 6, nombre: "Refrigeradora Mabe", precio: 4999.99, categoria: "Electrodomésticos", imagen: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=300&q=80" },

    // Electrónica
    { id: 7, nombre: "iPhone 16 Pro", precio: 9999.99, categoria: "Electrónica", imagen: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&q=80" },
    { id: 8, nombre: "Laptop Dell XPS", precio: 7499.99, categoria: "Electrónica", imagen: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&q=80" },
    { id: 9, nombre: "Audífonos Sony WH", precio: 1299.99, categoria: "Electrónica", imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },

    // Mueblería
    { id: 10, nombre: "Sofá 3 Puestos", precio: 5999.99, categoria: "Mueblería", imagen: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80" },
    { id: 11, nombre: "Cama King Size", precio: 7999.99, categoria: "Mueblería", imagen: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=300&q=80" },
    { id: 12, nombre: "Escritorio Moderno", precio: 2499.99, categoria: "Mueblería", imagen: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=300&q=80" },

    // Música
    { id: 13, nombre: "Guitarra Acústica", precio: 1899.99, categoria: "Música", imagen: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&q=80" },
    { id: 14, nombre: "Piano Digital Yamaha", precio: 4599.99, categoria: "Música", imagen: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&q=80" },
    { id: 15, nombre: "Bocina JBL Bluetooth", precio: 899.99, categoria: "Música", imagen: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80" },

    // Games
    { id: 16, nombre: "PlayStation 5", precio: 8999.99, categoria: "Games", imagen: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300&q=80" },
    { id: 17, nombre: "Nintendo Switch OLED", precio: 5499.99, categoria: "Games", imagen: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=300&q=80" },
    { id: 18, nombre: "Control Xbox Series", precio: 899.99, categoria: "Games", imagen: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=300&q=80" },
]

function App() {
    // Cargamos el carrito directamente desde localStorage al inicializar
    const [carrito, setCarrito] = useState(() => {
        const carritoGuardado = localStorage.getItem("carrito")
        return carritoGuardado ? JSON.parse(carritoGuardado) : []
    })
    const [busqueda, setBusqueda] = useState("")
    const [categoria, setCategoria] = useState("Todas")

    // Guardamos el carrito cada vez que cambia
    useEffect(() => {
        localStorage.setItem("carrito", JSON.stringify(carrito))
    }, [carrito])

    const agregarAlCarrito = (producto) => {
        const existe = carrito.find((item) => item.id === producto.id)
        let nuevoCarrito
        if(existe){
            nuevoCarrito = carrito.map((item) =>
                item.id === producto.id
                    ? { ...item, cantidad: item.cantidad + 1 }
                    : item
            )
        } else {
            nuevoCarrito = [...carrito, { ...producto, cantidad: 1 }]
        }
        setCarrito(nuevoCarrito)
    }

    const aumentarCantidad = (id) => {
        setCarrito(carrito.map((item) =>
            item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
        ))
    }

    const disminuirCantidad = (id) => {
        setCarrito(carrito.map((item) =>
            item.id === id && item.cantidad > 1
                ? { ...item, cantidad: item.cantidad - 1 }
                : item
        ))
    }

    const eliminarDelCarrito = (id) => {
        setCarrito(carrito.filter((item) => item.id !== id))
    }

    const productosFiltrados = productosIniciales
        .filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase()))
        .filter((p) => categoria === "Todas" || p.categoria === categoria)

    return (
        <div className="app">
            <Header totalItems={carrito.reduce((acc, item) => acc + item.cantidad, 0)} />
            <div className="contenido">
                <div className="columna-izquierda">
                    <Buscador busqueda={busqueda} setBusqueda={setBusqueda} />
                    <FiltroCategoria categoria={categoria} setCategoria={setCategoria} />
                    <ListaProductos 
                        productos={productosFiltrados} 
                        onAgregar={agregarAlCarrito} 
                    />
                </div>
                <div className="columna-derecha">
                    <Carrito
                        carrito={carrito}
                        onAumentar={aumentarCantidad}
                        onDisminuir={disminuirCantidad}
                        onEliminar={eliminarDelCarrito}
                    />
                </div>
            </div>
        </div>
    )
}

export default App