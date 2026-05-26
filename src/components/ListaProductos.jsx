import TarjetaProducto from "./TarjetaProducto"

function ListaProductos({ productos, onAgregar }){
    return (
        <div>
            <h2>Productos ({productos.length})</h2>
            {/* Renderizado condicional — si no hay productos mostramos mensaje */}
            {productos.length === 0 ? (
                <p className="sin-productos">No se encontraron productos</p>
            ) : (
                <div className="lista-productos">
                    {productos.map((producto) => (
                        <TarjetaProducto
                            key={producto.id}
                            producto={producto}
                            onAgregar={onAgregar}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default ListaProductos